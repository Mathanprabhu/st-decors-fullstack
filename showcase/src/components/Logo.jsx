import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../config/siteConfig';

// Shows the supplied logo at its natural proportions (height set by the caller, width auto).
// If the logo file is missing, a plain text wordmark is shown instead.
export default function Logo({ className = 'h-12', onClick }) {
  const [failed, setFailed] = useState(false);

  return (
    <Link to="/" onClick={onClick} aria-label="ST Decors – Home" className="inline-flex items-center">
      {failed ? (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-3xl font-bold text-plum">ST</span>
          <span className="mt-1 text-[0.6rem] tracking-[0.35em] text-gold-dark">DECORS</span>
        </span>
      ) : (
        <img
          src={SITE.logo}
          alt="ST Decors logo"
          className={`w-auto object-contain ${className}`}
          onError={() => setFailed(true)}
        />
      )}
    </Link>
  );
}
