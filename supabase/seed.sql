-- ==============================================================================
-- INITIAL SEED DATA FOR BHAGYA LAXMI BASTRALAYA
-- ==============================================================================

DO $$
DECLARE
    v_shop_id UUID;
BEGIN
    -- 1. Insert Initial Store
    INSERT INTO public.shops (slug, name, owner_email, is_active)
    VALUES ('bhagya-laxmi-bastralaya', 'Bhagya Laxmi Bastralaya', NULL, TRUE)
    ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, is_active = TRUE
    RETURNING id INTO v_shop_id;

    -- 2. Insert Shop Configuration
    INSERT INTO public.shop_configs (
        shop_id, tagline, description, currency, colors, nav_links,
        menu_title, menu_subtitle, about_title, about_paragraphs, features,
        testimonials_title, carousel_images, footer_note, seo
    ) VALUES (
        v_shop_id,
        'A collection for every occasion',
        'Explore the Bhagya Laxmi Bastralaya collection. Product details and availability are provided with each listing.',
        'NPR',
        '{"primary":"#E7C47A","secondary":"#C77B46","accent":"#7A9A6E","dark":"#120D0A","light":"#F7F0E7","textDark":"#F5E7D0","cta":"#D38A4B"}'::jsonb,
        '[{"label":"Home","href":"#home"},{"label":"Collection","href":"#menu"},{"label":"About","href":"#about"},{"label":"Contact","href":"#contact"}]'::jsonb,
        'THE COLLECTION',
        'Browse the current Bhagya Laxmi Bastralaya collection.',
        'ABOUT BHAGYA LAXMI',
        '["Bhagya Laxmi Bastralaya brings clothing and fabric shopping together in one place.","Browse the current collection for available items, product details, and prices."]'::jsonb,
        '[{"icon":"ShoppingBag","title":"Clothing & fabrics","description":"Explore the available collection"}]'::jsonb,
        'CUSTOMER STORIES',
        '[]'::jsonb,
        '',
        '{"title":"Bhagya Laxmi Bastralaya | Clothing & Fabrics","description":"Explore the Bhagya Laxmi Bastralaya clothing and fabric collection.","keywords":"Bhagya Laxmi Bastralaya, clothing, fabrics","ogTitle":"Bhagya Laxmi Bastralaya","ogDescription":"Explore the Bhagya Laxmi Bastralaya collection."}'::jsonb
    ) ON CONFLICT (shop_id) DO NOTHING;
END $$;
