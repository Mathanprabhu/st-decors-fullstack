import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import GalleryCard from '../components/GalleryCard';
import ImageLightbox from '../components/ImageLightbox';
import CTABanner from '../components/CTABanner';
import usePageMeta from '../hooks/usePageMeta';
import useGalleryPhotos from '../hooks/useGalleryPhotos';
import { CATEGORIES } from '../data/gallery';

const FILTERS = [{ id: 'all', label: 'All' }, ...CATEGORIES];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

const gridClasses = 'mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3';

export default function Gallery() {
  usePageMeta(
    'Gallery | ST Decors',
    'Browse ST Decors photographs of wedding, reception, engagement, birthday and baby shower decorations.'
  );

  const { photos, status, error } = useGalleryPhotos();
  const [active, setActive] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = useMemo(
    () => (active === 'all' ? photos : photos.filter((g) => g.category === active)),
    [active, photos]
  );

  const selectFilter = (id) => {
    setActive(id);
    setLightboxIndex(null);
  };

  return (
    <PageTransition>
      <PageHero
        title="Our Gallery"
        subtitle="Stages, florals and setups we have created for weddings, receptions, engagements, birthdays and baby showers."
      />

      <section className="section-y bg-ivory">
        <div className="container-x">
          {status === 'error' ? (
            <div role="alert" className="mx-auto max-w-xl py-12 text-center">
              <p className="font-serif text-2xl text-plum">Our photos could not be loaded right now.</p>
              <p className="mt-3 text-plum/70">Please refresh the page, or check back in a little while.</p>
              {/* Developer hint only: visitors of the live site never see the technical reason. */}
              {import.meta.env.DEV && error && (
                <p className="mt-4 rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-plum-dark">
                  {error}
                </p>
              )}
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-6 min-h-[44px] rounded-full border border-plum px-6 py-2 font-medium text-plum transition-colors hover:bg-plum hover:text-ivory"
              >
                Refresh
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter gallery by category">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active === f.id}
                    onClick={() => selectFilter(f.id)}
                    className={`min-h-[44px] rounded-full border px-5 py-2 text-[0.95rem] font-medium transition-colors duration-300 ${
                      active === f.id
                        ? 'border-plum bg-plum text-ivory'
                        : 'border-plum/30 text-plum hover:border-plum hover:bg-plum/5'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {status === 'loading' ? (
                <div className={gridClasses} aria-busy="true" aria-label="Loading photos">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="mb-4 aspect-[4/5] animate-pulse break-inside-avoid rounded-lg bg-plum/10" />
                  ))}
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    variants={gridVariants}
                    initial="hidden"
                    animate="show"
                    exit="exit"
                    className={gridClasses}
                  >
                    {items.map((item, i) => (
                      <GalleryCard key={item.id} item={item} onOpen={() => setLightboxIndex(i)} />
                    ))}
                    {items.length === 0 && (
                      <p className="col-span-full py-16 text-center text-plum/70">
                        {active === 'all'
                          ? 'New event photos will appear here soon.'
                          : 'No photos in this category yet. Please check back soon.'}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              )}
            </>
          )}
        </div>
      </section>

      <ImageLightbox
        items={items}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />

      <CTABanner
        title="Like What You See?"
        text="Message us on WhatsApp to talk about a setup for your own celebration."
      />
    </PageTransition>
  );
}