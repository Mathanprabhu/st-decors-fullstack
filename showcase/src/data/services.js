import { Flower2, Sparkles, Gem, PartyPopper, Baby } from 'lucide-react';

// `id` matches the gallery category, so a service card can show the newest photo you uploaded
// for that category (see ServiceGrid). Without a photo the card shows a branded panel.
const service = (id, title, description, icon, featured = false) => ({ id, title, description, icon, featured });

export const SERVICES = [
  service(
    'wedding',
    'Wedding Decorations',
    'Graceful stage designs, floral arrangements and warm lighting that turn your wedding venue into a setting worthy of the day.',
    Flower2,
    true
  ),
  service(
    'reception',
    'Reception Decorations',
    'Stylish reception stages and elegant floral backdrops that welcome your guests and frame every photograph beautifully.',
    Sparkles,
    true
  ),
  service(
    'engagement',
    'Engagement Decorations',
    'Romantic floral setups and tastefully designed stages that make the start of your journey together feel special.',
    Gem,
    true
  ),
  service(
    'birthday',
    'Birthday Decorations',
    'Colourful balloon arrangements and creative backdrops, themed to suit the guest of honour and the celebration.',
    PartyPopper
  ),
  service(
    'baby-shower',
    'Baby Shower Decorations',
    'Soft pastel florals and charming themed setups that create a warm, joyful welcome for the little one on the way.',
    Baby
  ),
];