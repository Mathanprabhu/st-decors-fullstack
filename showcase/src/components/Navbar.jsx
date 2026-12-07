import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { NAV_LINKS } from '../config/siteConfig';

const desktopLink = ({ isActive }) =>
  `relative py-1 text-[0.95rem] font-medium tracking-wide transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 ${
    isActive
      ? 'text-magenta after:scale-x-100'
      : 'text-plum after:scale-x-0 hover:text-magenta hover:after:scale-x-100'
  }`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-ivory/95 shadow-[0_6px_24px_-12px_rgba(59,19,86,0.35)] backdrop-blur-md'
            : 'bg-ivory/75 backdrop-blur-sm'
        }`}
      >
        <nav aria-label="Main" className="container-x flex h-[4.3rem] items-center justify-between lg:h-20">
          <span className="inline-flex overflow-hidden rounded-xl bg-ivory">
  <Logo className="h-14 w-14 object-cover" />
</span>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className={desktopLink}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <WhatsAppButton size="sm" label="WhatsApp Enquiry" className="hidden lg:inline-flex" />
            <WhatsAppButton iconOnly size="sm" className="lg:hidden" />
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-plum transition hover:bg-plum/10 lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Drawer lives outside <header>: backdrop-blur would otherwise trap its fixed positioning. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-plum-dark/60 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
          />
        )}
        {open && (
          <motion.aside
            key="drawer"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed right-0 top-0 z-50 flex h-full w-[85%] max-w-sm flex-col bg-ivory px-6 pb-8 pt-4 shadow-2xl lg:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          >
            <div className="flex h-[3.5rem] items-center justify-between">
              <Logo className="h-11" onClick={() => setOpen(false)} />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-plum transition hover:bg-plum/10"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="mt-8 flex flex-1 flex-col">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.to}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block border-b border-plum/10 py-4 font-serif text-2xl ${isActive ? 'text-magenta' : 'text-plum'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <WhatsAppButton size="lg" label="Enquire on WhatsApp" className="w-full" />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
