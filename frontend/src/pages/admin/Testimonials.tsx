import React, { useState, useEffect } from 'react';
import { adminFetch, saveSection } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';
import { Plus, Edit2, Trash2, Save, X, AlertCircle, CheckCircle } from 'lucide-react';

interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [title, setTitle] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Form states (Add/Edit)
  const [showForm, setShowForm] = useState(false);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [quote, setQuote] = useState('');
  const [name, setName] = useState('');
  const [loc, setLoc] = useState('');

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/config');
      if (res.ok) {
        const data = await res.json();
        setTestimonials(data.testimonials || []);
        setTitle(data.testimonialsTitle || '');
      }
    } catch {
      setStatus({ type: 'error', message: 'Failed to fetch testimonials.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleTitleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const ok = await saveSection('testimonialsTitle', title.trim());
      if (ok) {
        setStatus({ type: 'success', message: 'Testimonial title updated!' });
        invalidateConfig();
      } else {
        setStatus({ type: 'error', message: 'Failed to update testimonial title.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    }
  };

  const handleOpenAdd = () => {
    setEditingIdx(null);
    setQuote('');
    setName('');
    setLoc('');
    setShowForm(true);
  };

  const handleOpenEdit = (idx: number, item: Testimonial) => {
    setEditingIdx(idx);
    setQuote(item.quote);
    setName(item.name);
    setLoc(item.location);
    setShowForm(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quote.trim() || !name.trim()) return;

    const payload = {
      quote: quote.trim(),
      name: name.trim(),
      location: loc.trim(),
    };

    try {
      let res;
      if (editingIdx === null) {
        res = await adminFetch('/api/admin/testimonials', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      } else {
        res = await adminFetch(`/api/admin/testimonials/${editingIdx}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
      }

      if (res.ok) {
        setStatus({
          type: 'success',
          message: editingIdx === null ? 'Review added!' : 'Review updated!',
        });
        setShowForm(false);
        invalidateConfig();
        fetchTestimonials();
      } else {
        setStatus({ type: 'error', message: 'Failed to save review.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    }
  };

  const handleDelete = async (idx: number) => {
    if (!window.confirm('Delete this testimonial?')) return;

    try {
      const res = await adminFetch(`/api/admin/testimonials/${idx}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setStatus({ type: 'success', message: 'Review deleted.' });
        invalidateConfig();
        fetchTestimonials();
      } else {
        setStatus({ type: 'error', message: 'Failed to delete review.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    }
  };

  return (
    <div style={{ color: '#ffffff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.05em', textTransform: 'uppercase', margin: 0 }}>
            Testimonials & Reviews
            {loading && <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginLeft: '12px', fontWeight: 400, textTransform: 'none' }}>Syncing...</span>}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginTop: '4px' }}>
            Manage customer feedback, ratings, and social proof.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          style={{
            padding: '10px 16px',
            background: '#ffffff',
            color: '#000000',
            border: 'none',
            fontSize: '0.85rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: "'Cinzel', serif",
          }}
        >
          <Plus size={16} />
          Add Review
        </button>
      </div>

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

      {/* Testimonials section Title */}
      <form
        onSubmit={handleTitleSubmit}
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.05)',
          padding: '20px',
          marginBottom: '32px',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-end',
          maxWidth: '600px',
        }}
      >
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Section Title Heading</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. WHAT OUR CUSTOMERS SAY"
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
          style={{
            padding: '10px 20px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#ffffff',
            fontFamily: "'Cinzel', serif",
            cursor: 'pointer',
          }}
        >
          Update Heading
        </button>
      </form>

      {/* Testimonial Form (Drawer/Card) */}
      {showForm ? (
        <form
          onSubmit={handleFormSubmit}
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            padding: '24px',
            maxWidth: '600px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            marginBottom: '32px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontFamily: "'Cinzel', serif", margin: 0, textTransform: 'uppercase', fontSize: '1.15rem' }}>
              {editingIdx === null ? 'Add Testimonial' : 'Edit Testimonial'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Customer Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aayush Shrestha"
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Location / Tag (Optional)</label>
            <input
              type="text"
              value={loc}
              onChange={(e) => setLoc(e.target.value)}
              placeholder="e.g. Kathmandu"
              style={{
                padding: '10px 12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Quote / Review Text</label>
            <textarea
              rows={4}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Enter customer feedback..."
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

          <button
            type="submit"
            style={{
              padding: '12px',
              background: '#ffffff',
              color: '#000000',
              border: 'none',
              fontFamily: "'Cinzel', serif",
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <Save size={16} />
            {editingIdx === null ? 'Add Testimonial' : 'Save Testimonial'}
          </button>
        </form>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '220px',
              }}
            >
              <div>
                <p style={{ margin: 0, fontSize: '0.925rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  "{t.quote}"
                </p>
                <div style={{ marginTop: '14px' }}>
                  <h5 style={{ margin: 0, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#ffffff', fontWeight: 600 }}>
                    {t.name}
                  </h5>
                  {t.location && (
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>
                      {t.location}
                    </span>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px', marginTop: '12px' }}>
                <button
                  onClick={() => handleOpenEdit(index, t)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.5)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.8rem',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                >
                  <Edit2 size={14} />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(239, 68, 68, 0.6)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.8rem',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ef4444')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(239, 68, 68, 0.6)')}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          ))}
          {testimonials.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'rgba(255,255,255,0.3)', border: '1px dashed rgba(255,255,255,0.1)' }}>
              No reviews yet. Click "Add Review" to create one.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Testimonials;
