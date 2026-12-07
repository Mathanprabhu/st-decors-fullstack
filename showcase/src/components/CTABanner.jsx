import { Flower2 } from 'lucide-react';
import Reveal from './Reveal';
import WhatsAppButton from './WhatsAppButton';

// WhatsApp enquiry band used at the bottom of pages.
export default function CTABanner({ title, text, label = 'Chat on WhatsApp' }) {
  return (
    <section className="section-y bg-ivory">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-plum via-plum-light to-magenta-dark px-6 py-14 text-center text-ivory sm:px-12 sm:py-20">
          <Flower2 aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-gold/10" />
          <Flower2 aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-8 h-44 w-44 text-gold/10" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">{title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">{text}</p>
            <div className="mt-9">
              <WhatsAppButton size="lg" label={label} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
