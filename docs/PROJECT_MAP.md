# Project Map — SaaS Shop Template (Kanti Bastralaya)

## Architecture Overview
Multi-workspace SaaS architecture with a Vite/React frontend, Express/Node.js backend, and config-driven storage designed for high-conversion retail landing pages and self-service admin customization.

- **Frontend**: React 19, TypeScript, Vite 7, Tailwind CSS 3.4.19, Lucide Icons, Swiper, React Router 7.
- **Backend**: Express 5, Node.js 20+, JWT authentication, CORS, file & database adapter.
- **Database/Storage**: Hybrid local JSON file storage (`shopConfig.json`) + Supabase PostgreSQL schema and migration support.
- **Target Workspaces**: `frontend` (port 3000) and `backend` (port 5051).

---

## Important Entry Points

| Path | Purpose |
|------|---------|
| `package.json` | Root npm workspace configuration (`workspaces: ["frontend", "backend"]`) |
| `frontend/src/main.tsx` | React app mount point |
| `frontend/src/App.tsx` | Top-level routing (`/`, `/admin/login`, `/admin/*`) and SEO meta synchronization |
| `frontend/src/siteConfig.ts` | Static baseline configuration & fallback template |
| `frontend/src/hooks/useShopConfig.ts` | Central client data hook with reactive listener and API synchronization |
| `frontend/src/lib/adminAuth.ts` | Admin JWT token management and authenticated HTTP fetch utility |
| `backend/src/server.js` | Express server entry point (port 5051), API routes, and config persistence |
| `backend/shopConfig.json` | Active production JSON configuration store |

---

## Feature Locations

### 1. Public Customer Experience (`frontend/src/sections/`)
- `Navigation.tsx`: Fixed blur header, shop branding, dynamic nav links, desktop/mobile drawer, and admin quick login.
- `Hero.tsx`: Glitch title effect, tagline, WhatsApp CTA, and phone trigger.
- `Menu.tsx`: Category tabs and responsive product card grid with WhatsApp order hooks.
- `InfiniteCarousel.tsx`: Dual-row looping image showcase.
- `DailySpecial.tsx`: Featured drop highlight card with price badge.
- `About.tsx`: Brand narrative and multi-column icon highlights.
- `Location.tsx`: Physical address, operational hours, and responsive Google Map iframe.
- `Testimonials.tsx`: Customer reviews slider powered by Swiper.
- `Contact.tsx`: Direct communication channels (phone, WhatsApp, email) and copyright footer.
- `FloatingCTA.tsx`: Persistent mobile WhatsApp floating action trigger.

### 2. Admin Management Suite (`frontend/src/pages/`)
- `AdminLogin.tsx`: Glassmorphic authentication portal.
- `AdminDashboard.tsx`: Protected layout with responsive navigation sidebar and sub-routing.
- `admin/ShopInfo.tsx`: Identity, contact, and hours management.
- `admin/Theme.tsx`: Live palette updates (primary, secondary, dark, light, accent, CTA).
- `admin/Products.tsx`: Category creation, deletion, and item CRUD.
- `admin/FeaturedItem.tsx`: Featured drop editor.
- `admin/About.tsx`: Brand ethos copy and feature cards editor.
- `admin/Location.tsx`: Address and Google Maps URL editor.
- `admin/Testimonials.tsx`: Customer review CRUD operations.
- `admin/Contact.tsx`: Support channels and footer copyright.
- `admin/SEO.tsx`: Title tags, meta descriptions, open graph tags, and keywords.

### 3. Backend Services (`backend/src/`)
- `config/`: Validated environment variables and constants.
- `middleware/`: Authentication (`requireAuth`), CORS, rate limiting, and error handling.
- `modules/`: Feature-scoped routes and controllers (`config`, `products`, `testimonials`, `auth`).
- `services/`: Configuration storage engine (file-based store + Supabase PostgreSQL adapter).
