import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../lib/useCart';
import { useShopConfig } from '../hooks/useShopConfig';
import Navigation from '../sections/Navigation';
import '../styles/catalog.css';

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem } = useCart();
  const { config } = useShopConfig();
  const currency = config?.currency || 'NPR';

  return <><Navigation /><main className="catalog-page"><div className="catalog-shell catalog-cart-shell">
    <div className="catalog-topline"><Link to="/products" className="catalog-back"><ArrowLeft size={16} /> Continue shopping</Link></div>
    <header className="catalog-heading catalog-cart-heading"><p className="catalog-eyebrow">YOUR SELECTION</p><h1>Your bag.</h1></header>
    {items.length === 0 ? <div className="catalog-message"><strong>Your bag is empty.</strong><p>Explore the collection and add pieces you love.</p><Link to="/products" className="catalog-button">Browse collection</Link></div> : <div className="catalog-cart-layout">
      <div className="catalog-cart-items">{items.map(({ product, quantity, variant }) => <article className="catalog-cart-item" key={`${product.id}-${variant || ''}`}>
        <Link to={`/products/${product.id}`} className="catalog-cart-thumb">{product.image ? <img src={product.image} alt="" /> : <span>BL</span>}</Link>
        <div className="catalog-cart-item-copy"><p>{product.category}{variant ? ` · ${variant}` : ''}</p><Link to={`/products/${product.id}`}>{product.name}</Link><strong>{currency} {product.price.toLocaleString()}</strong></div>
        <div className="catalog-quantity"><button aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(product.id, variant, quantity - 1)}><Minus size={14} /></button><span>{quantity}</span><button aria-label={`Increase ${product.name} quantity`} onClick={() => setQuantity(product.id, variant, quantity + 1)}><Plus size={14} /></button></div>
        <button className="catalog-remove" aria-label={`Remove ${product.name}`} onClick={() => removeItem(product.id, variant)}><Trash2 size={17} /></button>
      </article>)}</div>
      <aside className="catalog-summary"><p>SUMMARY</p><div><span>Subtotal</span><strong>{currency} {subtotal.toLocaleString()}</strong></div><small>Delivery and final purchase details will be shared by the store when available.</small><button className="catalog-button" disabled title="Checkout is not enabled">Checkout unavailable</button></aside>
    </div>}
  </div></main></>;
}
