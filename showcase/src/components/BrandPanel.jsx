import { Flower2 } from 'lucide-react';

// Decorative branded panel used where a stock photo used to be.
// Fills its parent (give the parent a size/shape).
export default function BrandPanel({ icon: Icon = Flower2, label }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-plum via-plum-light to-magenta-dark p-4 text-center"
    >
      <Icon className="h-10 w-10 text-gold-light" />
      {label && <span className="font-serif text-xl text-ivory/90">{label}</span>}
    </div>
  );
}
