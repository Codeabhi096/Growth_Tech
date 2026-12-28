# Sernite Technology Services — Full Stack MERN Website

A complete **30-page technology services website** built with the **MERN stack** (React.js, Node.js, Express.js, MongoDB), featuring JWT authentication, bcrypt password hashing, Email/Mobile OTP verification, Google Sign-In (OAuth 2.0), resume uploads, User Dashboard, and an Admin Dashboard + CRM with **CSV, Excel (`.xls`), and PDF export**.

---

## Live Deployment

| Service | Live URL |
|---|---|
| **Frontend (Vercel)** | https://growth-tech-iota.vercel.app/ |
| **Backend API (Render)** | https://sernite-backend.onrender.com/ |
| **API Health Check** | https://sernite-backend.onrender.com/api/health |

> **Note:** The backend is hosted on Render's free tier, so the very first request after ~15 minutes of inactivity may take 30–60 seconds to wake up.

---

## Screenshots

### Home Page
![Sernite Home Page](./docs/screenshots/home-page.jpg)

### Our Services
![Sernite Services Page](./docs/screenshots/services-page.jpg)

### Our Portfolio / Work
![Sernite Portfolio Page](./docs/screenshots/portfolio-page.jpg)

### Sign In (Email/Password + Google OAuth 2.0)
![Sernite Sign In Page](./docs/screenshots/sign-in-page.jpg)

### Footer & Site Directory
![Sernite Footer Section](./docs/screenshots/footer-section.png)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 6, React Router DOM 7, HTML5, CSS3, JavaScript (ES6+) |
| Backend | Node.js (ES Modules), Express 5, CORS, Multer, Nodemailer |
| Database | MongoDB & Mongoose 8 |
| Auth & Security | `bcryptjs`, JWT (`jsonwebtoken`), OTP Verification, Google OAuth 2.0 (`gsi/client`) |
| Version Control | Git & GitHub |

---

## Project Structure

```text
Growth_Tech/
├── Frontend/
│   ├── index.html
│   ├── package.json
│   ├── public/media/                # Local images, video, and SVG technology logos
│   └── src/
│       ├── main.jsx                 # React entry point
│       ├── App.jsx                  # Router, layout shell, Header & Footer
│       ├── styles.css               # Global base styles
│       ├── Footer.css               # Footer styles
│       ├── components/
│       │   ├── layout/Header.jsx    # Sticky responsive navbar + 10-service mega menu
│       │   └── ui/
│       │       ├── OtpVerifyRow.jsx
│       │       └── GoogleSignInButton.jsx
│       ├── data/                    # Static/fallback content & servicePagesData.js
│       ├── pages/
│       │   ├── home/                # Page 1: Home Page
│       │   ├── company/             # Page 2: About Us, Page 19: Our Team
│       │   ├── services/            # Page 3: Services & Pages 6–15: ServiceDetailPage
│       │   ├── industries/          # Page 4: Industries We Serve
│       │   └── faq/                 # Page 24: FAQ
│       ├── features/
│       │   ├── inquiries/           # Page 5: Contact Us
│       │   ├── quote/               # Page 25: Request a Quote
│       │   ├── portfolio/           # Pages 16–18: Portfolio, Case Studies, Projects & Detail
│       │   ├── careers/             # Page 20: Careers + resume upload
│       │   ├── blog/                # Pages 21–22: Blog Listing & Details
│       │   ├── testimonials/        # Page 23: Testimonials
│       │   ├── auth/                # Pages 26–27: Register, Sign In, Forgot/Reset Password
│       │   ├── dashboard/           # Page 28: User Dashboard
│       │   └── admin/               # Pages 29–30: Admin Dashboard, CRM Inquiries & Export
│       └── services/                # apiClient.js, endpoints.js, localAdapter.js
├── backend/
│   ├── package.json
│   ├── uploads/                     # Uploaded candidate resumes (.pdf/.doc/.docx)
│   └── src/
│       ├── index.js                 # Express server, routes, health check & seed()
│       ├── middleware.js            # JWT auth & admin role middleware
│       └── models.js                # Mongoose schemas & models
├── docs/
└── package.json
```

---

## All 30 Required Website Pages

| # | Page | Route |
|---:|---|---|
| 1 | Home Page | `/` |
| 2 | About Us | `/about` |
| 3 | Our Services | `/services` |
| 4 | Industries We Serve | `/industries` |
| 5 | Contact Us | `/contact` |
| 6 | Web Development Services | `/web-development` |
| 7 | Software Development Services | `/software-development` |
| 8 | Mobile App Development | `/mobile-app-development` |
| 9 | Android App Development | `/android-app-development` |
| 10 | iOS App Development | `/ios-app-development` |
| 11 | Cloud Computing Services | `/cloud-computing` |
| 12 | Artificial Intelligence & Machine Learning | `/ai-machine-learning` |
| 13 | UI/UX Design Services | `/ui-ux-design` |
| 14 | E-commerce Development | `/e-commerce-development` |
| 15 | Custom CRM & ERP Development | `/crm-erp-development` |
| 16 | Our Portfolio | `/portfolio` |
| 17 | Case Studies | `/case-studies` |
| 18 | Our Projects (+ Detail) | `/projects`, `/projects/:slug` |
| 19 | Our Team | `/team` |
| 20 | Careers / Job Opportunities | `/careers` |
| 21 | Blog Listing | `/blog` |
| 22 | Blog Details | `/blog/:slug` |
| 23 | Testimonials | `/testimonials` |
| 24 | Frequently Asked Questions | `/faq` |
| 25 | Request a Quote | `/quote` |
| 26 | User Registration | `/register` |
| 27 | User Login (+ Forgot/Reset Password) | `/login`, `/forgot-password`, `/reset-password` |
| 28 | User Dashboard | `/dashboard` |
| 29 | Admin Dashboard | `/admin` |
| 30 | Manage Contact Inquiries (CRM + CSV/Excel/PDF Export) | `/admin/inquiries` |

