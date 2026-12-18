import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  Store, Palette, Package, Star, MapPin, 
  Phone, Search, Info, LogOut, ExternalLink, Menu, X
} from 'lucide-react';
import { isLoggedIn, clearToken, adminFetch } from '../lib/adminAuth';
import { useShopConfig } from '../hooks/useShopConfig';

// Sub-pages
import ShopInfo from './admin/ShopInfo';
import Theme from './admin/Theme';
import Products from './admin/Products';
import FeaturedItem from './admin/FeaturedItem';
import About from './admin/About';
import Location from './admin/Location';
import Testimonials from './admin/Testimonials';
import Contact from './admin/Contact';
import SEO from './admin/SEO';
import MediaLibrary from './admin/MediaLibrary';
import TharuShowcase from './admin/TharuShowcase';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { config, loading, error } = useShopConfig();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  // Authenticate first
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/admin/login');
      return;
    }

    // Verify token with backend
    adminFetch('/api/admin/verify')
      .then(res => {
        if (res.ok) {
          setAuthorized(true);
        } else {
          clearToken();
          navigate('/admin/login');
        }
        setAuthChecked(true);
      })
      .catch(() => {
        // network issue, assume authorized if token exists for resilience, or verify again later
        setAuthorized(true);
        setAuthChecked(true);
      });
  }, [navigate]);

  useEffect(() => {
    if (config) {
      document.title = `Admin Portal - ${config.shopName}`;
    }
  }, [config]);

  if (!authChecked || loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#0d0d0d',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Nunito Sans', sans-serif"
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '2px solid rgba(255, 255, 255, 0.1)',
            borderTop: '2px solid #ffffff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px auto'
          }} />
          <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.9rem', letterSpacing: '0.05em' }}>
            Loading dashboard...
          </p>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  if (!authorized) {
    return <Navigate to="/admin/login" replace />;
  }

  if (error || !config) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#0d0d0d',
        color: '#ef4444',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Nunito Sans', sans-serif",
        padding: '20px',
        textAlign: 'center'
      }}>
        <div>
          <h2 style={{ fontFamily: "'Cinzel', serif", marginBottom: '12px' }}>Database Connection Error</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '24px' }}>Could not load configuration from the API backend.</p>
          <button 
            onClick={() => window.location.reload()}
            style={{ padding: '10px 20px', background: '#ffffff', color: '#000000', border: 'none', cursor: 'pointer' }}
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    clearToken();
    navigate('/admin/login');
  };

  const menuItems = [
    { label: 'Shop Details', path: '/admin/info', icon: Store },
    { label: 'Theme Colors', path: '/admin/theme', icon: Palette },
    { label: 'Products & Categories', path: '/admin/products', icon: Package },
    { label: 'Featured Drop', path: '/admin/featured', icon: Star },
    { label: 'About Us', path: '/admin/about', icon: Info },
    { label: 'Location & Map', path: '/admin/location', icon: MapPin },
    { label: 'Testimonials', path: '/admin/testimonials', icon: Star },
    { label: 'Contact & Footer', path: '/admin/contact', icon: Phone },
    { label: 'SEO Settings', path: '/admin/seo', icon: Search },
    { label: 'Media Library', path: '/admin/media', icon: Package },
    { label: 'Tharu Showcase', path: '/admin/tharu-showcase', icon: Star },
  ];

  const currentPath = location.pathname;

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#0a0a0a',
      color: '#ffffff',
      fontFamily: "'Nunito Sans', sans-serif"
    }}>
      {/* HEADER */}
      <header style={{
        height: '70px',
        background: 'rgba(15, 15, 15, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              padding: 0
            }}
            className="md:hidden"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <span style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '1.25rem',
            letterSpacing: '0.1em',
            fontWeight: 700,
            textTransform: 'uppercase'
          }}>
            {config.shopName}
          </span>
          <span style={{
            fontSize: '0.75rem',
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '2px 8px',
            color: 'rgba(255, 255, 255, 0.6)',
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}>
            Admin
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a 
            href="/" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: 'rgba(255,255,255,0.6)',
              textDecoration: 'none',
              fontSize: '0.85rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
          >
            View Shop
            <ExternalLink size={14} />
          </a>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'none',
              border: 'none',
              color: '#ef4444',
              cursor: 'pointer',
              fontSize: '0.85rem',
              transition: 'opacity 0.3s ease',
              padding: '6px 12px',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        {/* SIDEBAR */}
        <aside 
          style={{
            width: '260px',
            background: 'rgba(15, 15, 15, 0.5)',
            borderRight: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px 12px',
            gap: '8px',
            position: 'fixed',
            top: '70px',
            bottom: 0,
            left: 0,
            zIndex: 40,
            transition: 'transform 0.3s ease',
            transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)'
          }}
          className="sidebar-responsive"
        >
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path || (item.path === '/admin/info' && currentPath === '/admin');
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  color: isActive ? '#ffffff' : 'rgba(255,255,255,0.5)',
                  background: isActive ? 'rgba(255,255,255,0.05)' : 'none',
                  borderLeft: isActive ? '3px solid #ffffff' : '3px solid transparent',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 600 : 400,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
                    e.currentTarget.style.background = 'none';
                  }
                }}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </aside>

        {/* MAIN CONTENT CONTAINER */}
        <main style={{
          flex: 1,
          padding: '40px 24px',
          marginLeft: '260px',
          minWidth: 0,
          background: '#080808'
        }}
        className="main-content-responsive"
        >
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <Routes>
              <Route path="/" element={<Navigate to="info" replace />} />
              <Route path="info" element={<ShopInfo config={config} />} />
              <Route path="theme" element={<Theme config={config} />} />
              <Route path="products" element={<Products />} />
              <Route path="featured" element={<FeaturedItem config={config} />} />
              <Route path="about" element={<About config={config} />} />
              <Route path="location" element={<Location config={config} />} />
              <Route path="testimonials" element={<Testimonials />} />
              <Route path="contact" element={<Contact config={config} />} />
              <Route path="seo" element={<SEO config={config} />} />
              <Route path="media" element={<MediaLibrary />} />
              <Route path="tharu-showcase" element={<TharuShowcase config={config} />} />
            </Routes>
          </div>
        </main>
      </div>

      {/* Embedded CSS for responsive overrides and global scrolling */}
      <style>{`
        @media (min-width: 768px) {
          .sidebar-responsive {
            transform: translateX(0) !important;
          }
          .md\\:hidden {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .main-content-responsive {
            margin-left: 0 !important;
            padding: 24px 16px !important;
          }
          .sidebar-responsive {
            background: #0d0d0d !important;
            width: 240px !important;
            box-shadow: 10px 0 30px rgba(0,0,0,0.5);
          }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
