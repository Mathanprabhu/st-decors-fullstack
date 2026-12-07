// Central site configuration. Edit values here, not inside components.

// PLACEHOLDER: replace with the real business number (country code + number, digits only).
export const WHATSAPP_NUMBER = '919578815892'

export const WHATSAPP_MESSAGE =
  "Hi ST Decors! I'm interested in your decoration services. Could you please share more details?";

export const getWhatsAppUrl = (message = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const SITE = {
  name: 'ST Decors',
  tagline: 'Making Every Celebration Beautiful & Memorable',
  heroDescription:
    'Transforming your special occasions into beautiful and unforgettable experiences.',
  footerDescription:
    'Beautiful decorations for every special occasion.',
    
  logo: '/images/logo/st-decors-logo.png',
  hero: 'https://images.pexels.com/photos/33485972/pexels-photo-33485972.jpeg?auto=compress&cs=tinysrgb&w=2200',
  heroAlt: 'Elegant wedding stage decorated with flowers and warm lighting',
};

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];
