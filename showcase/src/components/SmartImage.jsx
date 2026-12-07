import { useEffect, useState } from 'react';
import { Flower2 } from 'lucide-react';

// <img> with lazy loading. If the file is missing it renders a visible branded
// placeholder (never a broken-image icon); in dev it also prints the expected path.
// `fallbackSrc` is tried once before giving up (used when an optimised copy of a photo fails).
export default function SmartImage({
  src,
  fallbackSrc,
  alt,
  label,
  className = '',
  fallbackClassName = '',
  priority = false,
  bare = false,
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  // A new photo must get a fresh chance, even if the previous one failed.
  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc);
    else setFailed(true);
  };

  if (failed) {
    if (bare) return null;
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} ${fallbackClassName} flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-plum via-plum-light to-magenta-dark p-4 text-center text-ivory/80`}
      >
        <Flower2 className="h-8 w-8 text-gold-light" aria-hidden="true" />
        {label && <span className="font-serif text-lg">{label}</span>}
        {import.meta.env.DEV && <code className="break-all text-[0.65rem] text-ivory/60">Missing: {currentSrc}</code>}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={handleError}
      className={className}
    />
  );
}
