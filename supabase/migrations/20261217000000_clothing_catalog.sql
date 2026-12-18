-- Clothing catalog fields used by the Bhagya Laxmi storefront.
-- Products keep their existing shop/category relations, price, image URL, and timestamps.
ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS variants JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS attributes JSONB NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;

CREATE INDEX IF NOT EXISTS idx_products_active_shop_order
  ON public.products (shop_id, is_active, display_order, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_menu_categories_shop_order
  ON public.menu_categories (shop_id, display_order);

-- Keep public read access for active catalog entries only; backend writes use the
-- service-role key and must never expose that key to the browser.
DROP POLICY IF EXISTS "Public products viewable by anyone" ON public.products;
CREATE POLICY "Public active products viewable by anyone" ON public.products
  FOR SELECT USING (is_active = TRUE);
