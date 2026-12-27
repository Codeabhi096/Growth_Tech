# Sernite Frontend Modernization

## Project status

This repository currently contains a MERN prototype. The active work is **Phase 1: frontend modernization only**. The existing `backend/` is legacy prototype code and is out of scope for Phase 1: do not extend, refactor, or depend on it while modernizing pages.

No page is considered production-ready just because its prototype route exists. Each page must be reviewed, implemented/refactored, manually verified, and approved separately.

## Step 0 — Prototype audit

### Current repository shape

```text
Growth_Tech/
  frontend/
    index.html
    package.json
    src/
      main.jsx
      App.jsx
      styles.css
      data/
        homePageData.js
      pages/home/
        HomePage.jsx
        HomePage.css
      services/
        apiClient.js
        endpoints.js
        adapters/localAdapter.js
  backend/                 # Existing prototype, moved from server/ without code changes
  docs/
    README.md
  package.json
  .gitignore
  README.md
```

### Findings

- The frontend is a Vite + React application using React Router.
- `frontend/src/App.jsx` still owns most route definitions, page components, forms, auth state, API calls, and dashboard state. It is the main extraction/refactor boundary.
- `frontend/src/styles.css` contains the existing global styling and design tokens in one stylesheet.
- Most prototype routes still call `http://localhost:5000/api` directly through a helper in `App.jsx`. Page 1 has a small local-only adapter and initial endpoint registry; the remaining routes have not been moved to that boundary.
- Page 1 is extracted to `frontend/src/pages/home/` and reads its public content through that local-only adapter. Other prototype routes remain in `App.jsx` and still use the legacy API helper; they have not been refactored in this step.
- Authentication currently uses `localStorage` for token and user state. Phase 1 mock auth must remain frontend-only and must not persist real passwords or pretend to provide production security.
- Prototype routes exist for the requested page set, but several routes share one template or data source. Route presence is not evidence that page-specific content, accessibility, responsive behavior, or workflows are complete.
- The app folders are now physically separated as `frontend/`, `backend/`, and `docs/`. `client/` and `server/` were moved to their corresponding names; backend source and credentials were not edited.
- Root `npm run dev` and `npm run build` now target only `frontend/`. Other prototype routes still depend on the legacy API; they must be migrated to local adapters one approved page/module at a time.
- No Sernite-owned client photography or video was provided. The Home draft uses locally stored stock footage and vendor icons with verified reuse terms; they are illustrative only and must not be presented as Sernite client work.
- GitHub branch/remote and push readiness must be checked in the actual Git working copy before a commit or push. Do not include `.env`, credentials, or real personal inquiry data in commits.

## Phase 1 — Frontend-only architecture

### Target folder map

```text
frontend/
  index.html
  package.json
  public/
    media/                       # Only verified/licensed local assets
  src/
    app/                         # Router, app shell, providers
    components/
      layout/                    # Header, footer, navigation, page shell
      ui/                         # Accessible reusable primitives
      sections/                   # Reusable page sections
    config/                      # Public frontend configuration only
    data/                        # Editorial/demo content and mock records
    features/
      auth/
      blog/
      careers/
      inquiries/
      portfolio/
      quote/
      testimonials/
    pages/                       # Route-level page compositions
    services/
      apiClient.js               # Stable service boundary; local adapter in Phase 1
      endpoints.js               # Endpoint names/contracts for Phase 2 handoff
      adapters/
        localAdapter.js          # Mock/local persistence; no server calls in Phase 1
    styles/
      tokens.css
      global.css
      motion.css
    utils/
  backend/                       # Existing legacy prototype; Phase 2 work only
  docs/                          # Approved architecture and handoff documentation
  README.md
```

### Phase 1 rules

1. Keep all UI state, local persistence, mock API adapters, and any future AI/LLM helpers inside `frontend/`.
2. Do not call the Node server or MongoDB from Phase 1 pages. Components use `apiClient.js`; its Phase 1 implementation talks only to the local adapter.
3. Keep service contracts stable so Phase 2 can replace the adapter without rewriting page components.
4. Mock/local data is demo data, not secure authentication or production persistence. Never store real passwords, access tokens, or secrets in frontend storage.
5. Use restrained enterprise styling: readable editorial typography, clear hierarchy, strong contrast, purposeful spacing, and reduced-motion support. No generic gradient/glass/neon treatment.
6. Use only verified local media. If an approved image or video is not available, mark the slot clearly and do not invent an asset URL.
7. Add a concise purpose/dependencies/state-auth header to each new or refactored source file. Inline comments explain non-obvious decisions only.
8. Work on one page or one cohesive module at a time. After its review and verification checklist, stop for the user's approval and GitHub push before starting the next item.

