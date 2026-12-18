import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ShoppingBag } from 'lucide-react';
import { fetchProduct } from '../lib/catalogApi';
import type { CatalogProduct } from '../lib/catalogApi';
import { useCart } from '../lib/useCart';
import { useShopConfig } from '../hooks/useShopConfig';
import Navigation from '../sections/Navigation';
import '../styles/catalog.css';

export default function ProductDetailPage() {
  const { productId = '' } = useParams();
  const navigate = useNavigate();
  const { addItem, count } = useCart();
  const { config } = useShopConfig();
  const [result, setResult] = useState<{ id: string; product?: CatalogProduct; error?: string } | null>(null);
  const [variant, setVariant] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let active = true;
    fetchProduct(productId).then(product => { if (active) setResult({ id: productId, product }); })
      .catch(reason => { if (active) setResult({ id: productId, error: reason instanceof Error ? reason.message : 'Product could not be loaded.' }); });
    return () => { active = false; };
  }, [productId]);

  const currentResult = result?.id === productId ? result : null;
  const product = currentResult?.product || null;
  const loading = !currentResult;
  const error = currentResult?.error || '';

  if (loading) return <><Navigation /><main className="catalog-page"><div className="catalog-message" role="status">Loading product…</div></main></>;
  if (error || !product) return <><Navigation /><main className="catalog-page"><div className="catalog-message" role="alert"><strong>We couldn’t find this piece.</strong><p>{error || 'It may no longer be available.'}</p><Link className="catalog-button" to="/products">Back to collection</Link></div></main></>;

  const addToBag = () => {
    addItem(product, variant || undefined);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <><Navigation /><main className="catalog-page"><div className="catalog-shell catalog-detail-shell">
      <div className="catalog-topline"><button className="catalog-back" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back</button><Link to="/cart" className="catalog-cart-link"><ShoppingBag size={18} /> Bag <span>{count}</span></Link></div>
      <article className="catalog-detail">
        <div className="catalog-detail-image">{product.image ? <img src={product.image} alt={product.name} /> : <span className="catalog-image-placeholder">Bhagya Laxmi</span>}</div>
        <div className="catalog-detail-copy"><p className="catalog-eyebrow">{product.category}</p><h1>{product.name}</h1><p className="catalog-detail-price">{config?.currency || 'NPR'} {product.price.toLocaleString()}</p><p className="catalog-detail-description">{product.description || 'A considered addition to your wardrobe.'}</p>
          {Object.entries(product.attributes || {}).length > 0 && <dl className="catalog-attributes">{Object.entries(product.attributes).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
          {product.variants?.length > 0 && <fieldset className="catalog-variant-picker"><legend>Choose an option</legend><div>{product.variants.map(item => <button type="button" className={variant === item ? 'selected' : ''} key={item} onClick={() => setVariant(item)}>{item}</button>)}</div></fieldset>}
          <button type="button" className="catalog-button catalog-add-button" onClick={addToBag}>{added ? <><Check size={18} /> Added to bag</> : <><ShoppingBag size={18} /> Add to bag</>}</button>
          <p className="catalog-detail-note">Your bag is saved on this device. Checkout and order processing are not enabled yet.</p>
        </div>
      </article>
    </div></main></>
  );
}
