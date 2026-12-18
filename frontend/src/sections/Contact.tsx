import React, { useRef, useState, useEffect } from 'react';
import { useGlitchText } from '../hooks/useGlitchText';
import { Phone, MessageCircle, Mail } from 'lucide-react';
import { useShopConfig } from '../hooks/useShopConfig';

const Contact: React.FC = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { config } = useShopConfig();

  useGlitchText(headingRef);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (!config) return null;
  const { colors, phone, whatsapp, whatsappMessage, email, shopName, footerNote } = config;
  const waLink = `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage || '')}`;

  return (
    <footer
      id="contact"
      ref={sectionRef}
      style={{
        background: colors.dark || '#0A0A0A',
        padding: 'clamp(80px, 10vw, 120px) clamp(20px, 5vw, 80px)',
      }}
    >
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h2
          ref={headingRef}
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            lineHeight: 1.2,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            color: colors.light || '#FFFBF5',
            margin: '0 0 48px 0',
          }}
        >
          GET IN TOUCH
        </h2>

        {/* Contact Info Grid */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        >
          {/* Phone */}
          {phone && (
            <a
              href={`tel:${phone}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontFamily: "'Nunito Sans', sans-serif",
                fontSize: '1.125rem',
                color: colors.light || '#FFFBF5',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = colors.primary || '#EB5E28';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = colors.light || '#FFFBF5';
              }}
            >
              <Phone size={20} />
              {phone}
            </a>
          )}

          {/* WhatsApp */}
          {whatsapp && (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontFamily: "'Nunito Sans', sans-serif",
                fontSize: '1.125rem',
                color: colors.cta || '#25D366',
                textDecoration: 'none',
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
              }}
            >
              <MessageCircle size={20} />
              {whatsapp}
            </a>
          )}

          {/* Email */}
          {email && (
            <a
              href={`mailto:${email}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontFamily: "'Nunito Sans', sans-serif",
                fontSize: '1.125rem',
                color: colors.light ? `${colors.light}b3` : 'rgba(255, 251, 245, 0.7)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = colors.light || '#FFFBF5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = colors.light ? `${colors.light}b3` : 'rgba(255, 251, 245, 0.7)';
              }}
            >
              <Mail size={20} />
              {email}
            </a>
          )}
        </div>

        {/* Footer Bar */}
        <div
          style={{
            borderTop: colors.light ? `1px solid ${colors.light}1a` : '1px solid rgba(255, 251, 245, 0.1)',
            paddingTop: '24px',
            marginTop: '48px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.6s ease 0.3s',
          }}
        >
          <p
            style={{
              fontFamily: "'Nunito Sans', sans-serif",
              fontSize: '0.875rem',
              color: colors.light ? `${colors.light}66` : 'rgba(255, 251, 245, 0.4)',
              margin: 0,
            }}
          >
            &copy; {new Date().getFullYear()} {shopName}. All rights reserved.
          </p>
          {footerNote && (
            <p
              style={{
                fontFamily: "'Nunito Sans', sans-serif",
                fontSize: '0.875rem',
                color: colors.light ? `${colors.light}66` : 'rgba(255, 251, 245, 0.4)',
                margin: 0,
              }}
            >
              {footerNote}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Contact;
