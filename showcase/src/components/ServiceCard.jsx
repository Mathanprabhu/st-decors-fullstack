import Reveal from './Reveal';
import SmartImage from './SmartImage';
import BrandPanel from './BrandPanel';

// Arch-topped frame (echoes a wedding arch) with the service text beneath.
// The frame shows the newest uploaded photo of this category, or a branded panel if there is none yet.
export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;
  return (
    <Reveal delay={(index % 3) * 0.1} className="h-full">
      <article className="group flex h-full flex-col">
        <div className="relative aspect-[4/5] overflow-hidden rounded-b-2xl rounded-t-[999px] bg-plum/10">
          {service.image ? (
            <SmartImage
              src={service.image}
              fallbackSrc={service.imageOriginal}
              alt={service.imageAlt}
              label={service.title}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          ) : (
            <BrandPanel icon={Icon} />
          )}
        </div>
        <div className="flex flex-1 flex-col items-center px-2 pt-6 text-center">
          <Icon className="h-5 w-5 text-gold-dark" aria-hidden="true" />
          <h3 className="mt-3 text-2xl font-semibold text-plum sm:text-3xl">{service.title}</h3>
          <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-plum-dark/70">{service.description}</p>
        </div>
      </article>
    </Reveal>
  );
}