import React, { useState } from 'react';
import { type ShopConfig } from '../../hooks/useShopConfig';
import { saveSection } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';

interface ThemeProps {
  config: ShopConfig;
}

const Theme: React.FC<ThemeProps> = ({ config }) => {
  const [colors, setColors] = useState(config.colors || {
    primary: '#000000',
    secondary: '#ffffff',
    accent: '#ff0000',
    dark: '#000000',
    light: '#ffffff',
    textDark: '#333333',
    cta: '#25D366'
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleColorChange = (key: keyof typeof colors, value: string) => {
    setColors(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const ok = await saveSection('colors', colors);
      if (ok) {
        setStatus({ type: 'success', message: 'Theme colors updated successfully!' });
        invalidateConfig();
      } else {
        setStatus({ type: 'error', message: 'Failed to update colors.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'A network error occurred.' });
    } finally {
      setLoading(false);
    }
  };

  const colorFields: { label: string; key: keyof typeof colors; desc: string }[] = [
    { label: 'Primary Color', key: 'primary', desc: 'Main brand/button hover color.' },
    { label: 'Secondary Color', key: 'secondary', desc: 'Secondary highlight color.' },
    { label: 'Accent Color', key: 'accent', desc: 'Star ratings, small alerts, and badges.' },
    { label: 'Dark Background', key: 'dark', desc: 'Main dark theme background color (e.g. Hero, Contact, Location).' },
    { label: 'Light Background', key: 'light', desc: 'Main light theme background color (e.g. Menu, About, Testimonials).' },
    { label: 'Dark Text Color', key: 'textDark', desc: 'Text color used on light backgrounds.' },
    { label: 'CTA Color', key: 'cta', desc: 'WhatsApp float button color.' },
  ];

  return (
    <div style={{ color: '#ffffff' }}>
      <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.05em', marginBottom: '8px', textTransform: 'uppercase' }}>
        Theme Settings
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '24px' }}>
        Tweak your store's visual identity. Color changes take effect instantly.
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

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '700px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {colorFields.map((field) => (
            <div
              key={field.key}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div>
                <label style={{ fontSize: '0.875rem', fontWeight: 600, display: 'block', marginBottom: '2px' }}>
                  {field.label}
                </label>
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>
                  {field.desc}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <input
                  type="color"
                  value={colors[field.key]}
                  onChange={(e) => handleColorChange(field.key, e.target.value)}
                  style={{
                    width: '44px',
                    height: '44px',
                    border: 'none',
                    padding: 0,
                    background: 'none',
                    cursor: 'pointer',
                  }}
                />
                <input
                  type="text"
                  value={colors[field.key]}
                  onChange={(e) => handleColorChange(field.key, e.target.value)}
                  placeholder="#ffffff"
                  style={{
                    flex: 1,
                    padding: '10px 12px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    fontSize: '0.9rem',
                    outline: 'none',
                    fontFamily: 'monospace',
                  }}
                />
              </div>
            </div>
          ))}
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
          {loading ? 'Saving...' : 'Save Theme'}
        </button>
      </form>
    </div>
  );
};

export default Theme;
