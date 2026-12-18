# Bhagya Laxmi Bastralaya implementation notes

## Reuse and adaptation

- **Kanti Bastralaya**: copied the React 19 + TypeScript + Vite homepage/sections, CSS/Tailwind, UI primitives, public assets, admin/CMS, Express service structure, and original Supabase base migrations into this project. The dark editorial typography, navigation, hero, about, location/contact sections, and CMS remain the visual foundation. Client-facing branding, page metadata, store defaults, and entry CTAs now use Bhagya Laxmi Bastralaya.
- **Puff Diaries**: reviewed its catalog listing/search/category filtering/sorting, product details, cart state, and Supabase-backed product model. Adapted those behaviors into typed React components and a local persistent bag. Vape-specific data, fields, UI, account/order/payment flows, and images were intentionally not copied because they do not represent clothing inventory.
- Neither original source project is changed. Local `.env`, dependency folders, generated `dist`, Git metadata, and Kanti's linked Vercel project metadata were not copied.

## Routes and catalog behavior

- `/` — Kanti-based Bhagya Laxmi landing page.
- `/products` — clothing catalog with search, dynamic category filters, sort order, responsive product cards, loading/error/empty states.
- `/products/:productId` — product image, category, price, description, attributes, optional variants, and add-to-bag.
- `/cart` — locally persisted bag with quantity and removal controls. Checkout/order submission is intentionally disabled; the source order workflow depended on account/payment details not supplied for this client.
- The home Hero and desktop/mobile navigation Shop Now actions open `/products`.

## Database and API

1. Create a Supabase project and run migrations in timestamp order under `supabase/migrations/`.
2. Run `supabase/seed.sql` for the store and baseline configuration. It intentionally seeds no product, address, phone, testimonial, or made-up inventory records.
3. Add product categories to `menu_categories` and products to `products` with the Bhagya Laxmi store ID. Existing base columns cover name, description, price, image URL, category/store relationships, display order, and timestamps. The additional migration adds `variants` (text array stored as JSONB), `attributes` (JSONB), and `is_active`.
4. Public API endpoints are `GET /api/products` and `GET /api/products/:id`. The backend filters to the `STORE_SLUG` store and active products. It returns an explanatory `503` until Supabase credentials are configured. The Kanti config/admin endpoints remain in the copied backend.
5. The Supabase service-role key is read only by Express from backend environment variables; never prefix it with `VITE_` or put it in frontend environment files.

The catalog API currently supports listing/read only. Product editing remains the existing template CMS's JSON-backed menu editor; a Supabase admin catalog editor is outside this foundation and should be added only when requested.

## Environment variables

Backend (`backend/.env`, based on `backend/.env.example`):

- `PORT` — local Express port (default 5051, to avoid the original template's common 5050 port).
- `CLIENT_URL` — allowed frontend origin for CORS.
- `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `JWT_SECRET` — retained Kanti admin/CMS authentication. Use unique strong values; do not deploy sample values.
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` — server-only Supabase API access.
- `SUPABASE_STORAGE_BUCKET` — optional upload bucket name.
- `STORE_SLUG` — defaults to `bhagya-laxmi-bastralaya`.
- `NODE_ENV` — set to `production` on the deployed backend.

Frontend (`frontend/.env`, based on `frontend/.env.example`):

- `VITE_API_URL` — backend origin, e.g. local `http://localhost:5051` or the deployed API origin. Leave the production API same-origin only if you configure a corresponding proxy.

## Local run/build

From the project directory, install with `npm install`. Run the API and frontend in separate terminals:

- `npm run dev:backend` — Express API at port 5051.
- `npm run dev:frontend` — Vite frontend at port 3000.
- `npm run build -w frontend` — type-check and create production build.
- `npm run lint -w frontend` — ESLint.

## Vercel

Deploy the frontend and backend as **two Vercel projects** from the same Git repository:

1. Frontend project root: `frontend/`; build command `npm run build`; output directory `dist`; add `VITE_API_URL` pointing to backend project's HTTPS origin. `frontend/vercel.json` sends deep links to the SPA entry point.
2. Backend project root: `backend/`; `backend/vercel.json` routes all requests through the exported Express app in `index.js`. Add backend environment variables above, including the service-role key, and set `CLIENT_URL` to the frontend's production origin. Deploy the required Supabase migrations separately before enabling catalog reads.

No deployment or publication was performed.

## Known limitations / client inputs needed

- Supabase credentials and project are not available in this workspace; catalog database connectivity is prepared, not claimed as connected.
- No verified Bhagya Laxmi product names, images, prices, categories, clothing size/color variants, contact channels, address, business hours, or client logo were supplied. The storefront uses empty catalog state instead of fabricated products; contact and location fields are blank. Add approved client assets and inventory before launch.
- The existing Kanti asset set includes generic `food-*` images. Those references are removed from the storefront config and those images are not used in the catalog; the source files remain copied as part of preserving the template's assets.
- Cart contents persist in the visitor's browser only. Checkout, order submission, payment, stock management, customer accounts, and a Supabase-backed catalog admin editor are not enabled.
- Frontend/backend build and local route smoke tests must be reported after dependency installation; the API cannot provide product records until configured and seeded with approved inventory.
