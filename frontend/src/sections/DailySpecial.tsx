import React, { useRef, useState, useEffect } from 'react';
import { useGlitchText } from '../hooks/useGlitchText';
import { useShopConfig } from '../hooks/useShopConfig';

const DailySpecial: React.FC = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { config } = useShopConfig();

  useGlitchText(headingRef);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  if (!config?.featuredItem) return null;
  const { featuredItem, currency, colors } = config;
  const waLink = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hello, I want to order the ${featuredItem.name} special`)}`;
  const handleFeaturedImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.display = 'none';
  };

  return (
    <section id="special" ref={sectionRef} style={{ background: colors.dark, padding: 'clamp(80px, 10vw, 120px) clamp(20px, 5vw, 80px)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)' }}>
        <h2 ref={headingRef} style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.04em', color: colors.light, margin: 0 }}>
          {featuredItem.sectionTitle || "TODAY'S SPECIAL"}
        </h2>
        {featuredItem.badge && (
          <div style={{ display: 'inline-block', background: colors.accent, color: colors.dark, borderRadius: '9999px', padding: '6px 18px', fontFamily: "'Cinzel', serif", fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, marginTop: '24px' }}>
            {featuredItem.badge}
          </div>
        )}
        {config.featuredImage && (
          <div style={{ marginTop: '24px', borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
            <img
              src={config.featuredImage}
              alt={featuredItem.name}
              onError={handleFeaturedImageError}
              style={{ width: '100%', maxHeight: '360px', objectFit: 'cover', display: 'block' }}
            />
          </div>
        )}
        {!config.featuredImage && (
          <div style={{ marginTop: '24px', padding: '32px 20px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: colors.light, fontFamily: "'Cinzel', serif", textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {featuredItem.name}
          </div>
        )}
        <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '2rem', color: colors.light, marginTop: '16px', fontWeight: 400 }}>{featuredItem.name}</h3>
        <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '1rem', color: `${colors.light}b3`, marginTop: '12px', lineHeight: 1.6 }}>{featuredItem.description}</p>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '2rem', fontWeight: 700, color: colors.accent, marginTop: '16px' }}>{currency} {featuredItem.price}</p>
        <a href={waLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: colors.primary, color: '#fff', borderRadius: '9999px', padding: '14px 32px', fontFamily: "'Cinzel', serif", fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.06em', textDecoration: 'none', marginTop: '24px', transition: 'opacity 0.3s ease' }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
          {featuredItem.ctaText || 'Order This Special'}
        </a>
        {featuredItem.note && <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.875rem', color: `${colors.light}66`, marginTop: '16px', fontStyle: 'italic' }}>{featuredItem.note}</p>}
      </div>
    </section>
  );
};

export default DailySpecial;
