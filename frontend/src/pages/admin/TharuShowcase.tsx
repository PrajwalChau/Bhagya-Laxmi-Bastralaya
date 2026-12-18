import React, { useRef, useState } from 'react';
import { CheckCircle, AlertCircle, Upload } from 'lucide-react';
import { type ShopConfig, API_BASE } from '../../hooks/useShopConfig';
import { saveSection, getToken } from '../../lib/adminAuth';
import { invalidateConfig } from '../../hooks/useShopConfig';

interface Props { config: ShopConfig }
interface ShowcaseDraft {
  enabled: boolean;
  videoUrl: string | null;
  musicUrl: string | null;
  posterUrl: string | null;
  heightVh: number;
}
type UploadKey = 'videoUrl' | 'musicUrl' | 'posterUrl';

interface UploadRowProps {
  label: string;
  keyName: UploadKey;
  targetName: string;
  accept: string;
  draft: ShowcaseDraft;
  setDraft: React.Dispatch<React.SetStateAction<ShowcaseDraft>>;
  upload: (file: File, key: UploadKey, targetName: string) => Promise<void>;
  inputStyle: React.CSSProperties;
}

const UploadRow: React.FC<UploadRowProps> = ({ label, keyName, targetName, accept, draft, setDraft, upload, inputStyle }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.1em', color: 'rgba(255,255,255,.6)' }}>{label}</label>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input ref={inputRef} type="file" accept={accept} style={{ display: 'none' }} onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file, keyName, targetName); }} />
        <button type="button" onClick={() => inputRef.current?.click()} style={{ minHeight: '44px', border: '1px solid rgba(255,255,255,.12)', background: 'rgba(255,255,255,.05)', color: '#fff', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><Upload size={16} /> Upload to Supabase</button>
      </div>
      <input value={draft[keyName] || ''} onChange={(event) => setDraft((previous) => ({ ...previous, [keyName]: event.target.value || null }))} placeholder="Or paste a public Supabase URL" style={inputStyle} />
    </div>
  );
};

const TharuShowcase: React.FC<Props> = ({ config }) => {
  const initial: ShowcaseDraft = config.tharuLehenga || { enabled: false, videoUrl: null, musicUrl: null, posterUrl: null, heightVh: 250 };
  const [draft, setDraft] = useState<ShowcaseDraft>(initial);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const upload = async (file: File, key: UploadKey, targetName: string) => {
    setLoading(true);
    setStatus(null);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('section', 'products/tharu-lehenga');
      form.append('targetName', targetName);
      const token = getToken();
      const res = await fetch(`${API_BASE}/api/admin/media/upload`, {
        method: 'POST', headers: { Authorization: token ? `Bearer ${token}` : '' }, body: form,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setDraft((prev) => ({ ...prev, [key]: data.url }));
      setStatus({ type: 'success', message: `${targetName} uploaded successfully.` });
    } catch (err) {
      setStatus({ type: 'error', message: err instanceof Error ? err.message : 'Upload failed.' });
    } finally {
      setLoading(false);
    }
  };

  const save = async () => {
    setLoading(true);
    const ok = await saveSection('tharuLehenga', draft);
    setLoading(false);
    if (ok) {
      invalidateConfig();
      setStatus({ type: 'success', message: 'Tharu showcase settings saved.' });
    } else setStatus({ type: 'error', message: 'Could not save showcase settings.' });
  };

  const inputStyle: React.CSSProperties = { width: '100%', padding: '12px 14px', background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.1)', color: '#fff', outline: 'none', boxSizing: 'border-box' };

  return (
    <div style={{ color: '#fff', maxWidth: '720px' }}>
      <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.5rem', textTransform: 'uppercase', marginBottom: '24px' }}>Tharu Lehenga Showcase</h2>
      {status && <div style={{ marginBottom: '20px', padding: '12px 14px', border: '1px solid rgba(255,255,255,.1)', color: status.type === 'success' ? '#10b981' : '#ef4444', display: 'flex', gap: '8px', alignItems: 'center' }}>{status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}{status.message}</div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '44px' }}><input type="checkbox" checked={draft.enabled} onChange={(e) => setDraft((prev) => ({ ...prev, enabled: e.target.checked }))} /> Enable scroll showcase</label>
        <UploadRow label="Scroll video — MP4 (silent, fast-start)" keyName="videoUrl" targetName="scroll-lehenga.mp4" accept="video/mp4" draft={draft} setDraft={setDraft} upload={upload} inputStyle={inputStyle} />
        <UploadRow label="Original soundtrack — MP3" keyName="musicUrl" targetName="tharu-music.mp3" accept="audio/mpeg,.mp3" draft={draft} setDraft={setDraft} upload={upload} inputStyle={inputStyle} />
        <UploadRow label="Poster image — WebP" keyName="posterUrl" targetName="poster.webp" accept="image/webp,image/jpeg,image/png" draft={draft} setDraft={setDraft} upload={upload} inputStyle={inputStyle} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}><label style={{ fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.1em', color: 'rgba(255,255,255,.6)' }}>Scroll section height (vh)</label><input type="number" min={220} max={300} value={draft.heightVh} onChange={(e) => setDraft((prev) => ({ ...prev, heightVh: Number(e.target.value) }))} style={inputStyle} /></div>
        <button type="button" disabled={loading} onClick={save} style={{ alignSelf: 'flex-start', minHeight: '44px', padding: '12px 20px', background: '#fff', color: '#111', border: 'none', fontWeight: 700, cursor: loading ? 'wait' : 'pointer' }}>Save Showcase</button>
      </div>
    </div>
  );
};

export default TharuShowcase;
