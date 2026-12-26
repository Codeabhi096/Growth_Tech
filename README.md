# Sernite Technology Services

A production-style MERN business website with 30 routes, reusable React components, REST APIs, JWT authentication, and MongoDB persistence.

## Setup

1. Install dependencies: `npm run install:all`
2. Copy `server/.env.example` to `server/.env`
3. Set `MONGODB_URI` and `JWT_SECRET`
4. Run `npm run dev`
5. Open `http://localhost:5173`

The API runs at `http://localhost:5000/api`.

## Evaluation login

When MongoDB is available, the backend seeds an administrator account:

- Email: `admin@sernite.com`
- Password: `Admin@123`

Change these credentials before a public deployment.

## Main API endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/contact`
- `POST /api/quotes`
- `GET /api/blogs`
- `GET /api/blogs/:slug`
- `GET /api/projects`
- `GET /api/projects/:slug`
- `GET /api/testimonials`
- `GET /api/careers`
- `POST /api/careers/:id/apply`
- `GET /api/dashboard/me`
- `GET /api/admin/stats`
- `GET /api/admin/inquiries`
- `PATCH /api/admin/inquiries/:id`
- `POST|PUT|DELETE /api/admin/blogs/:id`
- `POST|PUT|DELETE /api/admin/projects/:id`
- `POST|PUT|DELETE /api/admin/testimonials/:id`
- `POST|PUT|DELETE /api/admin/careers/:id`
