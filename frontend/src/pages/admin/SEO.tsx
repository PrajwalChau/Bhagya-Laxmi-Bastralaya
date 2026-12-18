import React, { useState } from 'react';
import { type ShopConfig } from '../../hooks/useShopConfig';
import { saveSection } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';

interface SEOProps {
  config: ShopConfig;
}

const SEO: React.FC<SEOProps> = ({ config }) => {
  const [title, setTitle] = useState(config.seo?.title || '');
  const [description, setDescription] = useState(config.seo?.description || '');
  const [keywords, setKeywords] = useState(config.seo?.keywords || '');
  const [ogTitle, setOgTitle] = useState(config.seo?.ogTitle || '');
  const [ogDescription, setOgDescription] = useState(config.seo?.ogDescription || '');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const payload = {
      title: title.trim(),
      description: description.trim(),
      keywords: keywords.trim(),
      ogTitle: ogTitle.trim(),
      ogDescription: ogDescription.trim(),
    };

    try {
      const ok = await saveSection('seo', payload);
      if (ok) {
        setStatus({ type: 'success', message: 'SEO meta tags updated successfully!' });
        invalidateConfig();
      } else {
        setStatus({ type: 'error', message: 'Failed to update SEO settings.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ color: '#ffffff' }}>
      <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.05em', marginBottom: '8px', textTransform: 'uppercase' }}>
        SEO & Meta Tags
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '24px' }}>
        Optimize how search engines (like Google) index your shop and how it displays when shared on social media.
      </p>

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

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px' }}>
        {/* Meta Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Browser Tab Title (Title Tag)</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Bhagya Laxmi Bastralaya | Clothing & Fabrics"
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
            }}
          />
        </div>

        {/* Meta Description */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Search Description (Meta Description)</label>
          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="A short summary of your shop that appears in search results..."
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

        {/* Meta Keywords */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Keywords (comma separated)</label>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="streetwear, fashion, clothes, kathmandu, nepal"
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
            }}
          />
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', marginTop: '10px' }}>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', fontWeight: 600, marginBottom: '16px' }}>
            OpenGraph Sharing Tags
          </h4>

          {/* OG Title */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Social Share Title</label>
            <input
              type="text"
              value={ogTitle}
              onChange={(e) => setOgTitle(e.target.value)}
              placeholder="Title when link is shared on WhatsApp/Facebook"
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          {/* OG Description */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Social Share Description</label>
            <textarea
              rows={2}
              value={ogDescription}
              onChange={(e) => setOgDescription(e.target.value)}
              placeholder="Description when link is shared on WhatsApp/Facebook"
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
          {loading ? 'Saving...' : 'Save SEO Meta'}
        </button>
      </form>
    </div>
  );
};

export default SEO;
