import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Search, ShoppingBag } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Navigation from '../sections/Navigation';
import { fetchProducts } from '../lib/catalogApi';
import type { CatalogProduct } from '../lib/catalogApi';
import { useShopConfig } from '../hooks/useShopConfig';
import { useCart } from '../lib/useCart';
import '../styles/catalog.css';

export default function ProductsPage() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState('featured');
  const { config } = useShopConfig();
  const { count } = useCart();

  useEffect(() => {
    let active = true;
    fetchProducts().then(data => { if (active) setProducts(data); })
      .catch(reason => { if (active) setError(reason instanceof Error ? reason.message : 'Catalog is unavailable.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => [...new Set(products.map(product => product.category).filter(Boolean))].sort(), [products]);
  const filtered = useMemo(() => products.filter(product => {
    const matchesQuery = `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesQuery && (!category || product.category === category);
  }).sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : sort === 'newest' ? b.createdAt.localeCompare(a.createdAt) : a.name.localeCompare(b.name)), [products, query, category, sort]);

  const updateCategory = (value: string) => {
    setCategory(value);
    const next = new URLSearchParams(searchParams);
    if (value) next.set('category', value);
    else next.delete('category');
    setSearchParams(next, { replace: true });
  };

  return (
    <><Navigation /><main className="catalog-page">
      <div className="catalog-shell">
        <div className="catalog-topline">
          <Link to="/" className="catalog-back"><ArrowLeft size={16} /> Back to home</Link>
          <Link to="/cart" className="catalog-cart-link"><ShoppingBag size={18} /> Bag <span>{count}</span></Link>
        </div>
        <header className="catalog-heading">
          <p className="catalog-eyebrow">BHAGYA LAXMI BASTRALAYA · COLLECTION</p>
          <h1>Find your next<br /><em>favourite piece.</em></h1>
          <p className="catalog-intro">Browse our current collection. Product details and availability are shown as provided by the store.</p>
        </header>
        <section className="catalog-controls" aria-label="Catalog filters">
          <label className="catalog-search"><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search the collection" aria-label="Search products" /></label>
          <div className="catalog-filters">
            <div className="catalog-categories" aria-label="Categories">
              <button type="button" className={!category ? 'active' : ''} onClick={() => updateCategory('')}>All pieces</button>
              {categories.map(item => <button type="button" key={item} className={category === item ? 'active' : ''} onClick={() => updateCategory(item)}>{item}</button>)}
            </div>
            <select aria-label="Sort products" value={sort} onChange={event => setSort(event.target.value)}>
              <option value="featured">Sort: featured</option><option value="newest">Newest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>
            </select>
          </div>
        </section>
        {loading ? <div className="catalog-message" role="status">Loading the collection…</div> : error ? <div className="catalog-message catalog-error" role="alert"><strong>Catalog could not be loaded.</strong><p>{error}</p><p>Connect the backend to Supabase and add products to the Bhagya Laxmi catalog to display items here.</p><button type="button" className="catalog-button" onClick={() => window.location.reload()}>Try again</button></div> : filtered.length ? <><p className="catalog-result-count">{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}</p><div className="catalog-grid">{filtered.map(product => <ProductCard key={product.id} product={product} currency={config?.currency || 'NPR'} />)}</div></> : <div className="catalog-message"><strong>{products.length ? 'No pieces match these filters.' : 'The collection is being prepared.'}</strong><p>{products.length ? 'Try another search or category.' : 'Please check back soon for available products.'}</p>{(query || category) && <button className="catalog-button" onClick={() => { setQuery(''); updateCategory(''); }}>Clear filters</button>}</div>}
      </div>
    </main></>
  );
}
