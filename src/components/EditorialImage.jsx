import { useState } from 'react';

/**
 * Editorial image frame with skeleton placeholder, portrait-safe framing,
 * and subtle scale-down settle once loaded.
 */
export default function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = '50% 18%',
  theme = 'dark',
  priority = false,
  hoverZoom = true,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${
        theme === 'parchment' ? 'bg-[#E7E1D4]' : 'bg-[#121216]'
      } ${className}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${theme === 'parchment' ? 'skeleton-light' : 'skeleton-dark'}`}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover object-top transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.06]'
        } ${hoverZoom ? 'group-hover:scale-[1.04]' : ''} ${imgClassName}`}
      />
    </div>
  );
}
