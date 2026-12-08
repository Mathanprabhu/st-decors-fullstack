import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Palette, Flower2, PartyPopper, MessageCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SmartImage from '../components/SmartImage';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import ButtonLink from '../components/ButtonLink';
import WhatsAppButton from '../components/WhatsAppButton';
import ServiceGrid from '../components/ServiceGrid';
import CTABanner from '../components/CTABanner';
import usePageMeta from '../hooks/usePageMeta';
import useGalleryPhotos from '../hooks/useGalleryPhotos';
import { pickFeatured } from '../lib/photos';
import { SITE } from '../config/siteConfig';
import { SERVICES } from '../data/services';
import { getImage } from '../data/gallery';


const heroContainer = { hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } } };
const heroItem = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const REASONS = [
  { icon: Palette, title: 'Thoughtful Design', text: 'Every stage, backdrop and arrangement is planned to suit your theme and your venue.' },
  { icon: Flower2, title: 'Floral Elegance', text: 'Beautiful floral work and lighting give each celebration a graceful, polished look.' },
  { icon: PartyPopper, title: 'For Every Occasion', text: 'Weddings, receptions, engagements, birthdays, baby showers and other special celebrations.' },
  { icon: MessageCircle, title: 'Easy Enquiries', text: 'Message us directly on WhatsApp to share your ideas and ask about your event.' },
];

export default function Home() {
  usePageMeta(
    'ST Decors | Premium Event Decoration for Weddings & Celebrations',
    'ST Decors creates elegant decorations for weddings, receptions, engagements, birthdays and baby showers. Making every celebration beautiful and memorable.'
  );

  const introImage = getImage('reception-02');
  const featuredServices = SERVICES.filter((s) => s.featured);
  const { photos, status } = useGalleryPhotos();
  const featuredGallery = useMemo(
    () => (status === 'fallback' ? photos.filter((g) => g.featured) : pickFeatured(photos)),
    [photos, status]
  );

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-br from-plum-dark via-plum to-magenta-dark">
        <SmartImage
          src={SITE.hero}
          alt={SITE.heroAlt}
          priority
          bare
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-plum-dark/70 via-plum-dark/40 to-plum-dark/75" />
        <motion.div
          className="container-x relative z-10 pb-20 pt-28 text-center"
          variants={heroContainer}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={heroItem}
            className="text-5xl font-semibold tracking-[0.14em] text-ivory sm:text-7xl lg:text-8xl"
          >
            ST DECORS
          </motion.h1>
          <motion.p variants={heroItem} className="mx-auto mt-6 max-w-2xl font-serif text-2xl italic text-gold-light sm:text-4xl">
            {SITE.tagline}
          </motion.p>
          <motion.p variants={heroItem} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {SITE.heroDescription}
          </motion.p>
          <motion.div variants={heroItem} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink to="/gallery" size="lg">
              Explore Our Work
            </ButtonLink>
            <WhatsAppButton size="lg" variant="outlineLight" label="Contact Us" />
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="section-y bg-ivory">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-b-3xl rounded-t-[999px] border border-gold" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-b-3xl rounded-t-[999px] bg-plum/10">
              <SmartImage
                src={introImage.src}
                alt={introImage.alt}
                label={introImage.title}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-4xl font-semibold leading-tight text-plum sm:text-5xl">
              Elegant Decorations for Every Celebration
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-plum-dark/80">
              At ST Decors, we believe every special occasion deserves a beautiful and unforgettable setting.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-plum-dark/70">
              We create elegant and creative decorations for weddings, receptions, engagements, birthdays, baby
              showers and other special celebrations, from beautifully designed stages to stunning floral
              arrangements.
            </p>
            <div className="mt-8">
              <ButtonLink to="/about" variant="plum">
                More About Us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured services */}
      <section className="section-y bg-ivory-dark">
        <div className="container-x">
          <SectionHeading
            title="Our Decoration Services"
            subtitle="Stages, florals and setups designed around the celebration you have in mind."
          />
          <div className="mt-14">
            <ServiceGrid services={featuredServices} />
          </div>
          <div className="mt-10 flex justify-center">
  <WhatsAppButton
    label="Enquire on WhatsApp"
    size="sm"
    variant="outlineDark"
  />
</div>
          <div className="mt-14 text-center">
            <ButtonLink to="/services" variant="outlineDark">
              View All Services
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Featured gallery */}
      {(status === 'loading' || featuredGallery.length > 0) && (
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading title="A Glimpse of Our Work" subtitle="A few favourite setups from our gallery." />
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {status === 'loading' &&
              [...Array(4)].map((_, i) => (
                <div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-plum/10" aria-hidden="true" />
              ))}
            {featuredGallery.map((g, i) => (
              <Reveal key={g.id} delay={i * 0.08} className={i % 2 === 1 ? 'lg:mt-10' : ''}>
                <Link
                  to="/gallery"
                  aria-label={`${g.title} – open the gallery`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-lg bg-plum/10"
                >
                  <SmartImage
                    src={g.src}
                    fallbackSrc={g.originalSrc}
                    alt={g.alt}
                    label={g.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-dark/80 to-transparent p-4 pt-10 font-serif text-lg text-ivory">
                    {g.categoryLabel}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <ButtonLink to="/gallery" variant="plum">
              View Full Gallery
            </ButtonLink>
          </div>
        </div>
      </section>
      )}

      {/* Why choose */}
      <section className="section-y bg-plum text-ivory">
        <div className="container-x">
          <SectionHeading light title="Why Choose ST Decors?" />
          <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {REASONS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className={`lg:px-8 ${i > 0 ? 'lg:border-l lg:border-gold/30' : ''}`}>
                <Icon className="h-8 w-8 text-gold-light" aria-hidden="true" />
                <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/75">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp enquiry */}
      <CTABanner
        title="Planning a Celebration?"
        text="Message us on WhatsApp and tell us about your occasion. We would love to help bring it to life."
        label="Enquire on WhatsApp"
      />
    </PageTransition>
  );
}