### Local setup

Frontend dependencies are declared in `frontend/package.json`. From the repository root:

```cmd
npm.cmd run install:frontend
npm.cmd run dev
```

Then open `http://localhost:5173`.

The Home page works from local data without the backend. Other unrefactored prototype routes may show missing-data/error states until their approved Phase 1 steps replace API calls with local adapters. Do not start or modify `backend/` as part of Phase 1.

Frontend environment variables:

- Phase 1 should need no private environment variables.
- `VITE_DATA_MODE=local` may select the local adapter.
- `VITE_API_URL` is reserved for the Phase 2 adapter and must never contain a secret.
- Browser-exposed `VITE_*` values are public. Never put database credentials, signing keys, or private AI keys there.
- No active AI/LLM helper was found during the audit. Any later AI demo must be a local deterministic adapter with no embedded provider key.

## 30-page refactor and verification matrix

All rows are **pending production refactor and page review**. Prototype routes are listed only to aid migration; they are not completion claims.

| # | Required page | Prototype route | Planned frontend domain |
|---:|---|---|---|
| 1 | Home Page | `/` | `pages/home/` |
| 2 | About Us | `/about` | `pages/company/` |
| 3 | Our Services | `/services` | `pages/services/` |
| 4 | Industries We Serve | `/industries` | `pages/industries/` |
| 5 | Contact Us | `/contact` | `features/inquiries/` |
| 6 | Web Development Services | `/web-development` | `pages/services/web-development/` |
| 7 | Software Development Services | `/software-development` | `pages/services/software-development/` |
| 8 | Mobile App Development | `/mobile-app-development` | `pages/services/mobile-app-development/` |
| 9 | Android App Development | `/android-app-development` | `pages/services/android-app-development/` |
| 10 | iOS App Development | `/ios-app-development` | `pages/services/ios-app-development/` |
| 11 | Cloud Computing Services | `/cloud-computing` | `pages/services/cloud-computing/` |
| 12 | Artificial Intelligence & Machine Learning | `/ai-machine-learning` | `pages/services/ai-machine-learning/` |
| 13 | UI/UX Design Services | `/ui-ux-design` | `pages/services/ui-ux-design/` |
| 14 | E-commerce Development | `/e-commerce-development` | `pages/services/e-commerce-development/` |
| 15 | Custom CRM & ERP Development | `/crm-erp-development` | `pages/services/crm-erp-development/` |
| 16 | Our Portfolio | `/portfolio` | `features/portfolio/` |
| 17 | Case Studies | `/case-studies` | `features/portfolio/` |
| 18 | Our Projects | `/projects` | `features/portfolio/` |
| 19 | Our Team | `/team` | `pages/company/` |
| 20 | Careers / Job Opportunities | `/careers` | `features/careers/` |
| 21 | Blog Listing | `/blog` | `features/blog/` |
| 22 | Blog Details | `/blog/:slug` | `features/blog/` |
| 23 | Testimonials | `/testimonials` | `features/testimonials/` |
| 24 | Frequently Asked Questions | `/faq` | `pages/faq/` |
| 25 | Request a Quote | `/quote` | `features/quote/` |
| 26 | User Registration | `/register` | `features/auth/` |
| 27 | User Login | `/login` | `features/auth/` |
| 28 | User Dashboard | `/dashboard` | `features/dashboard/` |
| 29 | Admin Dashboard | `/admin` | `features/admin/` |
| 30 | Manage Contact Inquiries | `/admin/inquiries` | `features/admin/inquiries/` |

### Per-page verification checklist

- Correct route, navigation, page title, primary call to action, and not-found behavior.
- Page-specific content is useful and distinct; no accidental service-template duplication.
- Keyboard navigation, semantic headings/labels, focus visibility, contrast, and reduced-motion behavior.
- Mobile, tablet, and desktop layout; no horizontal overflow or avoidable layout shift.
- Loading, empty, success, and error states for local adapter interactions.
- Local adapter behavior verified without a running backend.
- No secrets, unverified media URLs, console errors, or dead internal links.
- Build succeeds. Record manual checks and remaining verified-asset needs before asking for approval.

