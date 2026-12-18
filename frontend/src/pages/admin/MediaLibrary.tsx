import React, { useState, useEffect, useCallback } from 'react';
import { adminFetch } from '../../lib/adminAuth';
import { Trash2, RefreshCw, AlertCircle, Image as ImageIcon, Folder, Copy, CheckCircle } from 'lucide-react';

interface MediaFile {
  name: string;
  path: string;
  size: number;
  createdAt: string;
  url: string;
}

const FOLDERS = ['', 'hero', 'about', 'featured', 'general'];

const MediaLibrary: React.FC = () => {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [activeFolder, setActiveFolder] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const checkStatus = useCallback(async () => {
    try {
      const res = await adminFetch('/api/admin/media/status');
      if (res.ok) {
        const data = await res.json();
        setConfigured(data.configured);
      }
    } catch {
      setConfigured(false);
    }
  }, []);

  const fetchFiles = useCallback(async () => {
    setLoading(true);
    setStatus(null);
    try {
      const res = await adminFetch(`/api/admin/media/list?folder=${encodeURIComponent(activeFolder)}`);
      if (res.ok) {
        const data = await res.json();
        setFiles(data.files || []);
      } else {
        const err = await res.json();
        setStatus({ type: 'error', message: err.error || 'Failed to load media.' });
        setFiles([]);
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error while loading media.' });
      setFiles([]);
    } finally {
      setLoading(false);
    }
  }, [activeFolder]);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  useEffect(() => {
    if (configured) fetchFiles();
  }, [configured, fetchFiles]);

  const handleDelete = async (file: MediaFile) => {
    if (!window.confirm(`Delete "${file.name}" permanently from storage?`)) return;
    try {
      const res = await adminFetch('/api/admin/media', {
        method: 'DELETE',
        body: JSON.stringify({ path: file.path }),
      });
      if (res.ok) {
        setStatus({ type: 'success', message: `"${file.name}" deleted.` });
        setFiles((prev) => prev.filter((f) => f.path !== file.path));
      } else {
        const err = await res.json();
        setStatus({ type: 'error', message: err.error || 'Delete failed.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Network error.' });
    }
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2000);
    });
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // ── Not configured state ──
  if (configured === false) {
    return (
      <div style={{ color: '#ffffff' }}>
        <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '8px' }}>
          Media Library
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginBottom: '32px' }}>
          Upload and manage all shop images stored in Supabase Storage.
        </p>

        <div style={{
          border: '1px solid rgba(255, 193, 7, 0.2)',
          background: 'rgba(255, 193, 7, 0.06)',
          padding: '24px',
          maxWidth: '600px',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <AlertCircle size={20} style={{ color: '#f59e0b', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h3 style={{ margin: '0 0 8px 0', color: '#f59e0b', fontFamily: "'Cinzel', serif", fontSize: '1rem', textTransform: 'uppercase' }}>
                Supabase Storage Not Configured
              </h3>
              <p style={{ margin: '0 0 16px 0', color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                To enable image uploads, add the following variables to your backend <code style={{ color: '#f59e0b', background: 'rgba(255,255,255,0.08)', padding: '1px 6px' }}>.env</code> file and restart the server:
              </p>
              <pre style={{
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.06)',
                padding: '14px 16px',
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.85)',
                lineHeight: 1.7,
                overflowX: 'auto',
                margin: 0,
              }}>
{`SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-server-only-service-role-key
SUPABASE_STORAGE_BUCKET=shop-media`}
              </pre>
              <p style={{ margin: '14px 0 0 0', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
                You can still use URL-based images on each admin page while Supabase is being set up.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ color: '#ffffff' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', letterSpacing: '0.05em', textTransform: 'uppercase', margin: 0 }}>
            Media Library
            {loading && <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginLeft: '12px', fontWeight: 400, textTransform: 'none' }}>Loading...</span>}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', marginTop: '4px' }}>
            All images uploaded to Supabase Storage for this shop.
          </p>
        </div>
        <button
          onClick={fetchFiles}
          disabled={loading}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '9px 16px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#ffffff',
            fontSize: '0.8rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1,
          }}
        >
          <RefreshCw size={14} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
          Refresh
        </button>
      </div>

      {/* Status banner */}
      {status && (
        <div style={{
          background: status.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
          border: `1px solid ${status.type === 'success' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
          color: status.type === 'success' ? '#10b981' : '#ef4444',
          padding: '12px 16px',
          fontSize: '0.875rem',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          {status.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          {status.message}
        </div>
      )}

      {/* Folder tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '24px', flexWrap: 'wrap', gap: '4px' }}>
        {FOLDERS.map((folder) => (
          <button
            key={folder || 'all'}
            onClick={() => setActiveFolder(folder)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 16px',
              background: activeFolder === folder ? 'rgba(255,255,255,0.05)' : 'none',
              border: 'none',
              borderBottom: activeFolder === folder ? '2px solid #ffffff' : '2px solid transparent',
              color: activeFolder === folder ? '#ffffff' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              fontSize: '0.825rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontFamily: "'Cinzel', serif",
              transition: 'all 0.2s ease',
            }}
          >
            <Folder size={13} />
            {folder || 'All'}
          </button>
        ))}
      </div>

      {/* Media grid */}
      {files.length === 0 && !loading ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', border: '1px dashed rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.25)' }}>
          <ImageIcon size={36} style={{ marginBottom: '12px', opacity: 0.5 }} />
          <p style={{ margin: 0 }}>No images found in {activeFolder ? `"${activeFolder}"` : 'storage'}.</p>
          <p style={{ margin: '6px 0 0 0', fontSize: '0.8rem' }}>Upload images from the individual admin pages (Hero, About, Featured Drop).</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
          {files.map((file) => (
            <div
              key={file.path}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Image thumbnail */}
              <div style={{ height: '160px', overflow: 'hidden', background: 'rgba(0,0,0,0.3)', position: 'relative' }}>
                <img
                  src={file.url}
                  alt={file.name}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                />
              </div>

              {/* File info */}
              <div style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <p style={{
                  margin: 0,
                  fontSize: '0.8rem',
                  color: 'rgba(255,255,255,0.8)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  fontWeight: 600,
                }}>
                  {file.name}
                </p>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>
                  {file.size ? formatSize(file.size) : '—'}
                </p>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                  <button
                    onClick={() => handleCopy(file.url)}
                    title="Copy URL"
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      padding: '7px',
                      background: copiedUrl === file.url ? 'rgba(16,185,129,0.12)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${copiedUrl === file.url ? 'rgba(16,185,129,0.25)' : 'rgba(255,255,255,0.08)'}`,
                      color: copiedUrl === file.url ? '#10b981' : 'rgba(255,255,255,0.6)',
                      cursor: 'pointer',
                      fontSize: '0.75rem',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {copiedUrl === file.url ? <CheckCircle size={13} /> : <Copy size={13} />}
                    {copiedUrl === file.url ? 'Copied!' : 'Copy URL'}
                  </button>
                  <button
                    onClick={() => handleDelete(file)}
                    title="Delete"
                    style={{
                      padding: '7px 10px',
                      background: 'none',
                      border: '1px solid rgba(239,68,68,0.2)',
                      color: 'rgba(239,68,68,0.6)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.5)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(239,68,68,0.6)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)'; }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default MediaLibrary;
