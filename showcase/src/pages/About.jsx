import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import Reveal from '../components/Reveal';
import CTABanner from '../components/CTABanner';
import usePageMeta from '../hooks/usePageMeta';
import { getImage } from '../data/gallery';

export default function About() {
  usePageMeta(
    'About Us | ST Decors',
    'At ST Decors, every celebration deserves a beautiful beginning. Elegant, creative decorations for weddings, receptions, engagements, birthdays and baby showers.'
  );

  const main = getImage('wedding-02');
  const accent = getImage('reception-02');

  return (
    <PageTransition>
      <PageHero title="Every Celebration Deserves a Beautiful Beginning." />

      <section className="section-y bg-ivory">
        <div className="container-x grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <Reveal>
            <p className="max-w-xl font-serif text-3xl leading-snug text-plum sm:text-4xl">
              At ST Decors, we believe every special occasion deserves a beautiful and unforgettable setting.
            </p>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-plum-dark/75">
              <p>
                We specialize in creating elegant and creative decorations for weddings, receptions, engagements,
                birthdays, baby showers and other special celebrations.
              </p>
              <p>
                From beautifully designed stages to stunning floral arrangements, every detail is thoughtfully
                planned to bring your vision to life.
              </p>
              <p>
                Our goal is to transform ordinary spaces into extraordinary experiences, making your special
                moments even more memorable.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative mx-auto w-full max-w-md pb-12">
            <div className="aspect-[4/5] overflow-hidden rounded-b-3xl rounded-t-[999px] bg-plum/10">
              <SmartImage src={main.src} alt={main.alt} label={main.title} className="h-full w-full object-cover" />
            </div>
            <div className="absolute -left-4 bottom-0 h-40 w-40 overflow-hidden rounded-full border-4 border-ivory bg-plum/10 shadow-xl sm:-left-10 sm:h-48 sm:w-48">
              <SmartImage src={accent.src} alt={accent.alt} label={accent.title} className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-plum py-16 text-center sm:py-20">
        <Reveal className="container-x">
          <p className="mx-auto max-w-3xl font-serif text-3xl italic leading-snug text-gold-light sm:text-5xl">
            ST Decors – Making Every Celebration Beautiful &amp; Memorable.
          </p>
        </Reveal>
      </section>

      <CTABanner
        title="Tell Us About Your Celebration"
        text="Share your occasion and ideas with us on WhatsApp."
      />
    </PageTransition>
  );
}
