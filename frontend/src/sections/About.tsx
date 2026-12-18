import React, { useRef, useState, useEffect } from 'react';
import { useGlitchText } from '../hooks/useGlitchText';
import * as LucideIcons from 'lucide-react';
import { useShopConfig } from '../hooks/useShopConfig';

const About: React.FC = () => {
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

  if (!config) return null;
  const { colors, aboutTitle, aboutParagraphs, features } = config;

  return (
    <section id="about" ref={sectionRef} style={{ background: colors.light, padding: 'clamp(80px, 10vw, 120px) clamp(20px, 5vw, 80px)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 ref={headingRef} style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.04em', color: colors.dark, margin: '0 0 48px 0', textAlign: 'center' }}>
          {aboutTitle || 'OUR STORY'}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center' }}>
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)' }}>
            {config.aboutImage && (
              <div style={{ marginBottom: '24px', overflow: 'hidden', borderRadius: '4px', border: '1px solid rgba(0,0,0,0.08)' }}>
                <img
                  src={config.aboutImage}
                  alt={aboutTitle}
                  style={{ width: '100%', maxHeight: '320px', objectFit: 'cover', display: 'block' }}
                />
              </div>
            )}
            {aboutParagraphs?.map((para, i) => (
              <p key={i} style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '1.125rem', color: colors.dark, lineHeight: 1.7, marginTop: i > 0 ? '20px' : 0 }}>{para}</p>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '24px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) 0.2s' }}>
            {features?.map((feature, i) => {
              const iconMap = LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>>;
              const IconComp = iconMap[feature.icon] || LucideIcons.HelpCircle;
              return (
                <div key={i} style={{ padding: '16px' }}>
                  <IconComp size={32} color={colors.primary} strokeWidth={1.5} />
                  <h4 style={{ fontFamily: "'Cinzel', serif", fontSize: '1rem', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.04em', color: colors.dark, marginTop: '12px' }}>{feature.title}</h4>
                  <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.875rem', color: colors.textDark, marginTop: '4px', lineHeight: 1.5 }}>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
