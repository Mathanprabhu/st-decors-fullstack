import { Flower2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import SmartImage from '../components/SmartImage';
import Reveal from '../components/Reveal';
import WhatsAppButton from '../components/WhatsAppButton';
import ButtonLink from '../components/ButtonLink';
import usePageMeta from '../hooks/usePageMeta';
import { getImage } from '../data/gallery';

const DETAILS = [
  'The type of celebration (wedding, reception, engagement, birthday, baby shower or something else)',
  'Your date and venue',
  'Any theme, colours or ideas you already have',
];

export default function Contact() {
  usePageMeta(
    'Contact Us | ST Decors',
    'Contact ST Decors on WhatsApp to plan the decoration for your wedding, reception, engagement, birthday or baby shower.'
  );

  const image = getImage('engagement-02');

  return (
    <PageTransition>
      <PageHero
        title="Let's Plan Your Celebration"
        subtitle="The quickest way to reach us is WhatsApp. Send a message and tell us about your occasion."
      />

      <section className="section-y bg-ivory">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <h2 className="text-4xl font-semibold leading-tight text-plum sm:text-5xl">Message us on WhatsApp</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-plum-dark/75">
              To help us understand what you have in mind, it is useful to include:
            </p>
            <ul className="mt-6 max-w-xl space-y-4">
              {DETAILS.map((d) => (
                <li key={d} className="flex gap-3 leading-relaxed text-plum-dark/80">
                  <Flower2 className="mt-1 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <WhatsAppButton size="lg" label="Start a WhatsApp Chat" />
              <ButtonLink to="/gallery" size="lg" variant="outlineDark">
                See Our Work
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto w-full max-w-md">
            <div className="aspect-[4/5] overflow-hidden rounded-b-3xl rounded-t-[999px] bg-plum/10">
              <SmartImage src={image.src} alt={image.alt} label={image.title} className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