## Migration sequence and approval gate

Step 0 (audit, README, and route/folder plan) is complete. The physical `frontend/`, `backend/`, and `docs/` separation is now in place. Page 1 has explicit approval and is implemented as a review draft in `frontend/`; it is not marked accepted or production-ready. Rows 2–30 remain pending.

The current Home review draft uses a responsive, animated conceptual system map in the hero and a technology-stack panel with selectable Experience, Application, and Data layers. The stack panel layers content over a muted, local video background and uses transparent SVG vendor icons. The video and icons are identified as external stock/vendor artwork, not Sernite-owned media or live systems. Body copy and labels have been sized for readability, and the Home layout includes service, approach, outcome, process, industry, work, editorial, and contact sections. Motion respects reduced-motion preferences. Client case studies, testimonials, published posts, performance metrics, contact details, and social handles are not invented; missing approved content remains clearly identified.

### Home visual asset sources

- The coding-footage background is **“Futuristic Abstract Digital Connection Background”** by Pexels, downloaded locally to `frontend/public/media/technology/technology-loop.mp4` with a local poster image. The Pexels video page marks this clip free for use; the Pexels license permits free website use without attribution. It is decorative stock footage, not a Sernite system recording. [Video page](https://www.pexels.com/video/futuristic-abstract-digital-connection-background-29717537/) · [Pexels license](https://www.pexels.com/license/).
- Transparent framework/runtime/database/web technology marks are from [Simple Icons v14](https://simpleicons.org/), locally stored as SVG under `frontend/public/media/technology/`. Simple Icons v14 is provided under [CC0 1.0](https://cdn.jsdelivr.net/npm/simple-icons@v14/LICENSE.md). The SVG files retain their source/license comments.

The Home review draft has been manually checked at desktop and 360px before the latest stock-media integration. It previously showed all 10 service links and 3 selectable technology layers; the tabs updated their content, reduced-motion hid moving markers, no horizontal overflow was found at those widths, and the Home page made no `/api/` requests. Re-run these checks with the video/logo update before accepting the page. It remains a review draft until the user accepts it; project, testimonial, and article content still needs approved source material.

After each explicit page/module approval, explain its user/business purpose and design decisions, change only that item and necessary shared dependencies, run its focused checks, provide exact changed files and a Git checklist, then stop. Do not start the next item until the user has reviewed, verified, and pushed the current change.

### GitHub review/push checklist

This workspace is on branch `main` with an `origin` remote. Review the exact file moves and content before staging; this project step has not been committed or pushed.

```cmd
git status
git remote -v
git diff --stat
git check-ignore backend/.env
git add -A -- README.md package.json docs frontend backend client server
git diff --cached --stat
git commit -m "feat(home): add local-first Sernite homepage"
git push origin main
```

The `git add` command stages the directory renames as well as Page 1; inspect the staged diff and ensure the private env file is ignored before committing. For later page steps, stage only the files reviewed for that step. The user performs/reviews the GitHub push, then explicitly approves the next page.

## Phase 2 — Backend + MongoDB handoff

Phase 2 starts only after the frontend pages and local adapters are approved. The existing prototype is under `backend/` and must remain untouched during Phase 1.

1. Freeze the frontend service contracts in `frontend/src/services/endpoints.js` and adapter tests.
2. Replace the local adapter implementation behind `apiClient.js` with HTTP transport; keep page/component contracts unchanged.
3. Configure the public API base URL as a non-secret environment value. Put MongoDB URI, JWT signing key, and other private credentials only in backend environment configuration.
4. Implement and validate MongoDB models, authorization, input validation, status codes, file-upload restrictions, and role-based admin routes.
5. Connect backend integration tests to the API adapter, then run end-to-end flows for contact, quote, auth, user dashboard, admin inquiries, content management, and careers.
6. Verify CORS, token expiry, upload storage, error states, backups, and deployment settings before production release.
7. Never expose database credentials or private keys in browser code, `VITE_*` variables, screenshots, logs, or Git history.

Phase 2 does not begin automatically when Phase 1 pages are done; it requires a separate explicit approval.
