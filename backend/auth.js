import "./env.js";
import { createHmac, randomBytes, timingSafeEqual, pbkdf2Sync } from "node:crypto";
import {
  createDefaultUserData,
  profileIdentityForUser,
  shouldRepairProfileIdentity,
} from "./seed.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;
const DEFAULT_SECRET = "upi-plus-dev-secret-change-me";
const SECRET = process.env.UPI_BACKEND_SECRET || DEFAULT_SECRET;
const GOOGLE_TOKENINFO_URL = "https://oauth2.googleapis.com/tokeninfo";

if (process.env.NODE_ENV === "production" && SECRET === DEFAULT_SECRET) {
  throw new Error("UPI_BACKEND_SECRET es requerido en produccion.");
}

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();
const nowSeconds = () => Math.floor(Date.now() / 1000);

function base64url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function fromBase64url(input) {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(normalized, "base64").toString("utf8");
}

function sign(value) {
  return createHmac("sha256", SECRET).update(value).digest("base64url");
}

export function hashPassword(password) {
  const salt = randomBytes(16).toString("base64url");
  const iterations = 120000;
  const hash = pbkdf2Sync(String(password), salt, iterations, 32, "sha256").toString("base64url");
  return `pbkdf2$${iterations}$${salt}$${hash}`;
}

