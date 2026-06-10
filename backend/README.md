# UPI+ Backend

Backend local por fases para volver la app funcional sin depender solo de `localStorage`.

## Fase 1 - Base ejecutable

- Servidor HTTP Node sin dependencias externas.
- CORS para el frontend Vite.
- Persistencia JSON en `backend/data/db.json`.
- Seed desde `data.js`, para mantener materias, horario, calendario, mapa y social alineados con la app actual.
- Health check: `GET /api/health`.

## Fase 2 - Autenticacion

- Registro con cualquier correo valido.
- Login email/password.
- Login Google dev: `POST /api/auth/google`.
- Token firmado por HMAC en `Authorization: Bearer`.
- Password hashing con PBKDF2.

## Fase 3 - Datos de la app

Endpoints protegidos:

- `GET /api/me/bootstrap`
- `POST /api/me/import-local-data`
- `GET/PATCH /api/me/profile`
- `GET/PATCH /api/me/settings`
- `GET/POST/PATCH/DELETE /api/tasks`
- `GET/POST/PATCH/DELETE /api/notes`
- `GET/POST/DELETE /api/attendance`
- `GET/PATCH /api/grades`
- `GET/POST/DELETE /api/connections`
- `GET/POST /api/chat/:friendId`
- `PATCH /api/chat/messages/:messageId`
- `POST /api/chat/:friendId/read`
- `GET/PATCH/DELETE /api/friend-notes/:friendId`
- `GET/POST/PATCH/DELETE /api/groups`
- `GET/PATCH/PUT/POST/DELETE /api/notifications/*`

Endpoints publicos:

- `GET /api/catalog`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/google`

## Fase 4 - Frontend

`api-client.js` intenta usar el backend en `http://127.0.0.1:8787/api`. Si no esta activo, el login actual sigue funcionando en modo local.

## Comandos

```bash
npm run backend
npm run backend:test
npm run dev
```

## Fase 5 - PostgreSQL

El backend ya puede usar dos stores con la misma interfaz:

- `JsonStore`: default local para desarrollo rapido.
- `PostgresStore`: produccion cuando existe `DATABASE_URL` o `UPI_STORE=postgres`.

Comandos:

```bash
npm run postgres:up
npm run postgres:bootstrap
npm run backend:migrate
npm run backend:import-json
```

Variables:

```bash
UPI_BACKEND_SECRET=change-me
UPI_ALLOWED_ORIGINS=http://127.0.0.1:5190,http://localhost:5190
UPI_GOOGLE_CLIENT_ID=google-web-client-id.apps.googleusercontent.com
DATABASE_URL=postgres://user:pass@host:5432/db
UPI_STORE=postgres
PGSSLMODE=require
```

El backend carga `.env.local` y `.env` automaticamente. En produccion, `UPI_BACKEND_SECRET` es obligatorio.
Si `UPI_GOOGLE_CLIENT_ID` existe, el frontend renderiza Google Identity Services y el backend valida el ID token emitido para ese cliente. Si no existe, se conserva el flujo Google dev local.

Modelo actual en PostgreSQL:

- `users`
- `accounts`
- `user_data` (`JSONB` completo por usuario como snapshot de compatibilidad)
- `user_profiles`
- `user_settings`
- `subject_progress`
- `tasks`
- `notes`
- `attendance_entries`
- `grade_overrides`
- `connections`
- `friend_notes`
- `chat_messages`
- `study_groups`
- `notification_prefs`
- `notification_dismissals`
- `backend_meta`
- `schema_migrations`

El contrato HTTP no cambia para los modulos ya conectados: los endpoints siguen usando `profile`, `tasks`, `notes`, `attendance`, `gradeOverrides`, `connections`, `chats`, `groups`, `friendNotes`, `notificationPrefs` y `notificationDismissals` con la misma forma que el frontend ya consume.

Estado actual: Docker PostgreSQL local, migraciones y smoke tests cubren autenticacion, Google dev, perfil, materias, tareas, notas, asistencia, calificaciones, conexiones, chat, grupos, notas privadas y notificaciones.
