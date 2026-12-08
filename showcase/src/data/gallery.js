// These Pexels photos (used under the Pexels free license) decorate the Home hero/intro, About, Contact
// and Services pages. They are NOT shown in the Gallery: the Gallery shows only photos uploaded in the admin.
// Replace these URLs with locally owned event photographs when ST Decors has its own portfolio.
export const CATEGORIES = [
  { id: 'wedding', label: 'Wedding' },
  { id: 'reception', label: 'Reception' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'baby-shower', label: 'Baby Shower' },
];

const photos = {
  'wedding-01': { id: 33485972, title: 'Elegant Outdoor Wedding Stage', alt: 'Elegant outdoor wedding stage adorned with floral arrangements and seating', credit: 'The Visionary Vows', page: 'https://www.pexels.com/photo/elegant-wedding-stage-with-floral-decor-33485972/' },
  'wedding-02': { id: 14395559, title: 'Traditional Floral Wedding Stage', alt: 'Indian wedding stage with colourful flower garlands and golden columns', credit: 'BANU FILM ADS', page: 'https://www.pexels.com/photo/golden-columns-and-colorful-flowers-on-stage-14395559/' },
  'reception-01': { id: 16120230, title: 'Floral Reception Venue', alt: 'Wedding reception venue with vibrant floral arrangements and elegant table settings', credit: 'Matheus Bertelli', page: 'https://www.pexels.com/photo/floral-decor-of-wedding-reception-venue-16120230/' },
  'reception-02': { id: 20013455, title: 'Elegant Reception Table Decor', alt: 'Wedding reception with floral decor, elegant table setting and ambient lighting', credit: 'Jonathan Borba', page: 'https://www.pexels.com/photo/decor-of-wedding-reception-venue-20013455/' },
  'engagement-01': { id: 20356315, title: 'Engagement Party Decoration', alt: 'Engagement celebration space decorated with flowers and warm lighting', credit: 'Burak Kağan Güneş', page: 'https://www.pexels.com/photo/engagement-party-decoration-20356315/' },
  'engagement-02': { id: 37097255, title: 'Floral Engagement Ceremony', alt: 'Floral-themed engagement ceremony setup with a decorative flower backdrop', credit: 'mohd hasan', page: 'https://www.pexels.com/photo/traditional-engagement-ceremony-with-floral-decor-37097255/' },
  'birthday-01': { id: 7180612, title: 'Birthday Balloon Decoration', alt: 'Indoor birthday celebration setup with balloons, cake and decorations', credit: 'Pavel Danilyuk', page: 'https://www.pexels.com/photo/birthday-decoration-at-home-7180612/' },
  'birthday-02': { id: 20598638, title: 'Colourful Birthday Party Decor', alt: 'Colourful balloon decorations and festive table setup for a birthday celebration', credit: 'Natalia S', page: 'https://www.pexels.com/photo/birthday-decoration-and-balloons-20598638/' },
  'baby-shower-01': { id: 20551991, title: 'Pastel Baby Shower Decor', alt: 'Baby shower decoration with pastel balloons and decorative blocks', credit: 'Adriana Coulson', page: 'https://www.pexels.com/photo/baby-shower-decoration-with-balloons-20551991/' },
  'baby-shower-02': { id: 29964272, title: 'Elegant Baby Shower Celebration', alt: 'Elegant baby shower setup with cake and balloon decorations', credit: 'Larissa Teixeira Fotografia', page: 'https://www.pexels.com/photo/elegant-baby-shower-celebration-with-cake-and-balloons-29964272/' },
};

const labelOf = (id) => CATEGORIES.find((category) => category.id === id).label;
const item = (category, n, ratio, featured = false) => {
  const key = `${category}-0${n}`;
  const photo = photos[key];
  return {
    id: key,
    category,
    categoryLabel: labelOf(category),
    src: `https://images.pexels.com/photos/${photo.id}/pexels-photo-${photo.id}.jpeg?auto=compress&cs=tinysrgb&w=1600`,
    title: photo.title,
    alt: photo.alt,
    credit: photo.credit,
    source: photo.page,
    ratio,
    featured,
  };
};

export const GALLERY = [
  item('wedding', 1, 'aspect-[4/5]', true),
  item('reception', 1, 'aspect-[4/3]', true),
  item('engagement', 1, 'aspect-square', true),
  item('birthday', 1, 'aspect-[3/4]', true),
  item('baby-shower', 1, 'aspect-[4/3]'),
  item('wedding', 2, 'aspect-[3/4]'),
  item('reception', 2, 'aspect-[4/5]'),
  item('engagement', 2, 'aspect-[4/3]'),
  item('birthday', 2, 'aspect-square'),
  item('baby-shower', 2, 'aspect-[4/5]'),
];

export const getImage = (id) => GALLERY.find((photo) => photo.id === id);
export const getCover = (category) => GALLERY.find((photo) => photo.category === category);