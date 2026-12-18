import React, { useState, useRef, useCallback } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Loader, Image as ImageIcon, Link } from 'lucide-react';
import { getToken } from '../../lib/adminAuth';
import { API_BASE } from '../../hooks/useShopConfig';

interface ImageUploadProps {
  /** Current image URL (to preview) */
  currentUrl?: string | null;
  /** Config section folder for Supabase Storage path prefix (e.g. "hero", "about") */
  section: string;
  /** The shopConfig key that will be updated on the backend (e.g. "heroImage") */
  configKey?: string;
  /** Label shown above the uploader */
  label?: string;
  /** Called after a successful upload with the new public URL */
  onUploaded?: (url: string) => void;
  /** Called when user clicks "remove" */
  onRemoved?: () => void;
}

type UploadState = 'idle' | 'uploading' | 'success' | 'error';

const MAX_SIZE_MB = 5;
const ACCEPTED_TYPES = 'image/jpeg,image/png,image/webp,image/gif,image/svg+xml';

const compressImageFile = async (file: File): Promise<File> => {
  if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') {
    return file;
  }

  const imageUrl = URL.createObjectURL(file);

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image could not be processed.'));
      img.src = imageUrl;
    });

    const maxDimension = 1600;
    const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));

    const context = canvas.getContext('2d');
    if (!context) return file;

    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const targetType = file.type === 'image/png' ? 'image/jpeg' : 'image/webp';
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((result) => {
        if (!result) {
          reject(new Error('Could not compress the image.'));
          return;
        }
        resolve(result);
      }, targetType, 0.82);
    });

    return new File(
      [blob],
      file.name.replace(/\.[^.]+$/, targetType === 'image/jpeg' ? '.jpg' : '.webp'),
      { type: targetType, lastModified: Date.now() }
    );
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
};

export const ImageUpload: React.FC<ImageUploadProps> = ({
  currentUrl,
  section,
  configKey,
  label = 'Image',
  onUploaded,
  onRemoved,
}) => {
  const [uploadState, setUploadState] = useState<UploadState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentUrl || null);
  const [dragOver, setDragOver] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlValue, setUrlValue] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file: File) => {
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setErrorMsg(`File too large. Maximum size is ${MAX_SIZE_MB} MB.`);
      setUploadState('error');
      return;
    }
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Only image files are accepted (JPEG, PNG, WebP, GIF, SVG).');
      setUploadState('error');
      return;
    }

    const optimizedFile = await compressImageFile(file);
    const deliveryFile = optimizedFile.size > file.size ? file : optimizedFile;

    const localPreview = URL.createObjectURL(deliveryFile);
    setPreviewUrl(localPreview);
    setUploadState('uploading');
    setErrorMsg('');

    try {
      const token = getToken();
      const formData = new FormData();
      formData.append('file', deliveryFile);
      formData.append('section', section);
      if (configKey) formData.append('configKey', configKey);

      const res = await fetch(`${API_BASE}/api/admin/media/upload`, {
        method: 'POST',
        headers: { Authorization: token ? `Bearer ${token}` : '' },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Upload failed (HTTP ${res.status})`);
      }

      URL.revokeObjectURL(localPreview);
      setPreviewUrl(data.url);
      setUploadState('success');
      onUploaded?.(data.url);
    } catch (err: unknown) {
      setPreviewUrl(currentUrl || null);
      setUploadState('error');
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed. Check Supabase configuration.');
    }
  }, [section, configKey, currentUrl, onUploaded]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleUrlSave = async () => {
    if (!urlValue.trim()) return;
    const url = urlValue.trim();

    if (configKey) {
      try {
        const token = getToken();
        await fetch(`${API_BASE}/api/admin/config/section`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: token ? `Bearer ${token}` : '',
          },
          body: JSON.stringify({ section: configKey, data: url }),
        });
      } catch {
        // non-blocking
      }
    }

    setPreviewUrl(url);
    setShowUrlInput(false);
    setUrlValue('');
    setUploadState('success');
    onUploaded?.(url);
  };

  const inputStyle: React.CSSProperties = {
    padding: '10px 12px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#ffffff',
    outline: 'none',
    flex: 1,
    fontSize: '0.875rem',
    fontFamily: 'inherit',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* Label */}
      <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.6)' }}>
        {label}
      </label>

      {/* Current Image Preview */}
      {previewUrl && (
        <div style={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}>
          <img
            src={previewUrl}
            alt={label}
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              maxHeight: '220px',
              objectFit: 'cover',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'block',
            }}
          />
          <button
            type="button"
            onClick={() => {
              setPreviewUrl(null);
              setUploadState('idle');
              onRemoved?.();
            }}
            title="Remove image"
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              background: 'rgba(0,0,0,0.7)',
              border: 'none',
              color: '#ffffff',
              width: '28px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              borderRadius: '2px',
            }}
          >
            <X size={14} />
          </button>
          {uploadState === 'uploading' && (
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              color: '#ffffff',
              fontSize: '0.875rem',
            }}>
              <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} />
              Uploading...
            </div>
          )}
        </div>
      )}

      {/* Drop zone (only shown when no preview or in idle state) */}
      {(!previewUrl || uploadState === 'idle') && !previewUrl && (
        <div
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          style={{
            border: `2px dashed ${dragOver ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.1)'}`,
            background: dragOver ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.01)',
            padding: '32px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <ImageIcon size={28} style={{ color: 'rgba(255,255,255,0.3)' }} />
          <div>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', fontWeight: 600 }}>
              Drop image here or click to browse
            </p>
            <p style={{ margin: '4px 0 0 0', color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>
              JPEG, PNG, WebP, GIF, SVG • Max {MAX_SIZE_MB} MB
            </p>
          </div>
        </div>
      )}

      {/* Action buttons row */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploadState === 'uploading'}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            background: previewUrl ? 'rgba(255,255,255,0.06)' : '#ffffff',
            color: previewUrl ? '#ffffff' : '#000000',
            border: previewUrl ? '1px solid rgba(255,255,255,0.1)' : 'none',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: uploadState === 'uploading' ? 'not-allowed' : 'pointer',
            fontFamily: "'Cinzel', serif",
            letterSpacing: '0.04em',
            opacity: uploadState === 'uploading' ? 0.6 : 1,
          }}
        >
          <Upload size={14} />
          {previewUrl ? 'Replace' : 'Upload Image'}
        </button>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.6)',
            fontSize: '0.8rem',
            cursor: 'pointer',
          }}
        >
          <Link size={14} />
          Use URL
        </button>
      </div>

      {/* URL input panel */}
      {showUrlInput && (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            style={inputStyle}
          />
          <button
            type="button"
            onClick={handleUrlSave}
            style={{
              padding: '10px 16px',
              background: '#ffffff',
              color: '#000000',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.8rem',
              fontFamily: "'Cinzel', serif",
              whiteSpace: 'nowrap',
            }}
          >
            Set URL
          </button>
        </div>
      )}

      {/* Status messages */}
      {uploadState === 'success' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontSize: '0.8rem' }}>
          <CheckCircle size={14} />
          Image saved successfully.
        </div>
      )}
      {uploadState === 'error' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', fontSize: '0.8rem' }}>
          <AlertCircle size={14} />
          {errorMsg || 'Upload failed.'}
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileRef}
        type="file"
        accept={ACCEPTED_TYPES}
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />

      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default ImageUpload;
