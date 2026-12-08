import { useMemo } from 'react';
import ServiceCard from './ServiceCard';
import useGalleryPhotos from '../hooks/useGalleryPhotos';

// Flex-wrap so an incomplete last row stays centred (5 services = 3 + 2).
export default function ServiceGrid({ services }) {
  const { photos } = useGalleryPhotos();

  // Photos arrive newest first, so the first match is the newest photo of that category.
  const withPhotos = useMemo(
    () =>
      services.map((service) => {
        const cover = photos.find((photo) => photo.category === service.id);
        return cover
          ? { ...service, image: cover.src, imageOriginal: cover.originalSrc, imageAlt: cover.alt }
          : service;
      }),
    [services, photos]
  );

  return (
    <div className="flex flex-wrap justify-center gap-x-6 gap-y-14 lg:gap-x-8">
      {withPhotos.map((service, i) => (
        <div
          key={service.id}
          className="w-full max-w-sm md:w-[calc((100%_-_1.5rem)/2)] md:max-w-none lg:w-[calc((100%_-_4rem)/3)]"
        >
          <ServiceCard service={service} index={i} />
        </div>
      ))}
    </div>
  );
}