-- ==============================================================================
-- CMS MEDIA ASSETS, GALLERY, AND CMS ENHANCEMENTS FOR SUPABASE
-- ==============================================================================

-- 1. MEDIA ASSETS TABLE (Metadata and storage references)
CREATE TABLE IF NOT EXISTS public.media_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE,
    bucket_name TEXT NOT NULL DEFAULT 'media',
    storage_path TEXT NOT NULL,
    public_url TEXT NOT NULL,
    original_filename TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    width INT,
    height INT,
    alt_text TEXT,
    caption TEXT,
    category TEXT DEFAULT 'general' CHECK (category IN ('branding', 'products', 'gallery', 'about', 'homepage', 'team', 'general')),
    uploader_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast category & shop lookups
CREATE INDEX IF NOT EXISTS idx_media_assets_shop_id ON public.media_assets(shop_id);
CREATE INDEX IF NOT EXISTS idx_media_assets_category ON public.media_assets(category);
CREATE INDEX IF NOT EXISTS idx_media_assets_created ON public.media_assets(created_at DESC);

-- 2. GALLERY ITEMS TABLE (Showcase & carousel images with ordering)
CREATE TABLE IF NOT EXISTS public.gallery_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE,
    media_asset_id UUID REFERENCES public.media_assets(id) ON DELETE SET NULL,
    image_url TEXT NOT NULL,
    title TEXT,
    caption TEXT,
    alt_text TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallery_items_shop_id ON public.gallery_items(shop_id);
CREATE INDEX IF NOT EXISTS idx_gallery_items_order ON public.gallery_items(display_order ASC);

-- 3. ROW LEVEL SECURITY (RLS) FOR MEDIA AND GALLERY
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;

-- Public can view media assets & active gallery items
CREATE POLICY "Public can view media_assets" ON public.media_assets
    FOR SELECT USING (true);

CREATE POLICY "Public can view active gallery_items" ON public.gallery_items
    FOR SELECT USING (is_active = true);

-- Admins can manage media assets & gallery items
CREATE POLICY "Admins can manage media_assets" ON public.media_assets
    FOR ALL USING (
        auth.jwt() ->> 'role' = 'service_role' OR
        auth.jwt() IS NOT NULL
    );

CREATE POLICY "Admins can manage gallery_items" ON public.gallery_items
    FOR ALL USING (
        auth.jwt() ->> 'role' = 'service_role' OR
        auth.jwt() IS NOT NULL
    );

-- 4. STORAGE BUCKET POLICIES (Run in Supabase SQL editor to create the bucket)
-- Create bucket 'media' if not exists via Supabase Storage API or SQL:
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage RLS: Public read access to media bucket
CREATE POLICY "Public media access" ON storage.objects
    FOR SELECT USING (bucket_id = 'media');

-- Storage RLS: Authenticated upload to media bucket
CREATE POLICY "Admin upload media" ON storage.objects
    FOR INSERT WITH CHECK (
        bucket_id = 'media' AND
        (auth.role() = 'service_role' OR auth.role() = 'authenticated')
    );

-- Storage RLS: Admin update & delete media
CREATE POLICY "Admin update media" ON storage.objects
    FOR UPDATE USING (
        bucket_id = 'media' AND
        (auth.role() = 'service_role' OR auth.role() = 'authenticated')
    );

CREATE POLICY "Admin delete media" ON storage.objects
    FOR DELETE USING (
        bucket_id = 'media' AND
        (auth.role() = 'service_role' OR auth.role() = 'authenticated')
    );

-- Trigger for media_assets updated_at
DROP TRIGGER IF EXISTS set_media_assets_updated_at ON public.media_assets;
CREATE TRIGGER set_media_assets_updated_at
    BEFORE UPDATE ON public.media_assets
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
