# System Architecture — SaaS Shop Template

## 1. High-Level Design
This application delivers a high-performance retail storefront paired with an administrative content management system (CMS).

```
┌────────────────────────────────────────────────────────┐
│                   Customer Browser                     │
│  - Instant render with static baseline                 │
│  - Responsive UI (320px -> 1440px+)                    │
│  - Direct WhatsApp order generation                    │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                   Vite + React SPA                     │
│  - Public Storefront (lazy loaded admin)               │
│  - React Router DOM 7                                  │
│  - Tailwind CSS + CSS Variables                        │
│  - Reactive useShopConfig Hook                         │
└───────────────────────────┬────────────────────────────┘
                            │ REST API (/api/*)
                            ▼
┌────────────────────────────────────────────────────────┐
│                 Node.js / Express 5                    │
│  - Security: Rate limiting, CORS, JWT Auth             │
│  - Modular feature routes                              │
│  - Input validation & atomic file writing              │
└───────────────────────────┬────────────────────────────┘
                            │
              ┌─────────────┴─────────────┐
              ▼                           ▼
┌───────────────────────────┐ ┌───────────────────────────┐
│ Local JSON Engine         │ │ Supabase PostgreSQL       │
│ (shopConfig.json)         │ │ (Optional Cloud Database) │
│ - Zero-config standalone  │ │ - Multi-tenant SaaS       │
│ - Instant file persistence│ │ - RLS security policies   │
└───────────────────────────┘ └───────────────────────────┘
```

---

## 2. Module Boundaries & Data Flow

### Frontend Layer
- **Instant Paint**: The storefront consumes `siteConfig.ts` as an immediate static baseline during initialization, eliminating loading spinners, layout shift, or dependence on an instant network response.
- **Dynamic Hydration**: Once mounted, `useShopConfig()` fetches `/api/config` to hydrate any modifications saved by the shop owner.
- **Admin Isolation**: Admin routes (`/admin/login`, `/admin/*`) are code-split using `React.lazy` to keep the public storefront bundle under 150kB gzipped.
- **Responsive Layout**: Adheres strictly to mobile-first constraints. Inline styling is restricted to dynamic CSS custom properties (colors, fonts), ensuring Tailwind responsive classes (`hidden`, `md:flex`, etc.) function correctly without style conflicts.

### Backend Layer
- **`backend/src/app.js`**: Pure Express application factory exporting configured middleware and routes without binding to a network port (optimizes unit testing).
- **`backend/src/server.js`**: Server bootstrap responsible for port listening and graceful shutdown handlers (`SIGTERM`, `SIGINT`).
- **`backend/src/services/configStore.js`**: Encapsulates configuration persistence. Writes to `shopConfig.json` atomically via temporary file renaming to prevent corruptions during concurrent writes or process interruptions. Supports plugging into Supabase.

### Supabase Cloud Strategy
- For multi-tenant SaaS deployments where hundreds of stores run on the platform, each shop's data is stored in Supabase PostgreSQL tables: `shops`, `shop_configs`, `menu_categories`, `products`, `testimonials`.
- Supabase Row Level Security (RLS) ensures shop owners can only read and mutate records belonging to their authenticated tenant ID.
- Static assets (store logos, product drop images) are stored in Supabase Storage buckets with public read policies.

---

## 3. Security Architecture
1. **Authentication**: Admin access requires username and password verification against hashed credentials or validated environment secrets, issuing a signed JWT with a configurable expiration (default: 8 hours).
2. **Rate Limiting**: Brute-force protection on `/api/admin/login` restricts repeated attempts to 10 requests per 15-minute window per IP.
3. **CORS Guard**: Dynamic origin validation strictly accepts requests from the configured frontend URL and localhost development ports.
4. **Credential Isolation**: Client code only accesses public Vite environment variables prefixed with `VITE_`. Supabase service role keys and server secrets are strictly contained in backend environment variables.
