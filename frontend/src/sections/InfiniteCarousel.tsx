import React from 'react';
import { useShopConfig } from '../hooks/useShopConfig';

const InfiniteCarousel: React.FC = () => {
  const { config } = useShopConfig();

  if (!config) return null;
  const images = config.carouselImages || [];

  if (images.length === 0) return null;

  return (
    <div className="carousel-wrapper">
      <div className="carousel-container">
        <div className="carousel-row row-1">
          {[...images, ...images].map((src, i) => (
            <img key={`r1-${i}`} src={src} alt={`Carousel item ${(i % images.length) + 1}`} loading="lazy" />
          ))}
        </div>
        <div className="carousel-row row-2">
          {[...images, ...images].map((src, i) => (
            <img key={`r2-${i}`} src={src} alt={`Carousel item ${(i % images.length) + 1}`} loading="lazy" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteCarousel;
