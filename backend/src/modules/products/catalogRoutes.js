const express = require('express');
const { getSupabaseClient, isSupabaseConfigured } = require('../../services/catalogStore');

const router = express.Router();
const STORE_SLUG = process.env.STORE_SLUG || 'bhagya-laxmi-bastralaya';

function unavailable(res) {
  return res.status(503).json({ error: 'Product catalog is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY on the backend, then initialize the Supabase schema.' });
}

router.get('/products', async (req, res, next) => {
  if (!isSupabaseConfigured()) return unavailable(res);
  try {
    const supabase = getSupabaseClient();
    const { data: shop, error: shopError } = await supabase.from('shops').select('id').eq('slug', STORE_SLUG).eq('is_active', true).maybeSingle();
    if (shopError) throw shopError;
    if (!shop) return res.json([]);

    let query = supabase.from('products').select('id,name,description,price,image_url,variants,attributes,created_at,menu_categories(name)').eq('shop_id', shop.id).eq('is_active', true);
    if (req.query.category) query = query.eq('menu_categories.name', String(req.query.category));
    const { data, error } = await query.order('display_order', { ascending: true }).order('created_at', { ascending: false });
    if (error) throw error;
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json((data || []).map(formatProduct));
  } catch (error) { next(error); }
});

router.get('/products/:id', async (req, res, next) => {
  if (!isSupabaseConfigured()) return unavailable(res);
  try {
    const supabase = getSupabaseClient();
    const { data: shop, error: shopError } = await supabase.from('shops').select('id').eq('slug', STORE_SLUG).eq('is_active', true).maybeSingle();
    if (shopError) throw shopError;
    if (!shop) return res.status(404).json({ error: 'Product not found.' });
    const { data, error } = await supabase.from('products').select('id,name,description,price,image_url,variants,attributes,created_at,menu_categories(name)').eq('id', req.params.id).eq('shop_id', shop.id).eq('is_active', true).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Product not found.' });
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.json(formatProduct(data));
  } catch (error) { next(error); }
});

function formatProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.menu_categories?.name || 'Collection',
    description: row.description || '',
    price: Number(row.price),
    image: row.image_url || null,
    variants: Array.isArray(row.variants) ? row.variants : [],
    attributes: row.attributes && typeof row.attributes === 'object' ? row.attributes : {},
    createdAt: row.created_at,
  };
}

module.exports = router;
