# Sernite Technology Services — End-to-End Technical Documentation

This document complements the root [README.md](../README.md) with complete architecture details, authentication flows, database schemas, API specifications, troubleshooting, and deployment steps.

---

## 1. High-Level Architecture

```mermaid
flowchart LR
  User[Browser / React 19 + Vite] -->|HTTPS / REST JSON + Bearer JWT| API[Express 5 API Server]
  User -->|Google Identity Services| Google[Google OAuth 2.0]
  API -->|Verify ID Token| Google
  API -->|Mongoose 8 ODM| DB[(MongoDB Atlas)]
  API -->|SMTP| Email[Gmail / Nodemailer]
  API -->|Disk Storage| Uploads[/backend/uploads/]
```

- **Frontend (`Frontend/`)**: React 19 SPA with React Router v7, page-specific CSS, responsive layouts, accessibility (`aria-*`, keyboard navigation, `prefers-reduced-motion`), and local fallback data when the API is temporarily offline.
- **Backend (`backend/`)**: Express 5 REST API with ES Modules, centralized error handling, DB readiness guard (`503` when disconnected), Multer resume uploads, and automatic initial seeding (`seed()`).
- **Database**: MongoDB Atlas via Mongoose 8.

---

## 2. Authentication, OTP & OAuth Flows

### A. Email / Password Registration & Login
1. **Registration (`/register`)**: Client validates fields + password strength → user verifies email with 6-digit OTP (`purpose: "register"`) → `POST /api/auth/register` checks signed `emailVerificationToken`, hashes password with `bcryptjs` (cost `12`), creates `User`, returns `{ token, user }`.
2. **Login (`/login`)**: `POST /api/auth/login` checks `Admin` then `User` collections, verifies password via `bcrypt.compare()`, checks `emailVerified` for non-admin users, signs a 7-day JWT (`{ id, role }`).
3. **Session Storage**: Frontend stores `sernite_token` and `sernite_user` in `localStorage` and dispatches a `storage` event so `Header.jsx` updates immediately.

### B. OTP Verification (`OtpVerifyRow.jsx`)
- `POST /api/auth/send-otp` generates a 6-digit cryptographic OTP (`crypto.randomInt`), hashes it with `bcryptjs` (cost `10`), stores it in `OtpVerification` with a **10-minute TTL expiry**, and sends it via SMTP (email) or Twilio/Fast2SMS (phone).
- `POST /api/auth/verify-otp` checks expiry, enforces a **5-attempt brute-force limit** (`429 Too Many Requests`), verifies hash with `bcrypt.compare()`, and returns a signed **30-minute JWT `verificationToken`**.

### C. Forgot / Reset Password
1. `/forgot-password` verifies OTP with `purpose: "reset"`.
2. Navigates to `/reset-password` with `{ channel, target, resetToken }`.
3. `POST /api/auth/reset-password` validates `resetToken`, hashes the new password (`bcryptjs`, cost `12`), and saves it.

### D. Google Sign-In (`GoogleSignInButton.jsx`)
1. Loads Google Identity Services (`https://accounts.google.com/gsi/client`) using `VITE_GOOGLE_CLIENT_ID`.
2. Opens Google's native account chooser popup and receives `response.credential` (ID token).
3. Sends `POST /api/auth/google` with `{ credential }`.
4. Backend verifies the token with Google's `tokeninfo` endpoint, checks `aud === GOOGLE_CLIENT_ID` and `email_verified === 'true'`, finds or creates the account, and returns `{ token, user }`.

### E. Role-Based Access Control (RBAC)
- `auth` middleware (`backend/src/middleware.js`): Parses `Authorization: Bearer <token>`, verifies JWT, attaches `req.user`.
- `admin` middleware (`backend/src/middleware.js`): Ensures `req.user.role === 'admin'`, otherwise returns `403 Forbidden`.
- Frontend guards: `UserDashboardPage.jsx` redirects unauthenticated users to `/login`; `AdminLayout.jsx` redirects non-admins to `/dashboard`.

---

## 3. MongoDB Schema Summary (`backend/src/models.js`)

