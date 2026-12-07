import { Flower2 } from 'lucide-react';
import Reveal from './Reveal';

export default function SectionHeading({ title, subtitle, light = false, align = 'center' }) {
  const center = align === 'center';
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2
        className={`text-4xl font-semibold leading-tight sm:text-5xl ${light ? 'text-ivory' : 'text-plum'}`}
      >
        {title}
      </h2>
      <div className={`mt-5 flex items-center gap-3 ${center ? 'justify-center' : ''}`} aria-hidden="true">
        <span className="h-px w-12 bg-gold" />
        <Flower2 className="h-4 w-4 text-gold" />
        <span className="h-px w-12 bg-gold" />
      </div>
      {subtitle && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-ivory/80' : 'text-plum-dark/70'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
