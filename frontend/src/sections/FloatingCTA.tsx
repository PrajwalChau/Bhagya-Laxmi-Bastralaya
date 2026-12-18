import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { useShopConfig } from '../hooks/useShopConfig';

const FloatingCTA: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { config } = useShopConfig();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!config) return null;
  const { whatsapp, whatsappMessage, colors } = config;

  if (!whatsapp) return null;

  const waLink = `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage || '')}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: 'fixed',
        bottom: 'clamp(16px, 4vw, 24px)',
        right: 'clamp(16px, 4vw, 24px)',
        zIndex: 100,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        background: colors.cta || '#25D366',
        color: '#000000',
        borderRadius: '9999px',
        padding: '12px 20px',
        minHeight: '44px',
        minWidth: '44px',
        fontFamily: "'Cinzel', serif",
        fontSize: '0.85rem',
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
        fontWeight: 700,
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        textDecoration: 'none',
        cursor: 'pointer',
        border: 'none',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">Order via WhatsApp</span>
    </a>
  );
};

export default FloatingCTA;