| Model | Key Fields | Notes |
|---|---|---|
| `User` | `name`, `email` (unique), `password` (`select: false`), `role`, `company`, `phone`, `emailVerified`, `phoneVerified` | Passwords never returned in queries |
| `Admin` | `name`, `email` (unique), `password` (`select: false`), `role: 'admin'`, `company`, `phone` | Separate collection for admin privilege |
| `OtpVerification` | `target` (indexed), `channel`, `purpose`, `codeHash`, `attempts`, `verified`, `expiresAt` | **TTL index** (`expires: 0`) auto-deletes expired OTPs |
| `Contact` | `name`, `email`, `phone`, `company`, `subject`, `message`, `status`, `source`, `crmNotes` | Status enum: `New`, `In Progress`, `Resolved` |
| `Inquiry` | Same as `Contact` + `service`, `budget`, `timeline` | `source: 'quote'` |
| `Blog` | `title`, `slug` (unique), `summary`, `content`, `category`, `author`, `thumbnail`, `published` | Public endpoints return only `published: true` |
| `Project` | `title`, `slug` (unique), `summary`, `category`, `client`, `industry`, `year`, `duration`, `image`, `technologies`, `highlights`, `context`, `challenge`, `solution`, `outcome`, `approach`, `deliverables`, `outcomes`, `relatedServices`, `featured` | Powers Portfolio, Projects, Case Studies & Home previews |
| `Testimonial` | `quote`, `name`, `role`, `company`, `image` | Managed from Admin Dashboard |
| `Career` | `title`, `department`, `location`, `type`, `description`, `requirements`, `status` | Status enum: `Open`, `Closed` |
| `Application` | `name`, `email`, `phone`, `career` (`ref: 'Career'`), `coverLetter`, `resumeUrl`, `status` | Status enum: `New`, `Reviewed`, `Shortlisted`, `Rejected` |

---

## 4. Admin CRM Export Feature

Located in `Frontend/src/features/admin/adminExport.js` & `ExportMenu.jsx` (zero extra npm dependencies):
- **CSV (`.csv`)**: RFC-4180 escaped with UTF-8 BOM (`\uFEFF`) for clean Excel opening.
- **Excel (`.xls`)**: Styled SpreadsheetML XML workbook with bold deep-teal headers and cell borders.
- **PDF**: Landscape print-ready Sernite HTML report opening in a new tab with `window.print()` → *Save as PDF*.

Available on both `/admin` (exports whichever tab is active) and `/admin/inquiries` (exports currently filtered CRM leads).

---

## 5. Individual Service Pages (Pages 6–15)

All 10 service routes render `Frontend/src/pages/services/ServiceDetailPage.jsx` driven by `Frontend/src/data/servicePagesData.js`, each with **unique content** and a **unique online Pexels image** (10 distinct photo IDs):

- `/web-development` — Business problem, offerings, deliverables, benefits, tech stack, 4-step workflow, related work & services
- `/software-development`
- `/mobile-app-development` (links to Android & iOS pages)
- `/android-app-development`
- `/ios-app-development`
- `/cloud-computing`
- `/ai-machine-learning`
- `/ui-ux-design`
- `/e-commerce-development`
- `/crm-erp-development`

---

## 6. Common Troubleshooting

| Issue | Cause | Fix |
|---|---|---|
| `MongoDB unavailable: ... IP that isn't whitelisted` | Current Wi-Fi/hotspot IP changed | MongoDB Atlas → *Security → Network Access* → **Add Current IP Address** (or `0.0.0.0/0` for dev) → wait 30–60s → type `rs` in backend terminal |
| `Database is currently unavailable` (`503`) | Backend started without live DB connection | Check `GET /api/health` and ensure `MONGODB_URI` is valid and has no UTF-8 BOM |
| Google button shows "not configured yet" | Missing `VITE_GOOGLE_CLIENT_ID` | Add `VITE_GOOGLE_CLIENT_ID` in `Frontend/.env` and `GOOGLE_CLIENT_ID` in `backend/.env`, then restart both servers |
| Google popup closes with origin error | Local/live domain not whitelisted | Add origin (e.g., `http://localhost:5173`) in Google Cloud Console → *Clients → Authorized JavaScript origins* |
| Email OTP returns `503` | SMTP credentials missing | Configure `SMTP_USER` and `SMTP_PASS` (Gmail App Password) in `backend/.env` |
| PDF export blocked | Browser popup blocker | Allow popups for the site and click **PDF** again |

---

## 7. Security & Git Hygiene Checklist

- Never commit `backend/.env` or `Frontend/.env` (both are gitignored — verify with `git check-ignore backend/.env Frontend/.env`).
- Never put database URIs, JWT secrets, SMTP passwords, or private API keys in `Frontend/` or any `VITE_*` variable.
- Keep `node_modules/` and `Frontend/dist/` out of Git.
- Rotate the default seeded admin password before production launch.
