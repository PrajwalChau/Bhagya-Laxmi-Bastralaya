import React, { useState } from 'react';
import { type ShopConfig } from '../../hooks/useShopConfig';
import { saveSection } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';
import { Save, AlertCircle, CheckCircle, Plus, Trash2 } from 'lucide-react';
import { ImageUpload } from '../../components/admin/ImageUpload';

interface AboutProps {
  config: ShopConfig;
}

const COMMON_ICONS = [
  'Award', 'ShieldCheck', 'Truck', 'Heart', 'Sparkles', 
  'TrendingUp', 'Leaf', 'Package', 'Coffee', 'Compass', 
  'Utensils', 'MapPin', 'Layers', 'Smile'
];

const About: React.FC<AboutProps> = ({ config }) => {
  const [aboutTitle, setAboutTitle] = useState(config.aboutTitle || '');
  const [paragraphsText, setParagraphsText] = useState((config.aboutParagraphs || []).join('\n\n'));
  const [features, setFeatures] = useState(config.features || []);
  const [aboutImage, setAboutImage] = useState<string | null>(config.aboutImage || null);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleAddFeature = () => {
    setFeatures(prev => [
      ...prev,
      { icon: 'Sparkles', title: 'New Highlight', description: 'Brief description here.' }
    ]);
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(prev => prev.filter((_, i) => i !== index));
  };

  const handleFeatureChange = (index: number, key: 'icon' | 'title' | 'description', value: string) => {
    setFeatures(prev => prev.map((f, i) => i === index ? { ...f, [key]: value } : f));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const paragraphs = paragraphsText
      .split('\n\n')
      .map(p => p.trim())
      .filter(Boolean);

    try {
      const ok1 = await saveSection('aboutTitle', aboutTitle.trim());
      const ok2 = await saveSection('aboutParagraphs', paragraphs);
      const ok3 = await saveSection('features', features);

      if (ok1 && ok2 && ok3) {
        setStatus({ type: 'success', message: 'About Us section updated successfully!' });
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
        About Us / Story Section
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '24px' }}>
        Tell your customers about your brand values, history, and key highlights.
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

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '800px' }}>
        {/* Section Heading */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Section Heading</label>
          <input
            type="text"
            required
            value={aboutTitle}
            onChange={(e) => setAboutTitle(e.target.value)}
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
            }}
          />
        </div>

        {/* Paragraphs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>
            Story Paragraphs (separate by double newlines)
          </label>
          <textarea
            rows={8}
            required
            value={paragraphsText}
            onChange={(e) => setParagraphsText(e.target.value)}
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'inherit',
              lineHeight: 1.6,
            }}
          />
        </div>

        {/* Feature list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
            <label style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>Highlights / Features</label>
            <button
              type="button"
              onClick={handleAddFeature}
              style={{
                padding: '6px 12px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#ffffff',
                fontSize: '0.75rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Plus size={14} /> Add Highlight
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            {features.map((feature, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  position: 'relative',
                }}
              >
                <button
                  type="button"
                  onClick={() => handleRemoveFeature(idx)}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.3)',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
                >
                  <Trash2 size={16} />
                </button>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Icon</span>
                  <select
                    value={feature.icon}
                    onChange={(e) => handleFeatureChange(idx, 'icon', e.target.value)}
                    style={{
                      padding: '8px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#ffffff',
                      outline: 'none',
                    }}
                  >
                    {COMMON_ICONS.map(iconName => (
                      <option key={iconName} value={iconName} style={{ background: '#111', color: '#fff' }}>
                        {iconName}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Title</span>
                  <input
                    type="text"
                    required
                    value={feature.title}
                    onChange={(e) => handleFeatureChange(idx, 'title', e.target.value)}
                    style={{
                      padding: '8px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Description</span>
                  <textarea
                    rows={2}
                    required
                    value={feature.description}
                    onChange={(e) => handleFeatureChange(idx, 'description', e.target.value)}
                    style={{
                      padding: '8px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      outline: 'none',
                      resize: 'none',
                      fontFamily: 'inherit',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Image */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px' }}>
          <ImageUpload
            currentUrl={aboutImage}
            section="about"
            configKey="aboutImage"
            label="About Section Image"
            onUploaded={(url) => { setAboutImage(url); invalidateConfig(); }}
            onRemoved={() => setAboutImage(null)}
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
            marginTop: '12px',
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.background = '#e6e6e6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#ffffff';
          }}
        >
          <Save size={16} />
          {loading ? 'Saving...' : 'Save About Section'}
        </button>
      </form>
    </div>
  );
};

export default About;
