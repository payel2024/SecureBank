# Run the shared SecureBank application

## 1. Requirements
- Node.js (LTS)
- MySQL Server and MySQL Workbench (or another MySQL client)
- VS Code

## 2. Configure database
Create/use the existing `securebank_db` database. Do not run schema-reset commands against a database containing important data.

Copy `backend/.env.example` to `backend/.env` and fill in your own local MySQL username/password and a strong JWT secret. Never share `.env` or commit it.

## 3. Install and run backend
Open a terminal in the project root:

```bash
cd backend
npm install
npx prisma generate
npm run dev
```

If this project uses Prisma migrations and this is a fresh/empty development database, inspect the migrations first, then run `npx prisma migrate deploy`. Do not use `prisma db push` on an existing database unless you have backed it up and reviewed the schema changes.

## 4. Install and run frontend
Open a SECOND terminal in the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite in the terminal (commonly `http://localhost:5173`). Backend normally listens on port 5000; check `backend/.env` and `backend/server.js` if different.

## 5. Important
- Run ONE backend and ONE frontend only. All three team members' features belong to this same app.
- The `.env` file is intentionally not included; create it locally from `.env.example`.
- OTP delivery may be development-only unless an SMS/email provider is configured.
- This is a development/student project, not a production banking system.
- Runtime behavior depends on your local database and environment; test before demo/submission.