export function verifyPassword(password, encoded) {
  const [scheme, iterationsRaw, salt, expected] = String(encoded || "").split("$");
  if (scheme !== "pbkdf2" || !iterationsRaw || !salt || !expected) return false;
  const actual = pbkdf2Sync(String(password), salt, Number(iterationsRaw), 32, "sha256").toString("base64url");
  const left = Buffer.from(actual);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function createToken(user) {
  const payload = {
    sub: user.id,
    email: user.email,
    iat: nowSeconds(),
    exp: nowSeconds() + TOKEN_TTL_SECONDS,
  };
  const body = base64url(JSON.stringify(payload));
  return `${body}.${sign(body)}`;
}

export function verifyToken(token) {
  const [body, signature] = String(token || "").split(".");
  if (!body || !signature || sign(body) !== signature) return null;
  try {
    const payload = JSON.parse(fromBase64url(body));
    if (!payload.sub || payload.exp < nowSeconds()) return null;
    return payload;
  } catch {
    return null;
  }
}

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    avatarUrl: user.avatarUrl || "",
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function createUser({ email, name, avatarUrl }) {
  const cleanEmail = normalizeEmail(email);
  return {
    id: `u_${Date.now()}_${randomBytes(4).toString("hex")}`,
    email: cleanEmail,
    name: name || cleanEmail.split("@")[0],
    avatarUrl: avatarUrl || "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function authError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function verifyGoogleIdToken(idToken) {
  const clientId = process.env.UPI_GOOGLE_CLIENT_ID;
  if (!clientId) throw authError(400, "UPI_GOOGLE_CLIENT_ID no esta configurado.");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const url = new URL(GOOGLE_TOKENINFO_URL);
    url.searchParams.set("id_token", idToken);
    const response = await fetch(url, { signal: controller.signal });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw authError(401, "Token de Google invalido.");
    if (payload.aud !== clientId) throw authError(401, "Token de Google emitido para otro cliente.");
    if (payload.email_verified !== true && payload.email_verified !== "true") {
      throw authError(401, "Google no confirmo ese correo.");
    }
    if (!EMAIL_RE.test(normalizeEmail(payload.email))) throw authError(401, "Google no devolvio un correo valido.");
    return {
      email: payload.email,
      name: payload.name || payload.email.split("@")[0],
      avatarUrl: payload.picture || "",
      googleSub: payload.sub,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function ensureUserData(db, user) {
  if (!db.userData[user.id]) {
    db.userData[user.id] = await createDefaultUserData(user);
  }
  return repairUserDataProfile(user, db.userData[user.id]);
}

function repairUserDataProfile(user, data) {
  if (!data) return data;
  if (shouldRepairProfileIdentity(user, data.profile || {})) {
    data.profile = {
      ...(data.profile || {}),
      ...profileIdentityForUser(user, data.profile || {}),
    };
  }
  return data;
}

export function createAuthService(store) {
  async function issueSession(user) {
    return {
      token: createToken(user),
      user: publicUser(user),
    };
  }

  async function repairStoredProfile(user, data) {
    if (!data || !shouldRepairProfileIdentity(user, data.profile || {})) return data;
    const patch = profileIdentityForUser(user, data.profile || {});
    data.profile = { ...(data.profile || {}), ...patch };
    if (store.patchProfile) await store.patchProfile(user.id, patch);
    return data;
  }

  async function register({ email, password, name }) {
    const cleanEmail = normalizeEmail(email);
    if (!EMAIL_RE.test(cleanEmail)) {
      const error = new Error("Correo invalido.");
      error.status = 400;
      throw error;
    }
    if (String(password || "").length < 6) {
      const error = new Error("La contrasena debe tener al menos 6 caracteres.");
      error.status = 400;
      throw error;
    }

    if (store.findUserByEmail && store.saveUserWithAccount) {
      const existing = await store.findUserByEmail(cleanEmail);
      if (existing) {
        const error = new Error("Ese correo ya esta registrado.");
        error.status = 409;
        throw error;
      }
      const user = createUser({ email: cleanEmail, name });
      const account = {
        id: `acc_${Date.now()}_${randomBytes(4).toString("hex")}`,
        userId: user.id,
        provider: "password",
        providerId: null,
        passwordHash: hashPassword(password),
        createdAt: new Date().toISOString(),
      };
      await store.saveUserWithAccount(user, account, await createDefaultUserData(user));
      return issueSession(user);
    }

    return store.update(async (db) => {
      if (db.users.some((user) => user.email === cleanEmail)) {
        const error = new Error("Ese correo ya esta registrado.");
        error.status = 409;
        throw error;
      }

      const user = createUser({ email: cleanEmail, name });
      db.users.push(user);
      db.accounts.push({
        id: `acc_${Date.now()}_${randomBytes(4).toString("hex")}`,
        userId: user.id,
        provider: "password",
        providerId: null,
        passwordHash: hashPassword(password),
        createdAt: new Date().toISOString(),
      });
      await ensureUserData(db, user);
      return issueSession(user);
    });
  }

  async function login({ email, password }) {
    const cleanEmail = normalizeEmail(email);
    if (store.findUserByEmail && store.findAccount && store.ensureUserDataRecord) {
      const user = await store.findUserByEmail(cleanEmail);
      if (!user) {
        const error = new Error("Credenciales invalidas.");
        error.status = 401;
        throw error;
      }
      const account = await store.findAccount(user.id, "password");
      if (!account || !verifyPassword(password, account.passwordHash)) {
        const error = new Error("Credenciales invalidas.");
        error.status = 401;
        throw error;
      }
      const data = await store.ensureUserDataRecord(user.id, () => createDefaultUserData(user));
      await repairStoredProfile(user, data);
      return issueSession(user);
    }

    return store.update(async (db) => {
      const user = db.users.find((item) => item.email === cleanEmail);
      if (!user) {
        const error = new Error("Credenciales invalidas.");
        error.status = 401;
        throw error;
      }
      const account = db.accounts.find((item) => item.userId === user.id && item.provider === "password");
      if (!account || !verifyPassword(password, account.passwordHash)) {
        const error = new Error("Credenciales invalidas.");
        error.status = 401;
        throw error;
      }
      repairUserDataProfile(user, await ensureUserData(db, user));
      return issueSession(user);
    });
  }

  async function googleLogin({ email, name, avatarUrl, googleSub, idToken }) {
    if (idToken) {
      ({ email, name, avatarUrl, googleSub } = await verifyGoogleIdToken(idToken));
    } else if (process.env.NODE_ENV === "production") {
      throw authError(400, "Token de Google requerido.");
    }

    const cleanEmail = normalizeEmail(email);
    if (!EMAIL_RE.test(cleanEmail)) {
      throw authError(400, "Correo de Google invalido.");
    }

    if (store.findUserByEmail && store.saveUserWithAccount && store.ensureUserDataRecord) {
      let user = await store.findUserByEmail(cleanEmail);
      const isNewUser = !user;
      if (!user) {
        user = createUser({ email: cleanEmail, name, avatarUrl });
      } else {
        user = {
          ...user,
          name: name || user.name,
          avatarUrl: avatarUrl || user.avatarUrl || "",
          updatedAt: new Date().toISOString(),
        };
      }

      const providerId = googleSub || cleanEmail;
      const account = {
        id: `acc_${Date.now()}_${randomBytes(4).toString("hex")}`,
        userId: user.id,
        provider: "google",
        providerId,
        passwordHash: null,
          createdAt: new Date().toISOString(),
      };
      const data = isNewUser
        ? await createDefaultUserData(user)
        : await store.ensureUserDataRecord(user.id, () => createDefaultUserData(user));
      data.profile = {
        ...(data.profile || {}),
        ...profileIdentityForUser(user, data.profile || {}),
      };
      await store.saveUserWithAccount(user, account, data);
      return issueSession(user);
    }

    return store.update(async (db) => {
      let user = db.users.find((item) => item.email === cleanEmail);
      if (!user) {
        user = createUser({ email: cleanEmail, name, avatarUrl });
        db.users.push(user);
      } else {
        user.name = name || user.name;
        user.avatarUrl = avatarUrl || user.avatarUrl || "";
        user.updatedAt = new Date().toISOString();
      }

      const providerId = googleSub || cleanEmail;
      const existing = db.accounts.find((item) => item.userId === user.id && item.provider === "google");
      if (!existing) {
        db.accounts.push({
          id: `acc_${Date.now()}_${randomBytes(4).toString("hex")}`,
          userId: user.id,
          provider: "google",
          providerId,
          passwordHash: null,
          createdAt: new Date().toISOString(),
        });
      }
      const data = await ensureUserData(db, user);
      data.profile = {
        ...(data.profile || {}),
        ...profileIdentityForUser(user, data.profile || {}),
      };
      return issueSession(user);
    });
  }

  async function userFromToken(token) {
    const payload = verifyToken(token);
    if (!payload) return null;
    if (store.findUserById) {
      const user = await store.findUserById(payload.sub);
      return user ? publicUser(user) : null;
    }
    const db = await store.read();
    const user = db.users.find((item) => item.id === payload.sub);
    return user ? publicUser(user) : null;
  }

  return {
    register,
    login,
    googleLogin,
    userFromToken,
    publicUser,
    ensureUserData,
    repairStoredProfile,
  };
}
