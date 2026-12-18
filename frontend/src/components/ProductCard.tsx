import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { CatalogProduct } from '../lib/catalogApi';

export default function ProductCard({ product, currency }: { product: CatalogProduct; currency: string }) {
  return (
    <Link className="catalog-product-card" to={`/products/${product.id}`} aria-label={`View ${product.name}`}>
      <div className="catalog-product-image">
        {product.image ? <img src={product.image} alt={product.name} loading="lazy" /> : <span className="catalog-image-placeholder">Bhagya Laxmi</span>}
        <span className="catalog-product-category">{product.category}</span>
        <span className="catalog-product-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </div>
      <div className="catalog-product-copy">
        <h2>{product.name}</h2>
        <p>{product.description || product.category}</p>
        <strong>{currency} {product.price.toLocaleString()}</strong>
      </div>
    </Link>
  );
}
