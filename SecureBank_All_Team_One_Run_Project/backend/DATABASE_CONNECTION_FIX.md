# MySQL / Prisma connection configuration

The backend Prisma MariaDB adapter now accepts either the `DB_*` variables or
`DATABASE_URL`. Explicit `DB_*` values take precedence. No real credentials are
included in this package.

1. Copy `.env.example` to `.env` in this `backend` folder.
2. Set `DB_PASSWORD` to your own MySQL password and confirm `DB_NAME` matches
   the schema shown in MySQL Workbench (for this project, normally
   `securebank_db`).
3. Keep `DATABASE_URL` in sync for Prisma CLI commands. URL-encode special
   characters in its password.
4. Stop the running backend with Ctrl+C, then restart with `npm run dev`.
5. Check `http://localhost:5000/api/db-health`. It should return
   `success: true` before testing customer login.

If the database health check still fails, verify that the MySQL80 Windows
service is running, that port 3306 is listening, and that the configured user
has access to the selected database. Do not share `.env` or passwords.
