# Separate feature folders (13)

Each requested feature has its own folder under MOON, PAYEL, or MASRAFI. Source copies preserve their original backend/frontend paths under each feature's `source/` directory. Shared source files are intentionally duplicated where they support more than one feature. The complete runnable application remains in the project root's `backend/` and `frontend/` folders.

## Important source mapping notes
- Risk-Based Blocking, Suspicious Detection, 2FA verification flow, Transaction Verification, and Security Alerts share logic in `backend/routes/security-features.routes.js`.
- Device Monitoring and Device Blocking share device-related backend/frontend sources.
- Login & Transaction History uses shared authentication, transaction, admin, and security route sources.
