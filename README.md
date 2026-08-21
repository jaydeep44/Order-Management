# Order Management (Food Delivery Assignment)

Full-stack order management app: React + Vite frontend, Express REST API with SSE status updates.

## Live demo

- **App (Render):** https://savor-order-management.onrender.com
- **Repository:** https://github.com/jaydeep44/Order-Management

## Live deploy (recommended)

Use **one Render Web Service** so the SPA and API (including SSE) share the same origin. Config is in `render.yaml`.

1. Push this repo to GitHub (public).
2. Open [Render](https://dashboard.render.com/) → **New** → **Blueprint** → select the repo.
3. Deploy. Render builds both workspaces and starts the API, which also serves `frontend/dist`.

After deploy, open the Render URL — no extra `VITE_API_BASE_URL` is required (API calls use relative `/api`).

Optional env on Render:

| Variable                 | Purpose                                                   |
| ------------------------ | --------------------------------------------------------- |
| `CORS_ORIGIN`            | Only needed if the UI is hosted elsewhere                 |
| `HUSKY`                  | Set to `0` on Render (skip git hooks during install)      |
| `NPM_CONFIG_PRODUCTION`  | Set to `false` so build tools (vite/typescript) install   |
| `PORT`                   | Provided automatically by Render                          |

### Alternative: Vercel / Netlify (frontend) + Render (API)

Because order status uses **SSE** (long-lived HTTP), the API should run on a Node host (Render / Railway / Fly), not Vercel/Netlify serverless.

1. Deploy API on Render as a Web Service (`backend` build + start, or the Blueprint above without relying on static hosting).
2. Deploy UI on [Vercel](https://vercel.com) (uses root `vercel.json`) or [Netlify](https://netlify.com) (uses `netlify.toml`).
3. Set frontend env:
   - `VITE_API_BASE_URL=https://<your-api>.onrender.com`
4. Set backend env:
   - `CORS_ORIGIN=https://<your-ui>.vercel.app` (or Netlify URL)

## Folder structure

```
frontend/                # React + Vite UI
  src/
    api/                # HTTP abstraction + domain API client
    components/         # UI components (skeletons, toasts, error boundary, etc.)
    config/             # Environment configuration
    hooks/              # Custom hooks (menu, order stream, theme)
    pages/              # Menu, Checkout, Order Status
    state/              # Cart + toast providers
    __tests__/          # Vitest + RTL tests
backend/                 # Node + Express REST API + SSE
  src/
    routes/             # Menu + orders endpoints
    store/              # In-memory persistence
    realtime/           # SSE streaming
    scheduler/          # Simulated status progression
    validation/         # Zod schemas
    __tests__/          # Jest + Supertest tests
.github/workflows/      # CI pipeline
render.yaml             # Render Blueprint (full app)
vercel.json             # Vercel frontend deploy
netlify.toml            # Netlify frontend deploy
```

## Bonus features included

- Loading skeletons
- Toast notifications
- Dark mode toggle
- Responsive mobile layout
- Error boundary
- Environment configuration (`.env` / `.env.example`)
- API abstraction layer (`api/http.ts` + `api/client.ts`)
- Optimistic UI updates (cart + checkout feedback)
- Custom hooks (`useMenu`, `useOrder`, `useTheme`, `useToast`)
- ESLint + Prettier + Husky (pre-commit via lint-staged)
- GitHub Actions CI (lint, format check, tests, builds on push/PR)

## Run locally

1. Install from repo root:
   - `npm install`
2. Backend:
   - `cd backend && npm run dev`
   - `http://localhost:4000`
3. Frontend:
   - `cd frontend && npm run dev`
   - `http://localhost:5173`

Copy `.env.example` files if needed. Frontend proxies `/api` to the backend in development.

## Scripts

```bash
npm test                 # backend + frontend tests
npm run lint             # ESLint
npm run format           # Prettier write
npm run format:check     # Prettier check
npm run build            # frontend + backend production builds
npm start                # serve API (+ SPA if frontend/dist exists)
```

## REST API

- `GET /api/menu`
- `POST /api/orders`
- `GET /api/orders/:id`
- `GET /api/orders/:id/status/stream` (SSE)
- `POST /api/orders/:id/status`

## Publish to GitHub

```bash
git init -b main   # if needed
git add .
git commit -m "Initial commit: order management app"
gh repo create savor-order-management --public --source=. --remote=origin --push
```

Or create an empty public repo on github.com and:

```bash
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```
