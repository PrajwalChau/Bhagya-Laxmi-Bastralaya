# Bhagya Laxmi Bastralaya

Bhagya Laxmi Bastralaya is a client-branded storefront based on the Kanti Bastralaya React/TypeScript template, with product browsing, product details, filters, and a persistent local bag adapted from Puff Diaries' catalog behavior. The original source folders are not modified.

## Workspace structure

- `frontend/` — React 19, TypeScript, Vite, Tailwind and React Router storefront.
- `backend/` — Express REST API and the retained Kanti configuration/admin APIs.
- `supabase/` — schema migrations and a minimal client store seed.
- `docs/IMPLEMENTATION.md` — setup, environment, database, deployment, and current limitations.

## Local development

1. Install dependencies from this directory with `npm install`.
2. Copy `backend/.env.example` to `backend/.env` and set `ADMIN_PASSWORD`, a strong `JWT_SECRET`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` when you have project credentials.
3. Set `VITE_API_URL=http://localhost:5051` in `frontend/.env` (the development default already points to this URL).
4. In one terminal run `npm run dev:backend`; in another run `npm run dev:frontend`.
5. Open the Vite URL (normally `http://localhost:3000`).

The homepage and catalog shell can be inspected without Supabase. Until Supabase is configured and real products are added, the catalog reports a clear setup state; no sample or Puff Diaries vape inventory is used as clothing data.

## Build and checks

- Frontend production build: `npm run build -w frontend`
- Frontend lint: `npm run lint -w frontend`

Environment variables and Vercel deployment details are in [docs/IMPLEMENTATION.md](docs/IMPLEMENTATION.md).

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
