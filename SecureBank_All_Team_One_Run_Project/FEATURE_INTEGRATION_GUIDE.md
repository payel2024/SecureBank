# SecureBank – additive 6-feature integration

This update keeps the existing pages and routes and adds a separate customer-security API plus a live Security Reports page.

## Included
1. Customer dashboard Money Transfer form. Internal Finsheild account transfers are implemented in the API flow. External bKash/Nagad/Rocket/Upay/other-bank rails are deliberately disabled until a real, approved provider API and merchant credentials are configured.
2. Transaction risk scoring (amount, last-hour frequency and hourly volume), persisted in `TransactionRisk`; high risk is blocked, medium/low risk enters additional verification flow.
3. Security alerts API and customer dashboard view.
4. Customer login/transaction history view, backed by existing `LoginAttempt` and `Transaction` records.
5. Admin Security Reports page with severity/date filters, CSV export and browser Print → Save as PDF.
6. Admin security overview API combining actual SecurityLog, LoginAttempt, TransactionRisk and SecurityAlert records.

## Important security/integration limits
- Do not enable transfer completion until a verified SMS/email OTP provider is integrated. The API intentionally does not return OTP codes to the browser or logs. Set `TRANSFER_OTP_DELIVERY_ENABLED=true` only after implementing and testing secure delivery in `security-features.routes.js`.
- External wallet/bank transfers are not simulated as real payments. They return HTTP 501 until provider APIs are connected.
- SQLi, XSS, CSRF, broken access control and OWASP findings are not fabricated. This report shows only events currently recorded by the app. Add a tested WAF/security-event instrumentation layer before claiming those attack classes are detected.
- Existing login activity is shown from `LoginAttempt`; only events already recorded by the current login flow appear.

## Setup after extracting
1. Keep your existing local `backend/.env` file; this delivery intentionally excludes secrets. Do not replace it with a shared `.env`.
2. In `backend`, install dependencies if needed: `npm install`.
3. Apply the additive Prisma schema changes to your existing MySQL database: `npx prisma db push`.
4. Regenerate Prisma Client: `npx prisma generate`.
5. Start backend: `npm run dev`.
6. In a second terminal, go to `frontend`, run `npm install`, then `npm run dev`.

## Verification note
The supplied archive contained pre-existing `node_modules` built for a different runtime. A frontend build could not be completed in this environment because Vite/Rolldown's native optional binding was missing. Prisma schema validation was also blocked because the Prisma schema engine could not be downloaded in this offline environment. Run the setup commands above on the development PC and resolve any migration/client errors before using this as a banking deployment.


## Internal transfer mode (prototype)

- Finsheild-to-Finsheild transfers are processed internally after the customer password is verified. A verified email address and email OTP delivery provider are not required for this internal transfer flow.
- High-risk transfers remain blocked by the risk rules. Low- and medium-risk internal transfers proceed after password verification and are recorded with their risk decision.
- bKash, Nagad, Rocket, Upay, and other-bank transfers return `Feature not implemented` until an approved payment-provider/bank integration is configured.
- This is a development prototype, not a production banking/payment rail.
