import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';
import { BUTTON_BASE, BUTTON_SIZES } from './buttonStyles';

const VARIANTS = {
  solid: 'bg-whatsapp text-white hover:bg-whatsapp-dark',
  outlineLight: 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-plum',
  outlineDark: 'border border-plum/70 text-plum hover:bg-plum hover:text-ivory',
};

// Reusable WhatsApp link. Opens wa.me with the prefilled message from siteConfig.
export default function WhatsAppButton({
  label = 'Chat on WhatsApp',
  variant = 'solid',
  size = 'md',
  message,
  iconOnly = false,
  className = '',
}) {
  const sizeClass = iconOnly ? 'h-11 w-11 !p-0' : BUTTON_SIZES[size];
  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={iconOnly ? 'Chat with ST Decors on WhatsApp' : undefined}
      className={`${BUTTON_BASE} ${sizeClass} ${VARIANTS[variant]} ${className}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      {!iconOnly && <span>{label}</span>}
    </a>
  );
}
