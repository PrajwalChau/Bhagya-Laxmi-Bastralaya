# Refactor Plan — Production-Ready SaaS Modernization

## Priority 1: Fix Build Blockers & TypeScript Errors
- **Goal**: Enable clean compilation for `npm run build` and `npm run lint`.
- **Target Files**:
  - `frontend/src/pages/admin/Products.tsx` (remove unused `loading`)
  - `frontend/src/pages/admin/Testimonials.tsx` (remove unused `loading`)
  - `frontend/src/pages/admin/Theme.tsx` (remove unused `RotateCcw`)
  - `frontend/src/pages/AdminDashboard.tsx` (remove unused `Check`)
  - `frontend/src/sections/About.tsx` (type safety for Lucide icons without `any`)
  - Remove dead files: `frontend/src/pages/Home.tsx` and `frontend/src/App.css`.
- **Risk**: Low.
- **Verification**: `npm run build -w frontend` succeeds with 0 errors.

---

## Priority 2: Fix Responsive Design & Touch Target Flaws
- **Goal**: Flawless visual display from 320px mobile to 1440px+ ultrawide with zero horizontal scroll.
- **Key Issues to Fix**:
  - `frontend/src/sections/Navigation.tsx`: Remove conflicting inline `display: flex` on `hidden md:flex` elements so desktop links properly collapse into mobile hamburger on viewports <768px.
  - `frontend/src/sections/Hero.tsx`: Adjust title clamp to prevent text clipping on 320px screens (`clamp(2rem, 7vw, 5.5rem)`), add `break-words`.
  - `frontend/src/sections/Menu.tsx`: Prevent 320px container overflow on product grid (`minmax(min(100%, 260px), 1fr))`). Add smooth touch scrolling on category tabs.
  - `frontend/src/sections/InfiniteCarousel.tsx`: Replace `100vw` with `100%` and apply container overflow prevention.
  - `frontend/src/pages/AdminDashboard.tsx`: Clean up sidebar responsive classes, ensure mobile hamburger and drawer work seamlessly.
  - `frontend/index.html` & `frontend/src/index.css`: Ensure viewport meta tag, touch-action, safe-area padding, and touch target sizes (minimum 44x44px).
- **Risk**: Low. Layout appearance remains true to existing aesthetic while eliminating clipping and overflow.
- **Verification**: Headless browser test at 320px, 375px, 768px, 1024px, 1440px.

---

## Priority 3: Architecture Restructuring & Supabase Migration Foundation
- **Goal**: Clean modular backend and ready-to-deploy Supabase integration.
- **Target Changes**:
  - Modularize backend into `backend/src/`:
    - `config/`: Environment configuration, defaults, validated secrets.
    - `middleware/`: Auth verification, error handler, rate limiter, CORS origin guard.
    - `modules/`: Modular routing for health, config, products, and testimonials.
    - `services/`: Configuration storage adapter (supporting file-based storage + Supabase database).
    - `app.js` & `server.js`: Clean entry points with graceful shutdown.
  - Provide `supabase/`:
    - `migrations/20240101000000_init_saas_schema.sql` (PostgreSQL tables for `shops`, `shop_configs`, `categories`, `products`, `testimonials` with RLS policies, indexes, and triggers).
    - `seed.sql`: Realistic initial seed data for Kanti Bastralaya / modern SaaS template.
    - `config.toml`: Local Supabase development configuration.
- **Risk**: Medium. Need to preserve full backwards compatibility for all existing API endpoints.
- **Verification**: Test all API endpoints (`/api/health`, `/api/config`, `/api/admin/login`, `/api/admin/config`, `/api/admin/products`) via HTTP tests.

---

## Priority 4: Performance, Resilience & Frontend Hydration
- **Goal**: Instant public page rendering without blank screens if backend is booting or temporarily offline.
- **Target Changes**:
  - Update `useShopConfig.ts` to initialize state with `siteConfig` baseline immediately. This eliminates layout shifts and white flashes.
  - Support `import.meta.env.VITE_API_URL` with auto-fallback to empty (relative) or localhost in development.
  - Add Vite proxy for `/api` in `vite.config.ts` to avoid CORS issues in local development.
  - Optimize dynamic imports / code-splitting for admin dashboard (`React.lazy`) so the public landing page bundle is lightweight and doesn't bundle the entire admin suite.
- **Risk**: Low.
- **Verification**: Verify bundle size reduction and test public site when backend is stopped.

---

## Priority 5: Token Optimization & Documentation Standards
- **Goal**: Minimize AI agent context consumption for future developer sessions.
- **Deliverables**:
  - `AGENTS.md`: Compact 80-line source of truth for AI agents (commands, conventions, safety rules).
  - `docs/ARCHITECTURE.md`: Clear system boundary definitions.
  - `docs/DEPLOYMENT.md`: Environment setup, build instructions, and production deployment guides.
  - `.env.example` in root, backend, and frontend.
- **Risk**: None.
- **Verification**: Check line count, clarity, and ensure no duplicated documentation.
