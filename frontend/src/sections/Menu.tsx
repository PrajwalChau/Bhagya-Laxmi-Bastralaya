import React, { useState, useRef, useEffect } from 'react';
import { useGlitchText } from '../hooks/useGlitchText';
import { useShopConfig } from '../hooks/useShopConfig';

type CartItem = {
  name: string;
  price: number;
  quantity: number;
};

const Menu: React.FC = () => {
  const { config } = useShopConfig();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<Record<string, CartItem>>({});

  useGlitchText(headingRef);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  if (!config) return null;

  const { colors } = config;
  const categories = Object.keys(config.menuCategories || {});
  if (categories.length === 0) {
    return (
      <section id="menu" ref={sectionRef} style={{ background: colors.light, padding: 'clamp(80px, 10vw, 120px) clamp(20px, 5vw, 80px)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <h2 ref={headingRef} style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.04em', color: colors.dark, margin: 0 }}>
            {config.menuTitle || 'THE COLLECTION'}
          </h2>
          <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '1.05rem', color: colors.textDark, margin: '16px auto 28px', maxWidth: '560px', lineHeight: 1.7 }}>
            {config.menuSubtitle || 'Browse the current Bhagya Laxmi Bastralaya collection.'}
          </p>
          <a href="/products" className="liquid-glass-btn" style={{ background: colors.primary, color: '#fff' }}>
            <span className="content">Shop the collection</span>
          </a>
        </div>
      </section>
    );
  }
  const activeCategory = (selectedCategory && categories.includes(selectedCategory))
    ? selectedCategory
    : (categories[0] || '');
  const items = config.menuCategories[activeCategory] || [];
  const waLink = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(config.whatsappMessage)}`;

  const addToCart = (name: string, price: number) => {
    setCart((current) => {
      const next = { ...current };
      const existing = next[name];
      next[name] = existing ? { ...existing, quantity: existing.quantity + 1 } : { name, price, quantity: 1 };
      return next;
    });
  };

  const cartTotal = Object.values(cart).reduce((sum, item) => sum + item.quantity * item.price, 0);
  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
  const cartSummary = Object.values(cart).map((item) => `${item.name} x${item.quantity}`).join(', ');
  const cartWaLink = cartCount
    ? `${waLink}&text=${encodeURIComponent(`Hello, I want to order: ${cartSummary}. Total: NPR ${cartTotal}.`)} `
    : waLink;

  return (
    <section id="menu" ref={sectionRef} style={{ background: colors.light, padding: 'clamp(80px, 10vw, 120px) clamp(20px, 5vw, 80px)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 ref={headingRef} style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.04em', color: colors.dark, margin: 0 }}>
            {config.menuTitle}
          </h2>
          <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '1.125rem', color: colors.textDark, marginTop: '12px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.6s ease' }}>
            {config.menuSubtitle}
          </p>
        </div>

        <div style={{ display: 'flex', borderBottom: `2px solid ${colors.textDark}20`, overflowX: 'auto', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', marginBottom: '48px' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} style={{ fontFamily: "'Cinzel', serif", fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.06em', padding: '16px 24px', background: 'none', border: 'none', borderBottom: activeCategory === cat ? `3px solid ${colors.primary}` : '3px solid transparent', color: activeCategory === cat ? colors.primary : colors.textDark, fontWeight: activeCategory === cat ? 700 : 400, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.3s ease' }}>
              {cat}
            </button>
          ))}
        </div>

        {cartCount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', background: '#121212', color: '#fff', borderRadius: '14px', padding: '16px 20px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7 }}>
                Cart ({cartCount})
              </div>
              <div style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.95rem' }}>
                {cartSummary}
              </div>
            </div>
            <a href={cartWaLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: colors.primary, color: '#fff', textDecoration: 'none', padding: '10px 18px', borderRadius: '9999px', fontFamily: "'Cinzel', serif", letterSpacing: '0.06em', textTransform: 'uppercase', fontSize: '0.72rem' }}>
              Checkout • NPR {cartTotal}
            </a>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px' }}>
          {items.map((item, i) => {
            const orderLink = `${waLink}&text=${encodeURIComponent(`Hello, I want to order ${item.name} for NPR ${item.price}.`)}`;
            const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
              event.currentTarget.style.display = 'none';
            };

            return (
              <div key={i} style={{ border: `1px solid ${colors.textDark}26`, background: '#fff', overflow: 'hidden', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: `all 0.5s ease ${i * 0.07}s` }}>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    onError={handleImageError}
                    style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block', background: '#f2f2f2' }}
                  />
                )}
                {!item.image && (
                  <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f2f2f2', color: colors.dark, fontFamily: "'Cinzel', serif", textTransform: 'uppercase', letterSpacing: '0.08em', padding: '16px', textAlign: 'center' }}>
                    {item.name}
                  </div>
                )}
                <div style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                    <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: '1rem', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '0.04em', color: colors.dark, margin: 0 }}>{item.name}</h3>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1rem', fontWeight: 700, color: colors.primary, whiteSpace: 'nowrap' }}>{config.currency} {item.price}</span>
                  </div>
                  <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.875rem', color: colors.textDark, marginTop: '8px', lineHeight: 1.5 }}>{item.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '18px', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button type="button" onClick={() => addToCart(item.name, item.price)} style={{ border: 'none', background: colors.primary, color: '#fff', padding: '8px 12px', borderRadius: '9999px', fontFamily: "'Cinzel', serif", fontSize: '0.68rem', letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer' }}>
                        Add
                      </button>
                      <a href={orderLink} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', fontSize: '0.75rem', fontFamily: "'Cinzel', serif", textTransform: 'uppercase', letterSpacing: '0.06em', color: colors.primary, textDecoration: 'none', borderBottom: `1px solid ${colors.primary}`, paddingBottom: '2px' }}>
                        Order →
                      </a>
                    </div>
                    <span style={{ fontSize: '0.72rem', color: colors.textDark, opacity: 0.7 }}>WhatsApp</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Menu;
