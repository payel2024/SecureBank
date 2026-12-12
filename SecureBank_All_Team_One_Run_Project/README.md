# SecureBank

SecureBank is organized as two independent applications:

- `frontend/` — React + Vite application
- `backend/` — Express API + Prisma + MySQL

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

To validate the frontend build:

```bash
cd frontend
npm run build
```

## Backend setup

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and set your local MySQL connection details and application secrets. Then run:

```bash
npx prisma generate
npm run dev
```

Apply database migrations only after confirming the configured database is the intended development database:

```bash
npx prisma migrate dev
```

Run the frontend and backend in separate terminals. Keep real credentials and `.env` files out of shared ZIP files.
