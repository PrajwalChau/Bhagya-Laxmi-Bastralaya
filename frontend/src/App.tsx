import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Menu from './sections/Menu';
import DailySpecial from './sections/DailySpecial';
import About from './sections/About';
import Location from './sections/Location';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import FloatingCTA from './sections/FloatingCTA';
import TharuLehengaShowcase from './sections/TharuLehengaShowcase';
import { useShopConfig } from './hooks/useShopConfig';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import { CartProvider } from './lib/cart';

const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

function AdminSuspenseFallback() {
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
          width: '36px',
          height: '36px',
          border: '2px solid rgba(255, 255, 255, 0.1)',
          borderTop: '2px solid #ffffff',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 16px auto'
        }} />
        <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem', letterSpacing: '0.05em' }}>
          Loading portal...
        </p>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}

function ShopPage() {
  const { config } = useShopConfig();

  useEffect(() => {
    if (config?.seo) {
      document.title = config.seo.title || config.shopName;
      const setMeta = (sel: string, attr: string, val: string, content: string) => {
        let el = document.querySelector(sel) as HTMLMetaElement | null;
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute(attr, val);
          document.head.appendChild(el);
        }
        el.setAttribute('content', content);
      };
      if (config.seo.description) setMeta('meta[name="description"]', 'name', 'description', config.seo.description);
      if (config.seo.keywords) setMeta('meta[name="keywords"]', 'name', 'keywords', config.seo.keywords);
      if (config.seo.ogTitle) setMeta('meta[property="og:title"]', 'property', 'og:title', config.seo.ogTitle);
      if (config.seo.ogDescription) setMeta('meta[property="og:description"]', 'property', 'og:description', config.seo.ogDescription);
    }
  }, [config]);

  return (
    <div style={{ overflowX: 'clip', width: '100%', maxWidth: '100%' }}>
      <Navigation />
      <Hero />
      <TharuLehengaShowcase showcase={config?.tharuLehenga} accent={config?.colors.primary} />
      <Menu />
      <DailySpecial />
      <About />
      <Location />
      <Testimonials />
      <Contact />
      <FloatingCTA />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<ShopPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:productId" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<AdminSuspenseFallback />}>
              <AdminLogin />
            </Suspense>
          }
        />
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<AdminSuspenseFallback />}>
              <AdminDashboard />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
