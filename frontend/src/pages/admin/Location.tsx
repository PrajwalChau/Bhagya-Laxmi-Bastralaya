import React, { useState } from 'react';
import { type ShopConfig } from '../../hooks/useShopConfig';
import { saveSection } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';
import { Save, AlertCircle, CheckCircle, MapPin, Info } from 'lucide-react';
import { normalizeMapEmbedUrl } from '../../lib/utils';

interface LocationProps {
  config: ShopConfig;
}

const Location: React.FC<LocationProps> = ({ config }) => {
  const [address, setAddress] = useState(config.address || '');
  const [hours, setHours] = useState(config.hours || '');
  const [mapEmbedUrl, setMapEmbedUrl] = useState(config.mapEmbedUrl || '');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const normalizedEmbed = normalizeMapEmbedUrl(mapEmbedUrl, address);
      const ok1 = await saveSection('address', address.trim());
      const ok2 = await saveSection('hours', hours.trim());
      const ok3 = await saveSection('mapEmbedUrl', normalizedEmbed);

      if (ok1 && ok2 && ok3) {
        setMapEmbedUrl(normalizedEmbed);
        setStatus({ type: 'success', message: 'Location settings updated successfully!' });
        invalidateConfig();
      } else {
        setStatus({ type: 'error', message: 'Failed to update all fields.' });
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
        Location & Hours
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '24px' }}>
        Configure the physical address, operating schedule, and Google Map embed URL.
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Address */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Store Address</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Durbar Marg, Kathmandu, Nepal"
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          {/* Hours */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Operating Hours</label>
            <input
              type="text"
              required
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              placeholder="e.g. Open Daily: 10:00 AM - 8:00 PM"
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          {/* Map Embed URL */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Google Maps Embed URL</label>
            <textarea
              rows={4}
              required
              value={mapEmbedUrl}
              onChange={(e) => setMapEmbedUrl(e.target.value)}
              placeholder="e.g. https://www.google.com/maps/embed?pb=... OR full <iframe> code OR paste share link"
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'monospace',
                fontSize: '0.8rem',
              }}
            />
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)', marginTop: '4px', lineHeight: 1.5 }}>
              <Info size={14} style={{ flexShrink: 0, marginTop: '2px', color: '#60a5fa' }} />
              <span>
                <strong>Tip:</strong> Shortened links like <code style={{ color: '#f87171' }}>maps.app.goo.gl</code> cannot be embedded directly by Google (they block iframes). Instead, go to Google Maps &rarr; click <strong>Share</strong> &rarr; click <strong>Embed a map</strong> tab &rarr; click <strong>Copy HTML</strong> and paste it here!
              </span>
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
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.background = '#e6e6e6';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff';
            }}
          >
            <Save size={16} />
            {loading ? 'Saving...' : 'Save Location'}
          </button>
        </form>

        {/* Live Preview Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Map Embed Live Preview</label>
          <div
            style={{
              width: '100%',
              aspectRatio: '16/10',
              background: 'rgba(255, 255, 255, 0.01)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {mapEmbedUrl ? (
              <iframe
                src={normalizeMapEmbedUrl(mapEmbedUrl, address)}
                style={{
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  filter: 'grayscale(70%) contrast(1.1)',
                }}
                allowFullScreen
                loading="lazy"
                title="Google Map Embed Preview"
              />
            ) : (
              <div style={{ color: 'rgba(255,255,255,0.2)', textAlign: 'center', padding: '20px' }}>
                <MapPin size={36} style={{ marginBottom: '10px', opacity: 0.5 }} />
                <p style={{ margin: 0, fontSize: '0.85rem' }}>Enter a valid embed URL to see live preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
