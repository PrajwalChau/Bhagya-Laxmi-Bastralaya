import React, { useRef, useState, useEffect } from 'react';
import { useGlitchText } from '../hooks/useGlitchText';
import { useShopConfig } from '../hooks/useShopConfig';
import { normalizeMapEmbedUrl } from '../lib/utils';

const Location: React.FC = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { config } = useShopConfig();
  useGlitchText(headingRef);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) o.observe(sectionRef.current);
    return () => o.disconnect();
  }, []);
  if (!config) return null;
  if (!config.address && !config.hours && !config.mapEmbedUrl) return null;
  const { colors } = config;
  return (
    <section id="location" ref={sectionRef} style={{ background: colors.dark, padding: 'clamp(80px, 10vw, 120px) clamp(20px, 5vw, 80px)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2 ref={headingRef} style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.04em', color: colors.light, margin: '0 0 32px 0' }}>FIND US</h2>
        <div style={{ marginBottom: '32px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.6s ease' }}>
          {config.address && <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '1.125rem', color: `${colors.light}cc`, margin: 0 }}>{config.address}</p>}
          {config.hours && <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '1rem', color: `${colors.light}99`, marginTop: '8px' }}>{config.hours}</p>}
        </div>
        {config.mapEmbedUrl && (
          <div style={{ borderRadius: 0, border: `1px solid ${colors.light}1a`, overflow: 'hidden', position: 'relative', paddingTop: '56.25%', opacity: visible ? 1 : 0, transform: visible ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.8s ease 0.2s' }}>
            <iframe
              src={normalizeMapEmbedUrl(config.mapEmbedUrl, config.address)}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', filter: 'grayscale(80%) contrast(1.2)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${config.shopName} Location`}
            />
          </div>
        )}
      </div>
    </section>
  );
};
export default Location;
