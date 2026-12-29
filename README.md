# Sernite Technology Services

A modern, responsive **30-page technology services website** built for **Sernite** — showcasing services, industries, portfolio, case studies, blog insights, careers, testimonials, FAQs, user portal, and an admin CRM workspace.

---

## Live Website

**[Visit Sernite → https://growth-tech-iota.vercel.app/](https://growth-tech-iota.vercel.app/)**

---

## Screenshots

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

## Key Features

- **30 responsive pages** tailored for mobile, tablet, and desktop screens
- **Unified full-viewport hero layout & alignment** across pages for a cohesive experience
- **Smooth scroll-rise motion graphics** with staggered card reveals, hover sheen, and reduced-motion support
- **10 dedicated technology service pages** with unique content, tech stacks, and workflows
- **Interactive Portfolio, Projects & Case Studies** with category filtering and search
- **Insights / Blog** with search, category filters, and detailed article views
- **Careers & Applications** with role filtering and resume upload support
- **Contact Us & Request a Quote** forms with validation and confirmation states
- **Authentication & User Dashboard** with email/password login, Google Sign-In, OTP verification, and inquiry tracking
- **Admin Dashboard & CRM** for managing inquiries, blogs, projects, testimonials, careers, and exporting reports (CSV, Excel, PDF)

---

## Tech Stack

- **Frontend:** React.js, Vite, React Router, HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB

---

## Website Pages (30)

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
| 18 | Our Projects | `/projects` |
| 19 | Our Team | `/team` |
| 20 | Careers / Job Opportunities | `/careers` |
| 21 | Blog Listing | `/blog` |
| 22 | Blog Details | `/blog/:slug` |
| 23 | Testimonials | `/testimonials` |
| 24 | Frequently Asked Questions | `/faq` |
| 25 | Request a Quote | `/quote` |
| 26 | User Registration | `/register` |
| 27 | User Login | `/login` |
| 28 | User Dashboard | `/dashboard` |
| 29 | Admin Dashboard | `/admin` |
| 30 | Manage Contact Inquiries (CRM) | `/admin/inquiries` |

---

## Local Development

```bash
# Install & run frontend
cd Frontend
npm install
npm run dev

# Install & run backend (in a separate terminal)
cd backend
npm install
npm run dev
```

*(Configure environment variables locally using `.env` files — never commit `.env` files or secrets to version control.)*
