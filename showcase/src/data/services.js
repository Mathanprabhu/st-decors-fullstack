import { Flower2, Sparkles, Gem, PartyPopper, Baby } from 'lucide-react';
import { getCover } from './gallery';

// Service photos reuse the first gallery image of the matching category.
const service = (id, title, description, icon, featured = false) => {
  const cover = getCover(id);
  return { id, title, description, icon, featured, image: cover.src, imageAlt: cover.alt };
};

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
