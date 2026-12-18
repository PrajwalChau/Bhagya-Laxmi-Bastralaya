import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, LoaderCircle } from 'lucide-react';

interface ShowcaseConfig {
  enabled?: boolean;
  videoUrl?: string | null;
  musicUrl?: string | null;
  posterUrl?: string | null;
  heightVh?: number;
}

interface Props {
  showcase?: ShowcaseConfig;
  accent?: string;
}

const TharuLehengaShowcase: React.FC<Props> = ({ showcase, accent = '#C77B46' }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const frameRef = useRef<number | null>(null);
  const seekingRef = useRef(false);
  const activeRef = useRef(false);
  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('tharu-showcase-sound') === 'on');
  const soundEnabledRef = useRef(soundEnabled);

  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [active, setActive] = useState(false);

  const fadeAudio = (play: boolean) => {
    const audio = audioRef.current;
    if (!audio) return;

    let volume = audio.volume;
    const change = 0.045;
    const timer = window.setInterval(() => {
      if (play) {
        volume = Math.min(1, volume + change);
        audio.volume = volume;
        if (volume >= 1) window.clearInterval(timer);
      } else {
        volume = Math.max(0, volume - change);
        audio.volume = volume;
        if (volume <= 0) {
          window.clearInterval(timer);
          audio.pause();
        }
      }
    }, 25);

    if (play) audio.play().catch(() => undefined);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || !showcase?.enabled || !showcase.videoUrl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const seekToProgress = (progress: number) => {
      if (!video.duration || !Number.isFinite(video.duration) || seekingRef.current) return;
      const target = Math.min(Math.max(progress, 0), 1) * video.duration;
      if (Math.abs(video.currentTime - target) < 0.035) return;
      seekingRef.current = true;
      try {
        video.currentTime = target;
      } catch {
        seekingRef.current = false;
      }
    };

    const updateFromScroll = () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const sectionHeight = rect.height;
        const travel = Math.max(sectionHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(-rect.top / travel, 0), 1);
        seekToProgress(progress);
        frameRef.current = null;
      });
    };

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      activeRef.current = entry.isIntersecting;
      setActive(entry.isIntersecting);
      video.preload = entry.isIntersecting ? 'auto' : 'metadata';
      if (entry.isIntersecting && reducedMotion) {
        video.controls = true;
      }
      if (!entry.isIntersecting) fadeAudio(false);
      else if (soundEnabledRef.current) fadeAudio(true);
    }, { rootMargin: '20% 0px', threshold: 0.05 });

    observer.observe(section);
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll);

    updateFromScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateFromScroll);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [showcase?.enabled, showcase?.videoUrl]);

  const toggleSound = async () => {
    const next = !soundEnabledRef.current;
    soundEnabledRef.current = next;
    setSoundEnabled(next);
    localStorage.setItem('tharu-showcase-sound', next ? 'on' : 'off');

    if (next && activeRef.current) {
      await audioRef.current?.play().catch(() => undefined);
      fadeAudio(true);
    } else {
      fadeAudio(false);
    }
  };

  if (!showcase?.enabled || !showcase.videoUrl) return null;

  const heightVh = Math.min(Math.max(showcase.heightVh || 250, 220), 300);

  return (
    <section
      ref={sectionRef}
      id="tharu-heritage"
      aria-label="Tharu Lehenga heritage presentation"
      style={{ height: `${heightVh}vh`, minHeight: '220vh', position: 'relative', background: '#F4EDE2' }}
    >
      <div style={{ position: 'sticky', top: 0, height: '100vh', minHeight: '600px', overflow: 'hidden', background: '#F4EDE2' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          {showcase.posterUrl && !ready && (
            <img src={showcase.posterUrl} alt="" aria-hidden="true" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', filter: 'saturate(0.92)' }} />
          )}
          <video
            ref={videoRef}
            src={showcase.videoUrl}
            poster={showcase.posterUrl || undefined}
            muted
            playsInline
            preload="metadata"
            onLoadedMetadata={() => setReady(true)}
            onCanPlay={() => setReady(true)}
            onSeeked={() => { seekingRef.current = false; }}
            onError={() => setError(true)}
            style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', background: '#F4EDE2', display: 'block' }}
          />
          {showcase.musicUrl && <audio ref={audioRef} src={showcase.musicUrl} preload="metadata" loop />}
        </div>

        <div style={{ position: 'absolute', zIndex: 3, left: 'clamp(20px, 5vw, 72px)', top: 'clamp(24px, 8vh, 72px)', maxWidth: '420px', color: '#241A14', pointerEvents: 'none' }}>
          <p style={{ margin: '0 0 10px', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.24em', textTransform: 'uppercase', color: accent }}>BHAGYA LAXMI BASTRALAYA</p>
          <h2 style={{ margin: 0, fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 5vw, 4.6rem)', lineHeight: 0.98, letterSpacing: '-0.02em', textWrap: 'balance' }}>The Art of<br />Tharu Heritage</h2>
          <p style={{ marginTop: '16px', maxWidth: '340px', fontFamily: "'Nunito Sans', sans-serif", lineHeight: 1.7, fontSize: 'clamp(0.85rem, 1.2vw, 1rem)', color: 'rgba(36,26,20,0.72)' }}>A traditional lehanga presented through movement, rhythm, and rooted Tharu craft.</p>
        </div>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundEnabled ? 'Mute heritage soundtrack' : 'Play heritage soundtrack'}
          aria-pressed={soundEnabled}
          style={{ position: 'absolute', zIndex: 5, right: 'clamp(16px, 3vw, 32px)', bottom: 'clamp(16px, 3vw, 32px)', width: '52px', height: '52px', borderRadius: '50%', border: '1px solid rgba(36,26,20,0.16)', background: 'rgba(244,237,226,0.86)', backdropFilter: 'blur(12px)', color: '#241A14', display: 'grid', placeItems: 'center', cursor: 'pointer', boxShadow: '0 10px 30px rgba(36,26,20,0.10)' }}
        >
          {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>

        {active && !ready && !error && (
          <div style={{ position: 'absolute', zIndex: 4, inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none', color: accent }}><LoaderCircle size={28} style={{ animation: 'spin 1s linear infinite' }} /></div>
        )}
        {error && (
          <div style={{ position: 'absolute', zIndex: 4, left: '50%', bottom: '72px', transform: 'translateX(-50%)', background: 'rgba(244,237,226,0.92)', padding: '10px 14px', fontSize: '0.8rem', color: '#241A14' }}>This video could not be loaded.</div>
        )}

        <div style={{ position: 'absolute', zIndex: 3, left: '50%', bottom: '24px', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '7px', color: 'rgba(36,26,20,0.56)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
          Scroll
          <span style={{ width: '1px', height: '24px', background: 'rgba(36,26,20,0.34)', transformOrigin: 'top', animation: 'scrollLine 1.8s ease-in-out infinite' }} />
        </div>
      </div>
      <style>{`@keyframes scrollLine { 0%,100% { transform: scaleY(.35); opacity:.45 } 50% { transform: scaleY(1); opacity:1 } } @keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </section>
  );
};

export default TharuLehengaShowcase;
