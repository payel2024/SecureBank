# Suspicious Transaction Detection (Payel)

## Detection rule
An alert is created after a successful transfer when BOTH conditions are true:
1. The source account has more than 5 successful transactions in the last 24 hours (including the current transfer).
2. The current transfer amount is greater than BDT 50,000.

The alert records customer name, mobile number, account number, amount, transaction count and transaction ID.

## Admin action
Admins can review alerts from **Admin Dashboard → Suspicious Transaction Detection** and choose **Block Account**. Detection itself does not automatically block the customer.

## Main project files
- `backend/routes/security-features.routes.js`
- `frontend/src/pages/admin/SuspiciousTransactions.jsx`
- `frontend/src/pages/admin/AdminDashboard.jsx`
- `frontend/src/routes/AppRoutes.jsx`

The `source/` directory contains copies for team review. Edit the main project files above to change the running application.
