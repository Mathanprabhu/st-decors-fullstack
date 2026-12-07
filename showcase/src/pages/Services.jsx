import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import ServiceGrid from '../components/ServiceGrid';
import CTABanner from '../components/CTABanner';
import usePageMeta from '../hooks/usePageMeta';
import { SERVICES } from '../data/services';

export default function Services() {
  usePageMeta(
    'Decoration Services | ST Decors',
    'Wedding, reception, engagement, birthday and baby shower decorations by ST Decors. Enquire on WhatsApp.'
  );

  return (
    <PageTransition>
      <PageHero
        title="Our Decoration Services"
        subtitle="Elegant decorations for every celebration, planned detail by detail to bring your vision to life."
      />
      <section className="section-y bg-ivory">
        <div className="container-x">
          <ServiceGrid services={SERVICES} />
        </div>
      </section>
      <CTABanner
        title="Planning Something Else?"
        text="We also decorate other special celebrations. Message us to talk about your occasion."
      />
    </PageTransition>
  );
}
