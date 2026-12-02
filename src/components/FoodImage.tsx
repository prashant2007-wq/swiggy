import React, { useState } from 'react';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF3E8"/>
          <stop offset="100%" stop-color="#FFE0C2"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)"/>
      <circle cx="200" cy="140" r="46" fill="#FC8019" opacity="0.2"/>
      <text x="200" y="152" font-size="38" text-anchor="middle">🍽️</text>
      <text x="200" y="210" font-family="sans-serif" font-size="14" font-weight="600" fill="#FC8019" text-anchor="middle">Swiggy Pool Fresh</text>
    </svg>`
  );

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  className = '',
  eager = false,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#FFF3E8] dark:bg-[#2A2E3F] ${className}`}>
      {!loaded && !error && (
        <div className="skeleton-shimmer absolute inset-0" aria-hidden="true" />
      )}
      <img
        src={error ? FALLBACK_SVG : src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setError(true);
          setLoaded(true);
        }}
        className={`h-full w-full object-cover transition-all duration-500 ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      />
    </div>
  );
};
