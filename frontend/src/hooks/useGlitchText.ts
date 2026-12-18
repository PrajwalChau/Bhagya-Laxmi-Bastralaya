import { useEffect } from 'react';

const GLITCH_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-+=_~<>?/\u2668\u2726\u2727\u25CB\u25E6';

export function useGlitchText(elementRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const originalText = element.textContent || '';
    const chars = originalText.split('');

    let iteration = 0;
    let interval: ReturnType<typeof setInterval> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (interval) clearInterval(interval);
            iteration = 0;
            interval = setInterval(() => {
              element.textContent = chars
                .map((char, index) => {
                  if (char === ' ') return ' ';
                  if (index < iteration) return chars[index];
                  return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
                })
                .join('');

              if (iteration >= chars.length) {
                if (interval) clearInterval(interval);
              }

              iteration += 1 / 3;
            }, 30);
          }
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (interval) clearInterval(interval);
    };
  }, [elementRef]);
}
