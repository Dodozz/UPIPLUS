import { cp, copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { transformFileAsync } from "@babel/core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const compiledDir = path.join(root, "compiled");
const distDir = path.join(root, "dist");

const jsxFiles = [
  "icons.jsx",
  "ui.jsx",
  "ios-frame.jsx",
  "tweaks-panel.jsx",
  "screen-home.jsx",
  "screen-subjects.jsx",
  "screen-notes.jsx",
  "social-helpers.jsx",
  "screen-extras.jsx",
  "screen-calendar.jsx",
  "screen-attendance.jsx",
  "screen-grades.jsx",
  "screen-social.jsx",
  "screen-new.jsx",
  "app.jsx",
];

async function compileSource(file) {
  const input = path.join(root, file);
  const output = path.join(compiledDir, file.replace(/\.jsx$/, ".js"));
  const result = await transformFileAsync(input, {
    babelrc: false,
    configFile: false,
    comments: true,
    compact: false,
    filename: file,
    presets: [["@babel/preset-react", { runtime: "classic" }]],
    sourceType: "script",
  });
  await writeFile(
    output,
    `// Generated from ${file}. Do not edit directly.\n(() => {\n${result.code}\n})();\n`,
    "utf8"
  );
}

async function copyVendor() {
  const vendorDir = path.join(compiledDir, "vendor");
  await mkdir(vendorDir, { recursive: true });
  await copyFile(
    path.join(root, "node_modules", "react", "umd", "react.production.min.js"),
    path.join(vendorDir, "react.production.min.js")
  );
  await copyFile(
    path.join(root, "node_modules", "react-dom", "umd", "react-dom.production.min.js"),
    path.join(vendorDir, "react-dom.production.min.js")
  );
}

async function buildCompiled() {
  await rm(compiledDir, { recursive: true, force: true });
  await mkdir(compiledDir, { recursive: true });
  for (const file of jsxFiles) {
    await compileSource(file);
  }
  await copyVendor();
}

async function buildDist() {
  await rm(distDir, { recursive: true, force: true });
  await mkdir(distDir, { recursive: true });
  for (const file of ["index.html", "styles.css", "data.js", "api-client.js"]) {
    await copyFile(path.join(root, file), path.join(distDir, file));
  }
  await cp(path.join(root, "compiled"), path.join(distDir, "compiled"), { recursive: true });
  await cp(path.join(root, "assets"), path.join(distDir, "assets"), { recursive: true });

  const htmlPath = path.join(distDir, "index.html");
  const html = await readFile(htmlPath, "utf8");
  await writeFile(htmlPath, html.replace(/styles\.css\?v=phase3-v2/g, "styles.css?v=prod"), "utf8");
}

await buildCompiled();
await buildDist();
console.log("Built compiled runtime and dist/.");
