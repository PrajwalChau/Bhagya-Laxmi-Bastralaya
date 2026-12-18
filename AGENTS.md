# AI Coding Agent Instructions — SaaS Shop Template

## 1. Project Stack & Package Manager
- **Stack**: npm workspaces, React 19 + TypeScript (Frontend), Node.js 20+ + Express 5 (Backend), Tailwind CSS, Lucide Icons.
- **Data Layer**: Hybrid file-based JSON store (`backend/shopConfig.json`) with Supabase PostgreSQL migration schema.
- **Package Manager**: `npm`. Execute commands from root with `-w frontend` or `-w backend` flags.

## 2. Essential Commands
- `npm run dev`: Runs frontend (port 3000) and backend (port 5051) concurrently.
- `npm run dev:frontend`: Starts Vite development server.
- `npm run dev:backend`: Starts Node development server with `--watch`.
- `npm run build -w frontend`: Typecheck and produce production bundle in `frontend/dist`.
- `npm run lint -w frontend`: Runs ESLint validation.

## 3. Directory Conventions & Module Boundaries
- `frontend/src/sections/`: Public storefront page sections.
- `frontend/src/pages/`: Route endpoints (`AdminLogin.tsx`, `AdminDashboard.tsx`, `pages/admin/*`).
- `frontend/src/hooks/`: Data and DOM utilities (`useShopConfig.ts`, `useGlitchText.ts`).
- `frontend/src/lib/`: Client utilities (`adminAuth.ts`, `utils.ts`).
- `backend/src/`: Modular backend code (`config/`, `middleware/`, `modules/`, `services/`, `app.js`, `server.js`).
- `supabase/`: Database migrations (`migrations/`), seeds (`seed.sql`), and config (`config.toml`).
- `docs/`: System documentation (`PROJECT_MAP.md`, `ARCHITECTURE.md`, `DEPLOYMENT.md`).

## 4. Coding & Import Rules
- Use feature-scoped imports; avoid large barrel files or circular dependencies.
- Keep components focused on a single responsibility.
- Use TypeScript for frontend code. Maintain strict type safety without `any`.
- Never leave unused imports, parameters, or local variables (strict TS flags enabled).

## 5. Security & Authentication Requirements
- Never expose Supabase service role keys, admin passwords, or JWT secrets in client code.
- Frontend must only use `import.meta.env.VITE_*` public variables.
- Keep admin endpoints protected by `requireAuth` middleware.
- Sanitize and validate all client inputs in backend routes before merging into state.

## 6. Responsive Design Standards
- Test and support all viewports: 320px, 375px, 768px, 1024px, 1280px, 1440px+.
- Never use inline `style={{ display: ... }}` on elements containing Tailwind responsive visibility classes (`hidden`, `md:flex`).
- Ensure all interactive touch targets measure at least 44x44px.
- Prevent horizontal scrolling by avoiding `100vw` and using `minmax(min(100%, ...))` in CSS Grid.

## 7. Migrations & Environment Variables
- Keep `.env.example` files updated whenever adding new environment variables. Never commit `.env` with real credentials.
- Schema changes must be added as timestamped SQL files under `supabase/migrations/`.

## 8. Agent Context & Token Conservation
- Read only the feature files required for your specific task; do not scan the whole repo.
- Search with `grep_search` before opening files.
- Update `docs/` or `AGENTS.md` only when architecture, stack, or core workflows change.
