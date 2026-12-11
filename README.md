# Glam Luv

A full-stack cosmetics store: browse 900+ products by category, search, view shades, and manage a cart and account.

**Live:** https://ecom-frontend-swart.vercel.app

> Status: live, and being actively upgraded. See [Roadmap](#roadmap).

## Features (live)

- Product catalogue with category filters and server-side pagination (MongoDB aggregation pipeline)
- Search with dropdown results
- Product page with shade picker
- Cart: add, change quantity, remove, clear; item count in the navbar
- Account: profile, address, delete account
- Email signup and login; JWT in an HTTP-only cookie; cart and account protected on client and server
- Mobile-first UI with loading skeletons and route-level code splitting
- Prices shown in rupees
- API rate limiting and centralized error handling

## Tech stack

| Part | Stack |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, Redux Toolkit + RTK Query, React Router |
| Backend | Node.js 22, Express, TypeScript (ES modules), Mongoose |
| Database | MongoDB Atlas |
| Hosting | Vercel (frontend and backend as two projects) |

## How it fits together

```
Browser → Frontend (Vercel) → /api/* is forwarded by vercel.json → Backend (Express on Vercel) → MongoDB Atlas
```

The browser only talks to the frontend's address. Vercel forwards `/api/*` to the backend, so the login cookie is first-party.

## Repository layout

```
frontend/   React app
backend/    Express API
```

## Run locally

Requires Node.js 22 and pnpm.

```bash
# Backend: needs a .env file with the variables the code reads (MONGODB_URI, JWT_SECRET, ...)
cd backend
pnpm install
pnpm dev          # http://localhost:3000

# Frontend
cd frontend
pnpm install
pnpm dev          # http://localhost:5173
```

The frontend's dev server forwards `/api` to the URL set in `frontend/vite.config.ts`.

## Roadmap

- [ ] Replace the JWT login with Better Auth: Google sign-in, email verification, password reset, database sessions
- [ ] Automated tests (Vitest, Supertest)
- [ ] AI Beauty Advisor: ask a question, optionally with a selfie, and get product suggestions from the real catalogue

## History

- **Dec 2024 – Jun 2025:** first version (React, Express, MongoDB, OTP signup, Gemini chatbot).
- **Dec 2026 – now:** revived. Backend moved to Vercel, bugs fixed after a code review, UI redesigned mobile-first, backend migrated to ES modules. The old chatbot is switched off until the AI Beauty Advisor replaces it.
