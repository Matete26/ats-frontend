# TalentFlow ATS — Full-Stack Recruitment Platform Frontend

A production-ready, enterprise-grade **Applicant Tracking System** built with **Next.js 14 App Router**, **Tailwind CSS**, **React Query**, **Zustand**, and **Framer Motion**. Consumes the live backend at `https://recruitmentandjobapplicationtrackingsyst.onrender.com`.

---

## 🚀 Quick Start (VS Code)

### Prerequisites
- **Node.js ≥ 18** — [nodejs.org](https://nodejs.org)
- **npm ≥ 9** (comes with Node.js)

### 1 — Clone / open the project
Open this folder in VS Code:
```
File → Open Folder → select ats-frontend
```

### 2 — Install dependencies
Open the VS Code terminal (`Ctrl+` `` ` ``) and run:
```bash
npm install
```

### 3 — Environment variables
A `.env.local` is already included. No changes needed to run locally.
```env
NEXT_PUBLIC_API_URL=https://recruitmentandjobapplicationtrackingsyst.onrender.com
```

### 4 — Start the dev server
```bash
npm run dev
```
Open **http://localhost:3000** in your browser.

---

## 🎭 Demo Login Credentials

On the login page, click the quick demo buttons:

| Role      | Email                         | Password        |
|-----------|-------------------------------|-----------------|
| Admin     | admin@talentflow.com          | Admin123!       |
| Recruiter | recruiter@talentflow.com      | Recruiter123!   |
| Candidate | candidate@talentflow.com      | Candidate123!   |

> **Note:** If the backend is sleeping (free tier on Render), the first login may take 30–60 seconds. The UI will gracefully fall back to mock data for all charts and tables.

---

## 📁 Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── page.js                 # Landing page
│   ├── layout.js               # Root layout
│   ├── globals.css             # Global styles + CSS variables
│   ├── about/                  # Public: About page
│   ├── pricing/                # Public: Pricing page
│   ├── contact/                # Public: Contact page
│   ├── careers/                # Public: Careers / open roles
│   ├── auth/
│   │   ├── login/              # Sign in
│   │   ├── register/           # Create account (candidate | recruiter)
│   │   ├── forgot-password/    # Request reset link
│   │   └── reset-password/     # Set new password (token from email)
│   ├── candidate/
│   │   ├── dashboard/          # Overview, stats, activity
│   │   ├── jobs/               # Browse & apply for jobs (with filters)
│   │   ├── applications/       # Kanban + list view of own applications
│   │   ├── profile/            # Edit bio, skills, experience, resume
│   │   └── settings/           # Notifications, appearance, security
│   ├── recruiter/
│   │   ├── dashboard/          # Hiring metrics + trend charts
│   │   ├── jobs/               # Create / edit / publish job postings
│   │   ├── candidates/         # Pipeline table + candidate detail modal
│   │   ├── interviews/         # Schedule, view, join interviews
│   │   └── analytics/          # Deep analytics: funnel, sources, perf
│   └── admin/
│       ├── dashboard/          # Platform-wide overview + audit activity
│       ├── users/              # Manage users: suspend, delete, change role
│       ├── reports/            # Analytics reports + full audit log
│       └── settings/           # Branding, email, security, integrations
│
├── components/
│   ├── layout/
│   │   ├── Providers.js        # QueryClient + ThemeProvider + Toaster
│   │   ├── DashboardLayout.js  # Auth guard + sidebar + topnav shell
│   │   ├── Sidebar.js          # Role-aware collapsible sidebar
│   │   ├── TopNav.js           # Breadcrumbs, search, theme toggle, avatar
│   │   └── CommandPalette.js   # ⌘K global search / navigation
│   └── ui/
│       ├── Avatar.js           # Initials + image avatar with online dot
│       ├── Badge.js            # Status-aware coloured badge
│       ├── Button.js           # All variants + loading spinner
│       ├── Card.js             # Card / CardHeader / CardContent / etc.
│       ├── EmptyState.js       # Empty state with optional CTA
│       ├── Input.js            # Label + icon + error + right-element
│       ├── Modal.js            # Accessible modal with Escape key support
│       ├── Select.js           # Styled native select
│       ├── Skeleton.js         # SkeletonCard + SkeletonStats loaders
│       └── StatCard.js         # KPI card with trend indicator
│
├── services/
│   ├── authService.js          # login, register, forgot/reset, profile
│   ├── jobService.js           # CRUD jobs, save, apply, publish
│   ├── applicationService.js   # Get, update status, notes, schedule
│   ├── userService.js          # Admin: get/update/suspend/delete users
│   ├── analyticsService.js     # Stats, funnel, sources, performance
│   └── mockData.js             # Fallback data when backend is offline
│
├── hooks/
│   ├── useAuth.js              # useLogin, useRegister, useLogout, useProfile
│   ├── useJobs.js              # useJobs, useCreateJob, useSaveJob, useApplyForJob
│   ├── useApplications.js      # useApplications, useUpdateApplicationStatus
│   └── useAnalytics.js         # useDashboardStats, useHiringFunnel, etc.
│
├── store/
│   ├── authStore.js            # Zustand: user, token, role, setAuth, logout
│   └── uiStore.js              # Zustand: sidebar state, command palette, notifications
│
├── lib/
│   ├── axios.js                # Axios instance + request/response interceptors
│   └── utils.js                # cn(), formatDate, formatSalary, STATUS_COLORS, etc.
│
├── validations/
│   ├── authSchemas.js          # Zod schemas for auth forms
│   └── jobSchemas.js           # Zod schemas for job creation + application
│
└── constants/
    └── index.js                # ROLES, ROUTES, STAGES, DEPARTMENTS, etc.
```

---

## 🔑 Key Features

### Authentication
- JWT login / register / forgot-password / reset-password
- Tokens stored in `localStorage` + `httpOnly`-like cookies via `js-cookie`
- Auto token refresh on 401 via Axios response interceptor
- Zustand auth store persisted across page reloads
- Role-based route protection in `DashboardLayout`

### Three Role Dashboards
| Role | Capabilities |
|------|-------------|
| **Candidate** | Browse/filter/apply to jobs, Kanban application tracker, profile builder, saved jobs |
| **Recruiter** | Post/edit/publish jobs, manage candidate pipeline, schedule interviews, analytics charts |
| **Admin** | Platform stats, user management (suspend/delete/role), audit log, platform settings |

### UI/UX Highlights
- **Dark / Light / System** theme (next-themes)
- **Command Palette** (`⌘K` / `Ctrl+K`) with keyboard navigation
- **Skeleton loaders** for all async data
- **Framer Motion** animations on cards, modals, page transitions
- **Recharts** area, bar, pie, funnel charts throughout
- **Fully responsive** — mobile drawer + collapsible desktop sidebar
- **Graceful fallback** — all pages show mock data when the API is unreachable

---

## 🛠 Available Scripts

```bash
npm run dev       # Start development server (http://localhost:3000)
npm run build     # Production build
npm run start     # Serve production build
npm run lint      # ESLint
```

---

## 🔧 Extending the Project

### Add a new page
1. Create `src/app/<role>/<page>/page.js`
2. Wrap it in `<DashboardLayout requiredRole="<role>">`
3. Add a nav entry in `src/components/layout/Sidebar.js` → `NAV` object
4. Add a command in `src/components/layout/CommandPalette.js` → `COMMANDS`

### Add a new API service
1. Add methods to the relevant file in `src/services/`
2. Create a React Query hook in `src/hooks/`
3. Add fallback mock data in `src/services/mockData.js`

### Add a new environment variable
Add to `.env.local`:
```env
NEXT_PUBLIC_MY_VAR=value
```
Access as `process.env.NEXT_PUBLIC_MY_VAR` (client-side) or `process.env.MY_VAR` (server-side only).

---

## 🌐 Backend API

Base URL: `https://recruitmentandjobapplicationtrackingsyst.onrender.com`

The Axios client in `src/lib/axios.js` automatically:
- Attaches the `Authorization: Bearer <token>` header on every request
- Refreshes the token on 401 errors
- Redirects to `/auth/login` on auth failure

**Free-tier note:** Render spins down idle services. The first request after inactivity may take ~30 s. The UI shows skeleton loaders and falls back to mock data in the meantime.

---

## 📦 Main Dependencies

| Package | Purpose |
|---------|---------|
| `next@14` | App Router, SSR, image optimisation |
| `react-query` | Server state, caching, background refetch |
| `zustand` | Client state (auth, UI) |
| `framer-motion` | Animations & transitions |
| `react-hook-form` + `zod` | Form handling + validation |
| `recharts` | Analytics charts |
| `axios` | HTTP client with interceptors |
| `next-themes` | Dark/light theme |
| `react-hot-toast` | Toast notifications |
| `tailwindcss-animate` | CSS animation utilities |
| `js-cookie` | Cookie management for tokens |
| `jwt-decode` | Decode JWT for expiry check |
| `date-fns` | Date formatting |

---

## 💡 Tips for VS Code

Install these extensions for the best experience:
- **ESLint** — `dbaeumer.vscode-eslint`
- **Tailwind CSS IntelliSense** — `bradlc.vscode-tailwindcss`
- **Prettier** — `esbenp.prettier-vscode`
- **Path Intellisense** — `christian-kohler.path-intellisense`

---

Built with ❤️ — TalentFlow ATS v1.0.0
