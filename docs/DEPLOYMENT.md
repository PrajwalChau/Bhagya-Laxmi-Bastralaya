# Deployment & Operational Guide

## 1. Quick Start (Local Development)

```bash
# Install all dependencies across workspaces
npm install

# Run both frontend (port 3000) and backend (port 5051) concurrently
npm run dev

# Or run separately:
npm run dev:frontend
npm run dev:backend
```

---

## 2. Environment Variables

### Root / Backend (`backend/.env`)
```bash
PORT=5051
CLIENT_URL=http://localhost:3000
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password-here
JWT_SECRET=generate-a-random-32-char-secret-string

# Optional: Supabase Database Integration
# SUPABASE_URL=https://your-project.supabase.co
# SUPABASE_SERVICE_ROLE_KEY=ey...
```

### Frontend (`frontend/.env`)
```bash
# Leave empty for same-domain or Vite proxy deployment.
# In production with separate API domain, specify full URL:
VITE_API_URL=http://localhost:5051
```

---

## 3. Production Build & Verification

```bash
# Test TypeScript typechecking and production build
npm run build -w frontend

# Run linting
npm run lint -w frontend

# Start backend in production
npm start -w backend
```

---

## 4. Production Cloud Deployment Options

### Option A: Vercel (Frontend) + Render / Railway (Backend)
1. Deploy `frontend/` to **Vercel**:
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment variable: `VITE_API_URL=https://your-backend.railway.app`
2. Deploy `backend/` to **Render** or **Railway**:
   - Root directory: `backend`
   - Start command: `node src/server.js`
   - Environment variables: `PORT=5051`, `CLIENT_URL=https://your-shop.vercel.app`, `ADMIN_PASSWORD=...`, `JWT_SECRET=...`

### Option B: Unified Single Container / VPS (Docker / Dokku / Coolify)
Serve the compiled `frontend/dist` static files directly through the Express backend or an Nginx reverse proxy.

---

## 5. Supabase Setup (Optional Cloud Database)
1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Navigate to SQL Editor and run the SQL migration file located at:
   `supabase/migrations/20240101000000_init_saas_schema.sql`
3. Optionally run `supabase/seed.sql` to populate default categories and products.
4. Copy `Project URL` and `service_role` key from Project Settings -> API into `backend/.env`.
