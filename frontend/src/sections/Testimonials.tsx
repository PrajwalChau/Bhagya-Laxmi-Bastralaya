import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { useGlitchText } from '../hooks/useGlitchText';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useShopConfig } from '../hooks/useShopConfig';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Testimonials: React.FC = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { config } = useShopConfig();
  useGlitchText(headingRef);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (sectionRef.current) o.observe(sectionRef.current);
    return () => o.disconnect();
  }, []);
  if (!config?.testimonials?.length) return null;
  const { colors, testimonials, testimonialsTitle } = config;
  return (
    <section id="testimonials" ref={sectionRef} style={{ background: colors.light, padding: 'clamp(80px, 10vw, 120px) clamp(20px, 5vw, 80px)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 ref={headingRef} style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(2rem, 5vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.04em', color: colors.dark, margin: '0 0 48px 0', textAlign: 'center' }}>
          {testimonialsTitle || 'WHAT OUR GUESTS SAY'}
        </h2>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.6s ease' }}>
          <Swiper modules={[Pagination, Navigation]} spaceBetween={24} slidesPerView={1} pagination={{ clickable: true, bulletClass: 'swiper-pagination-bullet custom-bullet', bulletActiveClass: 'swiper-pagination-bullet-active custom-bullet-active' }} navigation={{ prevEl: '.testimonial-prev', nextEl: '.testimonial-next' }} loop={testimonials.length >= 6} breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div style={{ border: `1px solid ${colors.dark}26`, padding: '32px', textAlign: 'center', height: '100%', background: colors.light }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '4px' }}>
                    {[...Array(5)].map((_, j) => <Star key={j} size={20} fill={colors.accent} color={colors.accent} />)}
                  </div>
                  <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '1.125rem', fontStyle: 'italic', color: colors.dark, lineHeight: 1.6, marginTop: '16px' }}>"{t.quote}"</p>
                  <p style={{ fontFamily: "'Cinzel', serif", fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: colors.dark, marginTop: '20px' }}>{t.name}</p>
                  {t.location && <p style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.75rem', color: colors.textDark, marginTop: '4px' }}>{t.location}</p>}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '24px' }}>
            {['testimonial-prev', 'testimonial-next'].map((cls, i) => (
              <button key={cls} className={cls} style={{ width: '40px', height: '40px', borderRadius: '50%', border: `1px solid ${colors.dark}`, background: 'none', color: colors.dark, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.background = colors.dark; e.currentTarget.style.color = colors.light; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = colors.dark; }}>
                {i === 0 ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`.custom-bullet{width:10px;height:10px;border-radius:50%;background:${colors.textDark};display:inline-block;margin:0 4px;cursor:pointer;transition:background .3s}.custom-bullet-active{background:${colors.primary}!important}.swiper-pagination{position:relative;margin-top:20px}`}</style>
    </section>
  );
};
export default Testimonials;
