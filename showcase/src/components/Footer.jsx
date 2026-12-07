
import { Link } from 'react-router-dom';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { NAV_LINKS, SITE } from '../config/siteConfig';
import { SERVICES } from '../data/services';
import { MapPin } from 'lucide-react';

const linkClass = 'transition-colors hover:text-gold-light';

export default function Footer() {
  return (
    <footer className="bg-plum-dark text-ivory/80">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <span className="inline-flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl bg-ivory">
  <Logo className="h-full w-full scale-115 object-cover" />
</span>

          <p className="mt-5 max-w-xs leading-relaxed">
            {SITE.footerDescription}
          </p>

          <p className="mt-3 text-sm text-ivory/60">
            <MapPin size={16} className="mr-2 inline-block" />
            Pollachi, Tamil Nadu
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-2xl font-semibold text-gold-light">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-2xl font-semibold text-gold-light">Services</h2>
          <ul className="mt-5 space-y-3">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link to="/services" className={linkClass}>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gold-light">Plan Your Celebration</h2>
          <p className="mt-5 leading-relaxed">
            Message us on WhatsApp to share your ideas and ask about your event.
          </p>
          <WhatsAppButton className="mt-6" />
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <p className="container-x py-6 text-sm text-ivory/60">
          © {new Date().getFullYear()} ST Decors. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
