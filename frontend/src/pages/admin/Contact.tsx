import React, { useState } from 'react';
import { type ShopConfig } from '../../hooks/useShopConfig';
import { saveSection } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';

interface ContactProps {
  config: ShopConfig;
}

const Contact: React.FC<ContactProps> = ({ config }) => {
  const [phone, setPhone] = useState(config.phone || '');
  const [whatsapp, setWhatsapp] = useState(config.whatsapp || '');
  const [whatsappMessage, setWhatsappMessage] = useState(config.whatsappMessage || '');
  const [email, setEmail] = useState(config.email || '');
  const [footerNote, setFooterNote] = useState(config.footerNote || '');

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const ok1 = await saveSection('phone', phone.trim());
      const ok2 = await saveSection('whatsapp', whatsapp.trim());
      const ok3 = await saveSection('whatsappMessage', whatsappMessage.trim());
      const ok4 = await saveSection('email', email.trim());
      const ok5 = await saveSection('footerNote', footerNote.trim());

      if (ok1 && ok2 && ok3 && ok4 && ok5) {
        setStatus({ type: 'success', message: 'Contact details and footer updated!' });
        invalidateConfig();
      } else {
        setStatus({ type: 'error', message: 'Failed to update contact info.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ color: '#ffffff' }}>
      <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.05em', marginBottom: '8px', textTransform: 'uppercase' }}>
        Contact Channels & Footer
      </h2>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '24px' }}>
        Configure how shoppers reach you and the note displayed in the footer.
      </p>

      {status && (
        <div
          style={{
            background: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            border: `1px solid ${status.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
            color: status.type === 'success' ? '#10b981' : '#ef4444',
            padding: '12px 16px',
            fontSize: '0.875rem',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px' }}>
        {/* Phone */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Phone Number</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. +977 9801234567"
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
            }}
          />
        </div>

        {/* WhatsApp */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>WhatsApp Number (with country code)</label>
          <input
            type="text"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="e.g. 9779801234567"
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
            }}
          />
        </div>

        {/* WhatsApp Message */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>WhatsApp Greeting Message Template</label>
          <textarea
            rows={2}
            value={whatsappMessage}
            onChange={(e) => setWhatsappMessage(e.target.value)}
            placeholder="Add a customer message for Bhagya Laxmi Bastralaya"
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
              resize: 'vertical',
              fontFamily: 'inherit',
            }}
          />
        </div>

        {/* Email */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter the verified store email"
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
            }}
          />
        </div>

        {/* Footer Note */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Footer Note / Slogan</label>
          <input
            type="text"
            value={footerNote}
            onChange={(e) => setFooterNote(e.target.value)}
            placeholder="e.g. Designed in Kathmandu. Crafted for the streets."
            style={{
              padding: '10px 12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              outline: 'none',
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '12px 24px',
            background: '#ffffff',
            color: '#000000',
            border: 'none',
            fontFamily: "'Cinzel', serif",
            fontWeight: 700,
            fontSize: '0.85rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.3s ease',
            alignSelf: 'flex-start',
            marginTop: '8px',
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.background = '#e6e6e6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#ffffff';
          }}
        >
          <Save size={16} />
          {loading ? 'Saving...' : 'Save Contact Details'}
        </button>
      </form>
    </div>
  );
};

export default Contact;
