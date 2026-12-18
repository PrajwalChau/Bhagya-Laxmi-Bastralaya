import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, User, LogOut, LayoutDashboard, Lock, Loader, AlertCircle, MoonStar, SunMedium, Eye, EyeOff } from 'lucide-react';
import { useShopConfig } from '../hooks/useShopConfig';
import { isLoggedIn, login, clearToken, getToken, getAuthRole, clearAuthRole, getStoredTheme, setStoredTheme } from '../lib/adminAuth';
import { useLocation, useNavigate } from 'react-router-dom';

const Navigation: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());
  const [role, setRole] = useState<'admin' | 'user'>(getAuthRole());
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(getStoredTheme());
  const [showPassword, setShowPassword] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { config } = useShopConfig();
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAuthOpen(false);
        setLoginError('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Sync theme state with storage
  useEffect(() => {
    setStoredTheme(theme);
  }, [theme]);

  if (!config) return null;

  const { colors } = config;
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const provider = username.toLowerCase().includes('admin') ? 'admin' : 'user';
      const success = await login(username, password, provider);
      if (success) {
        const nextRole = provider === 'admin' ? 'admin' : 'user';
        setRole(nextRole);
        setLoggedIn(true);
        setAuthOpen(false);
        setUsername('');
        setPassword('');
        if (nextRole === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setLoginError('Invalid username or password');
      }
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Connection error. Please try again.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    clearToken();
    clearAuthRole();
    setRole('user');
    setLoggedIn(false);
    setAuthOpen(false);
    navigate('/');
  };

  const getAdminUsername = (): string => {
    try {
      const token = getToken();
      if (!token) return 'Admin';
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.username || 'Admin';
    } catch {
      return 'Admin';
    }
  };

  const isAdminSession = role === 'admin' && !!getToken();

  const nightMode = theme === 'dark';
  const navBg = nightMode ? 'rgba(8, 11, 18, 0.9)' : 'rgba(250, 248, 244, 0.9)';
  const navText = nightMode ? colors.light : '#171510';
  const navBorder = nightMode ? 'rgba(255,255,255,0.12)' : 'rgba(23,21,16,0.12)';
  const panelBg = nightMode ? 'rgba(11, 14, 20, 0.96)' : 'rgba(255,255,255,0.96)';
  const panelText = nightMode ? '#f5f7fb' : '#171510';
  const panelMuted = nightMode ? 'rgba(255,255,255,0.45)' : 'rgba(23,21,16,0.55)';
  const panelInput = nightMode ? 'rgba(255,255,255,0.04)' : 'rgba(23,21,16,0.04)';
  const panelInputBorder = nightMode ? 'rgba(255,255,255,0.12)' : 'rgba(23,21,16,0.12)';

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: `linear-gradient(180deg, ${navBg} 0%, ${nightMode ? 'rgba(11, 15, 22, 0.82)' : 'rgba(248, 244, 239, 0.82)'} 100%)`,
      backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${navBorder}`,
      boxShadow: nightMode ? '0 12px 30px rgba(0,0,0,0.25)' : '0 10px 24px rgba(20,18,15,0.08)',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 clamp(20px, 4vw, 60px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        <a href="/" style={{ fontFamily: "'Cinzel', serif", fontSize: '1.25rem', color: navText, textDecoration: 'none', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {config.shopName}
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {config.navLinks.map(link => (
            <a key={link.href} href={location.pathname === '/' ? link.href : `/${link.href}`} style={{ fontFamily: "'Cinzel', serif", fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: navText, opacity: 0.8, textDecoration: 'none', transition: 'color 0.3s ease, opacity 0.3s ease' }}
              onMouseEnter={e => { e.currentTarget.style.color = colors.primary; e.currentTarget.style.opacity = '1'; }}
              onMouseLeave={e => { e.currentTarget.style.color = navText; e.currentTarget.style.opacity = '0.8'; }}>
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side: Order Now + Auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Dark mode toggle */}
          <button
            type="button"
            aria-label="Toggle dark mode"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={{
              background: nightMode ? 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))' : 'linear-gradient(135deg, rgba(17,24,39,0.08), rgba(17,24,39,0.02))',
              border: `1px solid ${navBorder}`,
              borderRadius: '9999px',
              color: navText,
              cursor: 'pointer',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: nightMode ? 'inset 0 1px 0 rgba(255,255,255,0.08)' : 'inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          >
            {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
          </button>

          <a href="/products" className="hidden md:inline-flex liquid-glass-btn" style={{ padding: '10px 24px', fontSize: '0.75rem' }}>
            <span className="content">Shop Now</span>
          </a>

          {/* Auth button */}
          <div ref={dropdownRef} style={{ position: 'relative' }}>
            <button
              onClick={() => { setAuthOpen(o => !o); setLoginError(''); }}
              title={loggedIn ? `Signed in as ${getAdminUsername()}` : 'Sign In'}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: loggedIn ? (nightMode ? 'rgba(255,255,255,0.08)' : 'rgba(23,21,16,0.06)') : 'transparent',
                border: `1px solid ${loggedIn ? (nightMode ? 'rgba(255,255,255,0.18)' : 'rgba(23,21,16,0.16)') : navBorder}`,
                borderRadius: '9999px',
                padding: loggedIn ? '7px 16px 7px 10px' : '7px 16px',
                color: navText,
                cursor: 'pointer',
                fontSize: '0.78rem',
                fontFamily: "'Cinzel', serif",
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = nightMode ? 'rgba(255,255,255,0.12)' : 'rgba(23,21,16,0.1)';
                e.currentTarget.style.borderColor = nightMode ? 'rgba(255,255,255,0.28)' : 'rgba(23,21,16,0.25)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = loggedIn ? (nightMode ? 'rgba(255,255,255,0.08)' : 'rgba(23,21,16,0.06)') : 'transparent';
                e.currentTarget.style.borderColor = loggedIn ? (nightMode ? 'rgba(255,255,255,0.18)' : 'rgba(23,21,16,0.16)') : navBorder;
              }}
            >
              <span style={{
                width: '26px', height: '26px', borderRadius: '50%',
                background: loggedIn ? colors.primary : (nightMode ? 'rgba(255,255,255,0.12)' : 'rgba(23,21,16,0.08)'),
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <User size={13} />
              </span>
              <span className="hidden md:inline">{loggedIn ? (isAdminSession ? getAdminUsername() : 'User') : 'Login'}</span>
            </button>

            {/* Dropdown panel */}
            {authOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 12px)', right: 0,
                width: loggedIn ? '240px' : '300px',
                background: panelBg,
                color: panelText,
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: `1px solid ${panelInputBorder}`,
                borderRadius: '18px',
                boxShadow: nightMode ? '0 24px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)' : '0 18px 40px rgba(15, 15, 19, 0.12)',
                overflow: 'hidden',
                animation: 'fadeSlideDown 0.2s ease',
              }}>
                <style>{`
                  @keyframes fadeSlideDown {
                    from { opacity: 0; transform: translateY(-8px); }
                    to   { opacity: 1; transform: translateY(0); }
                  }
                `}</style>

                {loggedIn ? (
                  /* ── Logged-in menu ── */
                  <div style={{ padding: '8px' }}>
                    <div style={{ padding: '12px 16px 10px', borderBottom: `1px solid ${panelInputBorder}`, marginBottom: '6px' }}>
                      <p style={{ margin: 0, fontSize: '0.7rem', color: panelMuted, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Signed in as</p>
                      <p style={{ margin: '2px 0 0', fontSize: '0.9rem', color: panelText, fontFamily: "'Cinzel', serif", fontWeight: 600 }}>{isAdminSession ? getAdminUsername() : 'General User'}</p>
                    </div>
                    {isAdminSession && (
                      <button
                        onClick={() => { setAuthOpen(false); navigate('/admin'); }}
                        style={{
                          width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '10px 14px', background: 'none', border: 'none',
                          color: panelText, cursor: 'pointer', borderRadius: '10px',
                          fontSize: '0.82rem', fontFamily: "'Nunito Sans', sans-serif",
                          transition: 'background 0.2s', textAlign: 'left',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = nightMode ? 'rgba(255,255,255,0.06)' : 'rgba(23,21,16,0.04)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'none'}
                      >
                        <LayoutDashboard size={15} style={{ opacity: 0.7 }} />
                        Admin Dashboard
                      </button>
                    )}
                    <button
                      onClick={handleLogout}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                        padding: '10px 14px', background: 'none', border: 'none',
                        color: '#f87171', cursor: 'pointer', borderRadius: '10px',
                        fontSize: '0.82rem', fontFamily: "'Nunito Sans', sans-serif",
                        transition: 'background 0.2s', textAlign: 'left',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(248, 113, 113, 0.08)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'none'}
                    >
                      <LogOut size={15} style={{ opacity: 0.8 }} />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  /* ── Login form ── */
                  <div style={{ padding: '24px 22px' }}>
                    <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                      <div style={{
                        width: '42px', height: '42px', borderRadius: '50%',
                        background: nightMode ? 'rgba(255,255,255,0.06)' : 'rgba(23,21,16,0.04)',
                        border: `1px solid ${panelInputBorder}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 12px',
                      }}>
                        <Lock size={18} style={{ color: panelMuted }} />
                      </div>
                      <h3 style={{ margin: 0, fontFamily: "'Cinzel', serif", fontSize: '1rem', color: panelText, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Member Sign In</h3>
                      <p style={{ margin: '4px 0 0', fontSize: '0.72rem', color: panelMuted, letterSpacing: '0.05em' }}>Admin logs go to portal; others stay on storefront</p>
                    </div>

                    {loginError && (
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                        color: '#f87171', padding: '9px 12px', borderRadius: '8px',
                        fontSize: '0.78rem', marginBottom: '16px',
                      }}>
                        <AlertCircle size={14} />
                        {loginError}
                      </div>
                    )}

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ position: 'relative' }}>
                        <User size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: panelMuted }} />
                        <input
                          type="text"
                          placeholder="Username"
                          value={username}
                          onChange={e => setUsername(e.target.value)}
                          required
                          autoComplete="username"
                          style={{
                            width: '100%', padding: '11px 12px 11px 36px',
                            background: panelInput,
                            border: `1px solid ${panelInputBorder}`,
                            borderRadius: '10px', color: panelText, fontSize: '0.85rem',
                            outline: 'none', boxSizing: 'border-box',
                            transition: 'border-color 0.2s, background 0.2s',
                          }}
                          onFocus={e => { e.target.style.borderColor = nightMode ? 'rgba(255,255,255,0.3)' : 'rgba(23,21,16,0.26)'; e.target.style.background = nightMode ? 'rgba(255,255,255,0.06)' : 'rgba(23,21,16,0.06)'; }}
                          onBlur={e => { e.target.style.borderColor = panelInputBorder; e.target.style.background = panelInput; }}
                        />
                      </div>

                      <div style={{ position: 'relative' }}>
                        <Lock size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: panelMuted }} />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Password"
                          value={password}
                          onChange={e => setPassword(e.target.value)}
                          required
                          autoComplete="current-password"
                          style={{
                            width: '100%', padding: '11px 40px 11px 36px',
                            background: panelInput,
                            border: `1px solid ${panelInputBorder}`,
                            borderRadius: '10px', color: panelText, fontSize: '0.85rem',
                            outline: 'none', boxSizing: 'border-box',
                            transition: 'border-color 0.2s, background 0.2s',
                          }}
                          onFocus={e => { e.target.style.borderColor = nightMode ? 'rgba(255,255,255,0.3)' : 'rgba(23,21,16,0.26)'; e.target.style.background = nightMode ? 'rgba(255,255,255,0.06)' : 'rgba(23,21,16,0.06)'; }}
                          onBlur={e => { e.target.style.borderColor = panelInputBorder; e.target.style.background = panelInput; }}
                        />
                        <button
                          type="button"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          onClick={() => setShowPassword(prev => !prev)}
                          style={{
                            position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)',
                            background: 'transparent', border: 'none', color: panelMuted, cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px',
                          }}
                        >
                          {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                      </div>

                      <button
                        type="submit"
                        disabled={loginLoading}
                        style={{
                          width: '100%', padding: '11px',
                          background: 'linear-gradient(135deg, #f8fafc 0%, #dfe7ff 100%)', color: '#111827',
                          border: 'none', borderRadius: '10px',
                          fontFamily: "'Cinzel', serif", fontWeight: 700,
                          fontSize: '0.78rem', letterSpacing: '0.08em',
                          textTransform: 'uppercase', cursor: loginLoading ? 'not-allowed' : 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                          opacity: loginLoading ? 0.7 : 1,
                          transition: 'all 0.25s ease', marginTop: '4px',
                          boxShadow: '0 12px 24px rgba(108, 117, 255, 0.18)',
                        }}
                        onMouseEnter={e => { if (!loginLoading) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 16px 28px rgba(108, 117, 255, 0.2)'; } }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(108, 117, 255, 0.18)'; }}
                      >
                        {loginLoading ? <><Loader size={13} className="animate-spin" /> Signing in…</> : 'Sign In'}
                      </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: '16px', marginBottom: 0, fontSize: '0.7rem', color: panelMuted, letterSpacing: '0.04em' }}>
                      Admin uses portal. Other users stay on the shop.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            style={{
              background: 'none',
              border: 'none',
              color: navText,
              cursor: 'pointer',
              padding: '8px',
              minWidth: '44px',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            className="md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ background: nightMode ? 'rgba(9, 12, 18, 0.98)' : 'rgba(248, 244, 239, 0.98)', borderTop: `1px solid ${navBorder}`, padding: '20px clamp(20px, 4vw, 60px)' }}>
          {config.navLinks.map(link => (
            <a key={link.href} href={location.pathname === '/' ? link.href : `/${link.href}`} onClick={() => setMobileOpen(false)} style={{ display: 'block', fontFamily: "'Cinzel', serif", fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: navText, textDecoration: 'none', padding: '12px 0', borderBottom: `1px solid ${navBorder}` }}>
              {link.label}
            </a>
          ))}
          <a href="/products" onClick={() => setMobileOpen(false)} style={{ display: 'inline-block', marginTop: '16px', background: colors.primary, color: '#fff', borderRadius: '9999px', padding: '12px 28px', fontFamily: "'Cinzel', serif", fontSize: '0.8rem', textTransform: 'uppercase', textDecoration: 'none' }}>
            Shop Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
