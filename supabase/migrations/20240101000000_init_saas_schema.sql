-- ==============================================================================
-- SAAS MULTI-TENANT SCHEMA FOR SHOP TEMPLATES (KANTI BASTRALAYA / E-COMMERCE)
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. SHOPS (Tenants)
CREATE TABLE IF NOT EXISTS public.shops (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    owner_email TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SHOP CONFIGURATION (Theme, Contact, SEO, Section Metadata)
CREATE TABLE IF NOT EXISTS public.shop_configs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    tagline TEXT,
    description TEXT,
    location_tag TEXT,
    currency TEXT DEFAULT 'NPR',
    phone TEXT,
    whatsapp TEXT,
    whatsapp_message TEXT,
    email TEXT,
    address TEXT,
    hours TEXT,
    map_embed_url TEXT,
    colors JSONB NOT NULL DEFAULT '{"primary": "#1A1A1A", "secondary": "#84afe6", "accent": "#66bfe5", "dark": "#0D0D0D", "light": "#F5F5F7", "textDark": "#1C1C1E", "cta": "#ffffff"}'::jsonb,
    nav_links JSONB NOT NULL DEFAULT '[]'::jsonb,
    menu_title TEXT DEFAULT 'NEW ARRIVALS',
    menu_subtitle TEXT,
    featured_item JSONB,
    about_title TEXT DEFAULT 'OUR ETHOS',
    about_paragraphs JSONB DEFAULT '[]'::jsonb,
    features JSONB DEFAULT '[]'::jsonb,
    testimonials_title TEXT DEFAULT 'VOICES OF THE STREET',
    carousel_images JSONB DEFAULT '[]'::jsonb,
    footer_note TEXT,
    seo JSONB DEFAULT '{"title": "", "description": "", "keywords": "", "ogTitle": "", "ogDescription": ""}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_shop_config UNIQUE(shop_id)
);

-- 3. MENU CATEGORIES
CREATE TABLE IF NOT EXISTS public.menu_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_shop_category UNIQUE(shop_id, name)
);

-- 4. PRODUCTS / CATALOG ITEMS
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES public.menu_categories(id) ON DELETE CASCADE,
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    price NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    image_url TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. TESTIMONIALS
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_id UUID NOT NULL REFERENCES public.shops(id) ON DELETE CASCADE,
    quote TEXT NOT NULL,
    name TEXT NOT NULL,
    location TEXT,
    rating INT DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- INDEXES FOR FAST QUERYING & MULTI-TENANCY
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_shops_slug ON public.shops(slug);
CREATE INDEX IF NOT EXISTS idx_shop_configs_shop_id ON public.shop_configs(shop_id);
CREATE INDEX IF NOT EXISTS idx_menu_categories_shop_id ON public.menu_categories(shop_id);
CREATE INDEX IF NOT EXISTS idx_products_category_id ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_shop_id ON public.products(shop_id);
CREATE INDEX IF NOT EXISTS idx_testimonials_shop_id ON public.testimonials(shop_id);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- 1. Public Storefront Access (Read-Only)
CREATE POLICY "Public shops viewable by anyone" ON public.shops
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public shop_configs viewable by anyone" ON public.shop_configs
    FOR SELECT USING (true);

CREATE POLICY "Public menu_categories viewable by anyone" ON public.menu_categories
    FOR SELECT USING (true);

CREATE POLICY "Public products viewable by anyone" ON public.products
    FOR SELECT USING (true);

CREATE POLICY "Public testimonials viewable by anyone" ON public.testimonials
    FOR SELECT USING (true);

-- 2. Authenticated Admin Access (Full Control per Shop)
CREATE POLICY "Admins can manage their shops" ON public.shops
    FOR ALL USING (auth.jwt() ->> 'role' = 'service_role' OR auth.jwt() ->> 'email' = owner_email);

CREATE POLICY "Admins can manage shop configs" ON public.shop_configs
    FOR ALL USING (
        auth.jwt() ->> 'role' = 'service_role' OR 
        EXISTS (SELECT 1 FROM public.shops WHERE id = shop_configs.shop_id AND owner_email = auth.jwt() ->> 'email')
    );

CREATE POLICY "Admins can manage menu categories" ON public.menu_categories
    FOR ALL USING (
        auth.jwt() ->> 'role' = 'service_role' OR 
        EXISTS (SELECT 1 FROM public.shops WHERE id = menu_categories.shop_id AND owner_email = auth.jwt() ->> 'email')
    );

CREATE POLICY "Admins can manage products" ON public.products
    FOR ALL USING (
        auth.jwt() ->> 'role' = 'service_role' OR 
        EXISTS (SELECT 1 FROM public.shops WHERE id = products.shop_id AND owner_email = auth.jwt() ->> 'email')
    );

CREATE POLICY "Admins can manage testimonials" ON public.testimonials
    FOR ALL USING (
        auth.jwt() ->> 'role' = 'service_role' OR 
        EXISTS (SELECT 1 FROM public.shops WHERE id = testimonials.shop_id AND owner_email = auth.jwt() ->> 'email')
    );

-- ==============================================================================
-- TRIGGER FOR AUTO UPDATING TIMESTAMPS
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_shop_updated_at ON public.shops;
CREATE TRIGGER set_shop_updated_at
    BEFORE UPDATE ON public.shops
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_shop_config_updated_at ON public.shop_configs;
CREATE TRIGGER set_shop_config_updated_at
    BEFORE UPDATE ON public.shop_configs
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_products_updated_at ON public.products;
CREATE TRIGGER set_products_updated_at
    BEFORE UPDATE ON public.products
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
