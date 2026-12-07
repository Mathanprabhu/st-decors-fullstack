import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import SmartImage from './SmartImage';

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function GalleryCard({ item, onOpen }) {
  return (
    <motion.figure variants={cardVariants} className="mb-4 break-inside-avoid">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View larger: ${item.title}`}
        className={`group relative block w-full overflow-hidden rounded-lg bg-plum/10 ${item.ratio}`}
      >
        <SmartImage
          src={item.src}
          fallbackSrc={item.originalSrc}
          alt={item.alt}
          label={item.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-0 flex items-end bg-gradient-to-t from-plum-dark/80 via-transparent to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="text-left">
            <span className="block text-sm text-gold-light">{item.categoryLabel}</span>
            <span className="block font-serif text-xl text-ivory">{item.title}</span>
          </span>
        </span>
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-plum opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <ZoomIn className="h-4 w-4" />
        </span>
      </button>
    </motion.figure>
  );
}
