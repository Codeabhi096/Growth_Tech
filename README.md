# Sernite Technology Services

Production-style **30-page full-stack MERN technology services website** built for **Sernite Technology Services** — featuring a responsive React UI, Express REST API backend, MongoDB/Mongoose persistence, JWT & Google/OTP authentication, and an Admin CRM Console with CSV/Excel/PDF exports.

---

## Live Links & Submission Media

| Resource | Link |
|---|---|
| **Live Frontend (Vercel)** | [https://growth-tech-iota.vercel.app/](https://growth-tech-iota.vercel.app/) |
| **Live Backend (Render)** | [https://sernite-backend.onrender.com/](https://sernite-backend.onrender.com/) |
| **Backend API Base URL** | [https://sernite-backend.onrender.com/api](https://sernite-backend.onrender.com/api) |
| **API Health Check** | [https://sernite-backend.onrender.com/api/health](https://sernite-backend.onrender.com/api/health) |
| **GitHub Repository** | [https://github.com/teamsernite-create/Sernite](https://github.com/teamsernite-create/Sernite) |
| **All 30 Page Screenshots (Google Drive)** | [View Screenshots Folder](https://drive.google.com/drive/folders/12smMoqdgN2fX2UdezzEhbba9t03_a7io?usp=sharing) |
| **Project Demo Video (2–4 Min, Google Drive)** | [Watch Demo Video](https://drive.google.com/file/d/1vfxSzVDbNTNeaXF04gTIhuzYn93ZowRg/view?usp=sharing) |

> **Demo Video Walkthrough:** Home & scroll animations → Services / Portfolio / Blog → Contact & Quote form DB save → Register / Login & User Dashboard → Admin Console CRM & CSV/Excel/PDF exports.

---

## Screenshots

> Core page previews are embedded below. Full 30-page screenshots are available in the [Google Drive Screenshots Folder](https://drive.google.com/drive/folders/12smMoqdgN2fX2UdezzEhbba9t03_a7io?usp=sharing).

### Home Page
![Sernite Home Page](./docs/screenshots/home.jpg)

### About Us
![Sernite About Page](./docs/screenshots/about.jpg)

### Our Portfolio / Work
![Sernite Portfolio Page](./docs/screenshots/portfolio.jpg)

### Insights & Blog
![Sernite Blog Page](./docs/screenshots/blog.jpg)

### Sign In
![Sernite Sign In Page](./docs/screenshots/signin.jpg)

### Create Account
![Sernite Register Page](./docs/screenshots/register.jpg)

### Request a Quote
![Sernite Request a Quote Page](./docs/screenshots/quote.jpg)

### Admin Console & CRM Dashboard
![Sernite Admin Dashboard](./docs/screenshots/admin-dashboard.jpg)

---

## Key Technical Highlights & Features

- **30 Distinct Responsive Pages** tailored for mobile, tablet, and desktop screens with zero dead links.
- **Unified Design & Motion System:** Consistent full-viewport heroes across desktop, identical `1280px` container grid, GPU-only staggered scroll-rise motion graphics, hover spotlight sheen, and full `prefers-reduced-motion` support.
- **10 Dedicated Service Pages** with unique scope, tech stacks, deliverables, and workflows.
- **Interactive Portfolio, Projects & Case Studies** with category filtering, search, and detail views (`/projects/:slug`).
- **Insights / Blog** with search, category filters, and dynamic detail pages (`/blog/:slug`).
- **Careers & Applications** with open role listings and Multer resume upload support.
- **Contact Us & Request a Quote** forms with client- and server-side validation persisted to MongoDB.
- **Real Authentication & RBAC:** Hashed passwords, JWT sessions, protected `/dashboard` and `/admin` routes, role-based access control, Google Sign-In, email/phone OTP verification, and forgot/reset password flow.
- **Admin CRM & Exports:** Inquiry/Quote pipeline status tracking (`New → In Progress → Resolved`), soft-delete & restore support, CRUD management for Blogs/Projects/Testimonials/Careers, and CSV/Excel/PDF exports.

---

## Tech Stack

- **Frontend:** React 19 (Vite), React Router, HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js, JWT, Multer
- **Database:** MongoDB, Mongoose (10 collections)
- **Deployment:** Vercel (Frontend), Render (Backend), MongoDB Atlas (Database)
- **Version Control:** Git & GitHub

---

## System Architecture & Folder Structure

```text
Growth_Tech/
├── Frontend/                     # React 19 + Vite SPA (30 routes)
│   └── src/
│       ├── components/layout/    # Sticky Header, Mega Menu & Responsive Drawer
│       ├── components/ui/        # GlobalScrollMotion, Hero Backdrops, OTP, Google Sign-In
│       ├── pages/                # Home, About, Services, ServiceDetail, Industries, Team, FAQ
│       ├── features/             # Auth, Quote, Contact, Portfolio, Blog, Careers, Dashboard, Admin CRM
│       ├── data/                 # Structured content & fallback data modules
│       ├── services/             # Centralized API client & endpoint helpers
│       └── styles/               # tokens.css, motion.css, layout-uniform.css
├── backend/                      # Node.js + Express REST API
│   └── src/
│       ├── index.js              # Express server, CORS, auth/CRUD routes & Multer uploads
│       ├── middleware.js         # JWT auth verification & admin RBAC guards
│       ├── models.js             # Mongoose schemas (10 collections incl. soft-delete fields)
│       └── seedData.js           # Database seeding for services, blogs, projects, careers
├── docs/
│   ├── screenshots/              # Screenshots embedded in README.md
│   └── README.md                 # Extended technical documentation
└── README.md                     # Public GitHub overview with live links & setup steps
```

---

## Complete 30-Page Directory & Route Map

| # | Page Name | Route | Key Functionality |
|---:|---|---|---|
| 1 | Home Page | `/` | Hero, scroll-rise sections, services, work, blog, CTA |
| 2 | About Us | `/about` | Mission, principles, metrics, delivery model |
| 3 | Our Services | `/services` | Filterable directory of 10 service practices |
| 4 | Industries We Serve | `/industries` | Sector explorer, challenges & outcomes |
| 5 | Contact Us | `/contact` | Validated inquiry form stored in MongoDB |
| 6 | Web Development | `/web-development` | Dedicated service scope, stack & workflow |
| 7 | Software Development | `/software-development` | Custom systems, portals & automation |
| 8 | Mobile App Development | `/mobile-app-development` | Cross-platform & native mobile overview |
| 9 | Android App Development | `/android-app-development` | Kotlin, Compose & Play Store delivery |
| 10 | iOS App Development | `/ios-app-development` | Swift, SwiftUI & App Store compliance |
| 11 | Cloud Computing | `/cloud-computing` | AWS, Docker, CI/CD & migrations |
| 12 | AI & Machine Learning | `/ai-machine-learning` | Automation, RAG & applied intelligence |
| 13 | UI/UX Design | `/ui-ux-design` | Research, prototypes & design systems |
| 14 | E-commerce Development | `/e-commerce-development` | Storefronts, checkout & inventory APIs |
| 15 | Custom CRM & ERP | `/crm-erp-development` | Role-based ops, reporting & workflows |
| 16 | Our Portfolio | `/portfolio` | Filterable project showcase from backend |
| 17 | Case Studies | `/case-studies` | Challenge, solution & outcome breakdowns |
| 18 | Our Projects | `/projects` | Project listing + `/projects/:slug` details |
| 19 | Our Team | `/team` | Leadership profiles & expertise |
| 20 | Careers / Jobs | `/careers` | Open roles + resume upload application |
| 21 | Blog Listing | `/blog` | Searchable, filterable articles from DB |
| 22 | Blog Details | `/blog/:slug` | Full article view & related posts |
| 23 | Testimonials | `/testimonials` | Client feedback loaded from MongoDB |
| 24 | FAQ | `/faq` | Accessible accordion answers |
| 25 | Request a Quote | `/quote` | Structured brief saved to Inquiries DB |
| 26 | User Registration | `/register` | Hashed signup + OTP & Google Sign-In |
| 27 | User Login | `/login` | JWT login + forgot/reset password flow |
| 28 | User Dashboard | `/dashboard` | Protected portal for inquiries & profile |
| 29 | Admin Dashboard | `/admin` | Stats, CRM pipeline, content CRUD & export |
| 30 | Manage Contact Inquiries | `/admin/inquiries` | Filter, notes, status updates & restore |

---

## MongoDB Database Collections (Mongoose Models)

Defined in `backend/src/models.js` with automatic `timestamps` and soft-delete fields (`isDeleted`, `deletedAt`, `deletedBy`) where applicable:

| Collection / Model | Key Fields | Purpose |
|---|---|---|
| **User** | `name`, `email` (unique), `password`, `role`, `company`, `phone`, `emailVerified` | Registered user accounts & verification status |
| **Admin** | `name`, `email` (unique), `password`, `role ('admin')` | Admin console & RBAC authentication |
| **OtpVerification** | `target`, `channel`, `purpose`, `codeHash`, `attempts`, `verified`, `expiresAt` (TTL) | Secure expiring email/phone OTP verification |
| **Contact** | `name`, `email`, `phone`, `company`, `subject`, `message`, `status`, `crmNotes` | General contact form submissions |
| **Inquiry** | `name`, `email`, `service`, `budget`, `timeline`, `subject`, `message`, `status` | Quote requests & lead pipeline records |
| **Blog** | `title`, `slug` (unique), `summary`, `content`, `category`, `author`, `thumbnail` | Dynamic blog articles & publishing |
| **Project** | `title`, `slug` (unique), `category`, `client`, `technologies[]`, `outcomes[]`, `featured` | Portfolio projects & detailed case studies |
| **Testimonial** | `quote`, `name`, `role`, `company`, `image` | Client feedback displayed publicly & managed |
| **Career** | `title`, `department`, `location`, `type`, `experience`, `requirements[]`, `status` | Open job listings managed by Admin |
| **Application** | `name`, `email`, `phone`, `career` (ref), `coverLetter`, `resumeUrl`, `status` | Candidate applications & resume uploads |

---

## Backend REST API Endpoints

**Base URL:** `https://sernite-backend.onrender.com/api`  
Protected routes require header: `Authorization: Bearer <JWT>`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | API & server health status check |
| `POST` | `/api/auth/send-otp` | Public | Send OTP for register/login/reset/apply |
| `POST` | `/api/auth/verify-otp` | Public | Verify OTP code securely |
| `POST` | `/api/auth/register` | Public | Create user account (hashed password) |
| `POST` | `/api/auth/login` | Public | Authenticate user/admin & issue JWT |
| `POST` | `/api/auth/google` | Public | Google OAuth sign-in / registration |
| `POST` | `/api/auth/reset-password` | Public | Reset account password after OTP |
| `GET` | `/api/auth/me` | JWT | Return active authenticated session |
| `POST` | `/api/contact` | Public | Submit contact inquiry to MongoDB |
| `POST` | `/api/quotes` | Public | Submit project quote request |
| `GET` | `/api/blogs` & `/api/blogs/:slug` | Public | List published blogs / fetch single post |
| `GET` | `/api/projects` & `/api/projects/:slug` | Public | List portfolio / fetch project detail |
| `GET` | `/api/testimonials` | Public | List client testimonials |
| `GET` | `/api/careers` | Public | List active job openings |
| `POST` | `/api/careers/:id/apply` | Public | Submit application with resume upload |
| `GET` | `/api/dashboard/me` | JWT | User's inquiries & application history |
| `GET` | `/api/admin/stats` | Admin | Dashboard counts & CRM summary |
| `GET` | `/api/admin/users` | Admin | List registered users |
| `GET` / `POST` | `/api/admin/inquiries` | Admin | List / create CRM inquiry records |
| `PATCH` / `DELETE` | `/api/admin/inquiries/:id` | Admin | Update status/notes or soft-delete |
| `POST` | `/api/admin/inquiries/:id/restore` | Admin | Restore soft-deleted inquiry |
| `GET` / `POST` / `PUT` / `DELETE` | `/api/admin/{blogs\|projects\|testimonials\|careers}` | Admin | Full CRUD + `/:id/restore` for content modules |
| `GET` / `PATCH` / `DELETE` | `/api/admin/applications` | Admin | Review, update status, delete & restore |

---

## Local Setup & Run Instructions

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**
- **MongoDB** (local instance or MongoDB Atlas connection URI)

### 1. Clone the Repository

```bash
git clone https://github.com/teamsernite-create/Sernite.git
cd Sernite
```

### 2. Backend Setup & Run (Port `5000`)

```bash
cd backend
npm install
```

Create a `backend/.env` file (never commit `.env` to GitHub):

```env
PORT=5000
MONGO_URI=<your-mongodb-connection-uri>
JWT_SECRET=<your-strong-jwt-secret>
CLIENT_URL=http://localhost:5173
# Optional: SMTP / Google OAuth keys for OTP email & Google Sign-In
```

Start the backend server:

```bash
npm run dev
```

Verify the backend is running by visiting:

```text
http://localhost:5000/api/health
```

### 3. Frontend Setup & Run (Port `5173`)

Open a **new terminal** and run:

```bash
cd Frontend
npm install
```

Create a `Frontend/.env` file (never commit `.env` to GitHub):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite development server:

```bash
npm run dev
```

Open the app in your browser at:

```text
http://localhost:5173
```

---

## Production Deployment Environment Variables

- **Backend (Render):** `PORT`, `MONGO_URI` (MongoDB Atlas), `JWT_SECRET`, `CLIENT_URL` (`https://growth-tech-iota.vercel.app`), plus optional SMTP / Google OAuth keys.
  - Live URL: [https://sernite-backend.onrender.com/](https://sernite-backend.onrender.com/)
- **Frontend (Vercel):** `VITE_API_URL` set to `https://sernite-backend.onrender.com/api`
  - Live URL: [https://growth-tech-iota.vercel.app/](https://growth-tech-iota.vercel.app/)

---

## Security & Evaluation Credentials Note

- **No secrets or `.env` files are committed** to this public repository.
- **Test User & Admin CRM evaluation credentials** are provided **privately** inside the final delivery PDF/email submission package only — never commit passwords or private keys to GitHub.
