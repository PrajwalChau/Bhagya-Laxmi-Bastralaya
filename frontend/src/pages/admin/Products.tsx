import React, { useState, useEffect } from 'react';
import { adminFetch } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';
import { Plus, Edit2, Trash2, Save, X, AlertCircle, CheckCircle } from 'lucide-react';
import { ImageUpload } from '../../components/admin/ImageUpload';

interface ProductItem {
  name: string;
  description: string;
  price: number;
  image?: string;
}

const Products: React.FC = () => {
  const [categories, setCategories] = useState<Record<string, ProductItem[]>>({});
  const [activeCategory, setActiveCategory] = useState<string>('');
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // New Category Form
  const [newCatName, setNewCatName] = useState('');
  const [showAddCat, setShowAddCat] = useState(false);

  // Product Form (Add/Edit)
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null); // null means adding new
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodImage, setProdImage] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/products');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
        const keys = Object.keys(data);
        if (keys.length > 0 && (!activeCategory || !data[activeCategory])) {
          setActiveCategory(keys[0]);
        }
      }
    } catch {
      setStatus({ type: 'error', message: 'Failed to fetch products.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    try {
      const res = await adminFetch('/api/admin/products/category', {
        method: 'POST',
        body: JSON.stringify({ name: newCatName.trim() }),
      });
      if (res.ok) {
        const data = await res.json();
        setCategories(data.categories);
        setActiveCategory(newCatName.trim());
        setNewCatName('');
        setShowAddCat(false);
        setStatus({ type: 'success', message: `Category "${newCatName}" added!` });
        invalidateConfig();
      } else {
        const err = await res.json();
        setStatus({ type: 'error', message: err.error || 'Failed to add category.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    }
  };

  const handleDeleteCategory = async (catName: string) => {
    if (!window.confirm(`Are you sure you want to delete category "${catName}" and all its items?`)) return;

    try {
      const res = await adminFetch(`/api/admin/products/category/${encodeURIComponent(catName)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setStatus({ type: 'success', message: `Category "${catName}" deleted.` });
        invalidateConfig();
        // Reset categories
        const updated = { ...categories };
        delete updated[catName];
        setCategories(updated);
        const keys = Object.keys(updated);
        setActiveCategory(keys.length > 0 ? keys[0] : '');
      } else {
        setStatus({ type: 'error', message: 'Failed to delete category.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    }
  };

  const handleOpenAddProduct = () => {
    setEditingIndex(null);
    setProdName('');
    setProdDesc('');
    setProdPrice('');
    setProdImage(null);
    setShowProductForm(true);
  };

  const handleOpenEditProduct = (index: number, item: ProductItem) => {
    setEditingIndex(index);
    setProdName(item.name);
    setProdDesc(item.description);
    setProdPrice(item.price.toString());
    setProdImage(item.image || null);
    setShowProductForm(true);
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;

    const payload = {
      name: prodName.trim(),
      description: prodDesc.trim(),
      price: Number(prodPrice) || 0,
      image: prodImage,
    };

    try {
      let res;
      if (editingIndex === null) {
        // Add item
        res = await adminFetch(`/api/admin/products/${encodeURIComponent(activeCategory)}`, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      } else {
        // Edit item
        res = await adminFetch(`/api/admin/products/${encodeURIComponent(activeCategory)}/${editingIndex}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
      }

      if (res.ok) {
        setStatus({
          type: 'success',
          message: editingIndex === null ? 'Product added successfully!' : 'Product updated successfully!',
        });
        setShowProductForm(false);
        invalidateConfig();
        fetchProducts();
      } else {
        setStatus({ type: 'error', message: 'Failed to save product.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    }
  };

  const handleDeleteProduct = async (index: number) => {
    if (!window.confirm('Delete this product?')) return;

    try {
      const res = await adminFetch(`/api/admin/products/${encodeURIComponent(activeCategory)}/${index}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setStatus({ type: 'success', message: 'Product deleted.' });
        invalidateConfig();
        fetchProducts();
      } else {
        setStatus({ type: 'error', message: 'Failed to delete product.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    }
  };

  const activeItems = categories[activeCategory] || [];

  return (
    <div style={{ color: '#ffffff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.05em', textTransform: 'uppercase', margin: 0 }}>
            Products & Catalog
            {loading && <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginLeft: '12px', fontWeight: 400, textTransform: 'none' }}>Syncing...</span>}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginTop: '4px' }}>
            Manage category tabs and individual menu items.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => setShowAddCat(!showAddCat)}
            style={{
              padding: '10px 16px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#ffffff',
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: "'Cinzel', serif",
            }}
          >
            <Plus size={16} />
            Category
          </button>
          {activeCategory && (
            <button
              onClick={() => handleOpenAddProduct()}
              style={{
                padding: '10px 16px',
                background: '#ffffff',
                color: '#000000',
                border: 'none',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: "'Cinzel', serif",
              }}
            >
              <Plus size={16} />
              Add Product
            </button>
          )}
        </div>
      </div>

      {status && (
        <div
          style={{
            background: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            border: `1px solid ${status.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
            color: status.type === 'success' ? '#10b981' : '#ef4444',
            padding: '12px 16px',
            fontSize: '0.875rem',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{status.message}</span>
        </div>
      )}

      {/* Add Category Drawer */}
      {showAddCat && (
        <form
          onSubmit={handleAddCategory}
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            padding: '20px',
            marginBottom: '24px',
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-end',
            maxWidth: '500px',
          }}
        >
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Category Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Hoodies"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              background: '#ffffff',
              color: '#000000',
              border: 'none',
              fontFamily: "'Cinzel', serif",
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Create
          </button>
        </form>
      )}

      {/* Category Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '24px', flexWrap: 'wrap', gap: '8px' }}>
        {Object.keys(categories).map((catName) => (
          <div key={catName} style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            <button
              onClick={() => {
                setActiveCategory(catName);
                setShowProductForm(false);
              }}
              style={{
                padding: '12px 20px',
                background: activeCategory === catName ? 'rgba(255,255,255,0.05)' : 'none',
                border: 'none',
                borderBottom: activeCategory === catName ? '2px solid #ffffff' : '2px solid transparent',
                color: activeCategory === catName ? '#ffffff' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                fontFamily: "'Cinzel', serif",
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease',
              }}
            >
              {catName}
            </button>
            <button
              onClick={() => handleDeleteCategory(catName)}
              title="Delete Category"
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.2)',
                cursor: 'pointer',
                padding: '0 8px 0 0',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ef4444')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.2)')}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Product List or Product Form */}
      {showProductForm ? (
        <form
          onSubmit={handleProductSubmit}
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            padding: '24px',
            maxWidth: '600px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontFamily: "'Cinzel', serif", margin: 0, textTransform: 'uppercase', fontSize: '1.15rem' }}>
              {editingIndex === null ? `Add to ${activeCategory}` : 'Edit Product'}
            </h3>
            <button
              type="button"
              onClick={() => setShowProductForm(false)}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Product Name</label>
            <input
              type="text"
              required
              value={prodName}
              onChange={(e) => setProdName(e.target.value)}
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Price (NPR)</label>
            <input
              type="number"
              required
              value={prodPrice}
              onChange={(e) => setProdPrice(e.target.value)}
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Description / Sizing / Details</label>
            <textarea
              rows={4}
              value={prodDesc}
              onChange={(e) => setProdDesc(e.target.value)}
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Product Image</label>
            <ImageUpload
              currentUrl={prodImage}
              section="products"
              configKey="productImage"
              label="Product Image"
              onUploaded={(url) => setProdImage(url)}
              onRemoved={() => setProdImage(null)}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '12px',
              background: '#ffffff',
              color: '#000000',
              border: 'none',
              fontFamily: "'Cinzel', serif",
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <Save size={16} />
            {editingIndex === null ? 'Add Product' : 'Save Product'}
          </button>
        </form>
      ) : activeCategory ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {activeItems.map((item, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '350px',
              }}
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '100%',
                    height: '180px',
                    objectFit: 'cover',
                    display: 'block',
                    border: '1px solid rgba(255,255,255,0.06)',
                    marginBottom: '16px',
                  }}
                />
              )}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                  <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: '#ffffff' }}>{item.name}</h4>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>
                    Rs. {item.price}
                  </span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginTop: '8px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {item.description}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
                <button
                  onClick={() => handleOpenEditProduct(index, item)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.5)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.8rem',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                >
                  <Edit2 size={14} />
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteProduct(index)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(239, 68, 68, 0.6)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.8rem',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ef4444')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(239, 68, 68, 0.6)')}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          ))}
          {activeItems.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,0.3)', border: '1px dashed rgba(255,255,255,0.1)' }}>
              No products in this category yet. Click "Add Product" to create one.
            </div>
          )}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px', color: 'rgba(255,255,255,0.3)' }}>
          Create a category tab to start adding products.
        </div>
      )}
    </div>
  );
};

export default Products;