---

## Local Setup Instructions

### 1. Backend Setup

Create `backend/.env` (never commit `.env` to Git):

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
GOOGLE_CLIENT_ID=your_google_oauth_client_id
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=Sernite <your_email@gmail.com>
```

Install dependencies and start the backend:

```bash
cd backend
npm install
npm run dev
```

Verify backend & database status at: `http://localhost:5000/api/health`

### 2. Frontend Setup

Create `Frontend/.env` (only public `VITE_*` variables — never put private keys here):

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

Install dependencies and start the frontend:

```bash
cd Frontend
npm install
npm run dev
```

Open: `http://localhost:5173`

To build for production:

```bash
cd Frontend
npm run build
```

---

## MongoDB Collections

| Collection | Purpose |
|---|---|
| `Users` | Registered user accounts (`bcrypt`-hashed passwords, verification flags) |
| `Admins` | Administrator accounts and roles |
| `Contacts` | Contact Us form submissions & CRM status/notes |
| `Inquiries` | Request a Quote submissions (service, budget, timeline, CRM status/notes) |
| `Blogs` | Blog posts, slugs, categories, authors, publish status |
| `Projects` | Portfolio projects, case study details, technologies, highlights |
| `Testimonials` | Client quotes and attribution |
| `Careers` | Open job listings |
| `Applications` | Candidate applications linked to `Career` + resume path |
| `OtpVerification` | Hashed OTP records with TTL auto-expiry and attempt limits |

---

## REST API Endpoints

### Health
- `GET /api/health` — Live server, MongoDB connection, and Google Auth config status

### Authentication & OTP
- `POST /api/auth/send-otp` — Send 6-digit OTP via Email/SMS
- `POST /api/auth/verify-otp` — Verify OTP and issue signed verification token
- `POST /api/auth/register` — Register new user account
- `POST /api/auth/login` — Sign in with email/password (returns JWT)
- `POST /api/auth/reset-password` — Reset password using verified OTP token
- `POST /api/auth/google` — Authenticate using Google OAuth ID token
- `GET /api/auth/me` — Current authenticated user profile *(Auth required)*

### Public Content & Forms
- `POST /api/contact` — Submit contact inquiry
- `POST /api/quotes` — Submit project quote request
- `GET /api/blogs` | `GET /api/blogs/:slug` — List published blogs / single post
- `GET /api/projects` | `GET /api/projects/:slug` — List projects / single project
- `GET /api/testimonials` — List testimonials
- `GET /api/careers` — List open career positions
- `POST /api/careers/:id/apply` — Submit job application with resume upload (`multipart/form-data`)

### User Dashboard *(JWT Required)*
- `GET /api/dashboard/me` — User profile, submitted inquiries, quotes, and applications

### Admin Dashboard & CRM *(Admin JWT Required)*
- `GET /api/admin/stats` — KPI counts across collections
- `GET /api/admin/users` — List registered users
- `GET /api/admin/inquiries` | `PATCH /api/admin/inquiries/:id` — View/filter inquiries, update status & CRM notes
- `GET / POST / PUT / DELETE /api/admin/blogs` — Blog CRUD
- `GET / POST / PUT / DELETE /api/admin/projects` — Project CRUD
- `GET / POST / PUT / DELETE /api/admin/testimonials` — Testimonial CRUD
- `GET / POST / PUT / DELETE /api/admin/careers` — Career listing CRUD
- `GET /api/admin/applications` | `PATCH /api/admin/applications/:id` — Review and update applicant status

---

## Security Notes
- `.env` files are excluded via `.gitignore`. Never commit database URIs, JWT secrets, SMTP passwords, or private API keys.
- All user passwords and OTP codes are hashed with `bcryptjs`.
- Protected routes enforce JWT verification (`auth`) and role-based access control (`admin`).

---

## Documentation
For full end-to-end technical architecture, authentication/OTP/OAuth flows, Mongoose schema specs, API request/response details, and deployment checklist, see [docs/README.md](./docs/README.md).

---

## Deployment Checklist (Frontend + Backend + DB)
1. **MongoDB Atlas:** Allow deployment server IPs (or `0.0.0.0/0` for dynamic cloud IPs) under *Security → Network Access*.
2. **Backend (Render / Railway):**
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Set environment variables: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (your live frontend URL), `GOOGLE_CLIENT_ID`, and optional `SMTP_*` / SMS keys.
3. **Frontend (Vercel / Netlify):**
   - Root directory: `Frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Set environment variables: `VITE_API_URL` (your live backend `/api` URL) and `VITE_GOOGLE_CLIENT_ID`.
   - Add your live frontend domain to Google Cloud Console → *Google Auth Platform → Clients → Authorized JavaScript origins*.
4. **Verify:** Open `<backend-url>/api/health` and confirm `database: "connected"` and `googleAuthConfigured: true`.

