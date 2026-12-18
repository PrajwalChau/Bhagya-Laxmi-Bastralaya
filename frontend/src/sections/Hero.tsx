import React, { useRef, useEffect, useState } from 'react';
import { useGlitchText } from '../hooks/useGlitchText';
import { useShopConfig } from '../hooks/useShopConfig';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const glitchRef = useRef<HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(false);
  const { config } = useShopConfig();

  useGlitchText(glitchRef);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!config) return null;

  const { colors } = config;
  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    btn.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      style={{
        position: 'relative', width: '100%', minHeight: '100vh',
        background: colors.dark, display: 'flex', alignItems: 'center',
        justifyContent: 'center', overflow: 'hidden',
      }}
    >
      {config.heroImage && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${config.heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.18,
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px', padding: '0 20px', textAlign: 'center' }}>
        {config.locationTag && <p style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem',
          textTransform: 'uppercase', letterSpacing: '0.3em', color: colors.primary,
          marginBottom: '24px', opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)',
          textShadow: '0 0 18px rgba(175, 199, 255, 0.45)',
        }}>
          {config.locationTag}
        </p>}
        <h1 style={{
          fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 6.5vw, 5.5rem)',
          fontWeight: 400, lineHeight: 1.05, textTransform: 'uppercase',
          letterSpacing: '0.02em', color: '#F8FAFC', margin: 0,
          wordBreak: 'break-word', overflowWrap: 'break-word',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) 0.15s',
          textShadow: '0 0 26px rgba(255,255,255,0.08)',
        }}>
          {config.shopName.toUpperCase()}
        </h1>
        <p ref={glitchRef} style={{
          fontFamily: "'Cinzel', serif", fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
          textTransform: 'uppercase', letterSpacing: '0.15em', color: colors.primary,
          marginTop: '20px', opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) 0.3s',
          textShadow: '0 0 16px rgba(124, 199, 255, 0.4)',
        }}>
          {config.tagline}
        </p>
        <p style={{
          fontFamily: "'Nunito Sans', sans-serif", fontSize: '1.125rem',
          fontWeight: 400, lineHeight: 1.7, color: 'rgba(245,247,251,0.9)',
          maxWidth: '560px', margin: '24px auto 0', opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) 0.45s',
          textShadow: '0 0 10px rgba(255,255,255,0.08)',
        }}>
          {config.description}
        </p>
        <div style={{
          display: 'flex', gap: '16px', justifyContent: 'center',
          marginTop: '40px', flexWrap: 'wrap', opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) 0.6s',
        }}>
          <Link to="/products"
            className="liquid-glass-btn" onPointerMove={handlePointerMove}
            style={{ background: colors.primary, color: '#ffffff' }}>
            <span className="content">Shop Now</span>
          </Link>
          <a href="#about" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.02)', border: `1px solid rgba(255,255,255,0.28)`,
            color: '#F8FAFC', borderRadius: '9999px', padding: '16px 36px',
            fontFamily: "'Cinzel', serif", fontSize: '0.875rem',
            textTransform: 'uppercase', letterSpacing: '0.06em', textDecoration: 'none',
            transition: 'all 0.3s ease', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#ffffff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.color = '#F8FAFC'; }}
          >Our Story</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
