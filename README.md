# SafeCard – Personal QR Code for Medical Emergencies

## Stack
React + Vite, React Router, CSS, Express, PostgreSQL, JWT, bcrypt and qrcode.react.

## Run locally
1. Install Node.js 18+ and PostgreSQL 14+.
2. Create database `safecard_db`.
3. Copy `backend/.env.example` to `backend/.env`, configure `DATABASE_URL`, `JWT_SECRET` and `CLIENT_URL`.
4. From `backend`: `npm install`; apply schema with `psql "$DATABASE_URL" -f database/schema.sql`; run `npm run seed`; then `npm run dev`.
5. Copy `frontend/.env.example` to `frontend/.env`; from `frontend` run `npm install` and `npm run dev`.
6. Open http://localhost:5173.

Demo accounts: `admin@safecard.local` / `DemoPass123!`; `user@safecard.local` / `DemoPass123!`.

## Included
Registration/login, hashed passwords, protected profile editing, emergency contact data, unique UUID public QR URLs, QR download and print, public profile without login, revoke/restore public access, admin user management and PostgreSQL schema/seed data.

## Privacy
Public endpoint explicitly selects only name, date of birth, blood group, allergies, conditions, medications, additional notes and emergency contact name/phone. It does not expose email, password hash, role, token or database identifiers. Public profile data is accessible to anyone holding the QR URL; share it only with informed consent. This student project is not a substitute for official medical identification or emergency services.

## API
`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `GET /api/dashboard`, `GET/PUT/DELETE /api/profile`, `POST /api/qr/revoke`, `GET /api/public/:id`. Admin: `GET /api/admin/overview`, `GET /api/admin/users`, `PATCH /api/admin/users/:id`.

Use HTTPS, backups, audit logs, and review public-data policy before deployment.
