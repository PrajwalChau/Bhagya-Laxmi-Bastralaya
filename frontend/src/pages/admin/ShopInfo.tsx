import React, { useState } from 'react';
import { type ShopConfig } from '../../hooks/useShopConfig';
import { saveSection } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';
import { ImageUpload } from '../../components/admin/ImageUpload';

interface ShopInfoProps {
  config: ShopConfig;
}

const ShopInfo: React.FC<ShopInfoProps> = ({ config }) => {
  const [shopName, setShopName] = useState(config.shopName || '');
  const [tagline, setTagline] = useState(config.tagline || '');
  const [description, setDescription] = useState(config.description || '');
  const [heroImage, setHeroImage] = useState<string | null>(config.heroImage || null);
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    // Save info sections (name, tagline, description)
    try {
      const ok1 = await saveSection('shopName', shopName);
      const ok2 = await saveSection('tagline', tagline);
      const ok3 = await saveSection('description', description);

      if (ok1 && ok2 && ok3) {
        setStatus({ type: 'success', message: 'Shop information updated successfully!' });
        invalidateConfig();
      } else {
        setStatus({ type: 'error', message: 'Failed to update some fields.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'A network error occurred.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ color: '#ffffff' }}>
      <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.05em', marginBottom: '24px', textTransform: 'uppercase' }}>
        Shop Details
      </h2>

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

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '600px' }}>
        {/* Shop Name */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255, 255, 255, 0.6)' }}>
            Shop Name
          </label>
          <input
            type="text"
            required
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            style={{
              padding: '12px 16px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              fontSize: '0.95rem',
              outline: 'none',
              transition: 'all 0.3s ease',
            }}
            onFocus={(e) => (e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)')}
            onBlur={(e) => (e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)')}
          />
        </div>

        {/* Tagline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255, 255, 255, 0.6)' }}>
            Tagline
          </label>
          <input
            type="text"
            required
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            style={{
              padding: '12px 16px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              fontSize: '0.95rem',
              outline: 'none',
              transition: 'all 0.3s ease',
            }}
            onFocus={(e) => (e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)')}
            onBlur={(e) => (e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)')}
          />
        </div>

        {/* Description */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255, 255, 255, 0.6)' }}>
            Description / Bio
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{
              padding: '12px 16px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              fontSize: '0.95rem',
              outline: 'none',
              transition: 'all 0.3s ease',
              resize: 'vertical',
              fontFamily: 'inherit',
            }}
            onFocus={(e) => (e.target.style.border = '1px solid rgba(255, 255, 255, 0.3)')}
            onBlur={(e) => (e.target.style.border = '1px solid rgba(255, 255, 255, 0.1)')}
          />
        </div>

        {/* Hero Image */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
          <ImageUpload
            currentUrl={heroImage}
            section="hero"
            configKey="heroImage"
            label="Hero Background Image"
            onUploaded={(url) => { setHeroImage(url); invalidateConfig(); }}
            onRemoved={() => setHeroImage(null)}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '12px 24px',
            background: '#ffffff',
            color: '#000000',
            border: 'none',
            fontFamily: "'Cinzel', serif",
            fontWeight: 700,
            fontSize: '0.85rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.3s ease',
            alignSelf: 'flex-start',
            marginTop: '8px',
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.background = '#e6e6e6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#ffffff';
          }}
        >
          <Save size={16} />
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default ShopInfo;
