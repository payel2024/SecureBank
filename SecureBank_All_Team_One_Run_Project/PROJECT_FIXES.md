# SecureBank package notes

## Customer login GPS permission
- Removed the separate GPS consent checkbox from the customer login form.
- On Login submission, the browser's native geolocation permission prompt is requested.
- If the customer denies permission, GPS fields remain unavailable and the login flow continues.

## Admin login requests
- Pending login requests now expose the customer's `isLocked` status.
- When a customer account is locked, the Admin can explicitly choose **Unlock Account**.
- Unlock uses the existing admin-only `PATCH /api/auth/admin/customers/:customerId/unlock` endpoint.
- After a successful unlock, the pending request list refreshes; the Admin can then approve or reject the device request.
- Approval intentionally does not silently unlock a customer account. This keeps account-lock security separate from device approval.

## Run
1. Configure `backend/.env` using your own database credentials and new secrets.
2. Start MySQL.
3. In `backend`: `npm install`, `npx prisma migrate deploy`, `npx prisma generate`, `npm run dev`.
4. In `frontend`: `npm install`, `npm run dev`.
5. Test `http://localhost:5000/api/health` and `http://localhost:5000/api/db-health`.

Do not copy `.env` files into shared archives or commit secrets to source control.
