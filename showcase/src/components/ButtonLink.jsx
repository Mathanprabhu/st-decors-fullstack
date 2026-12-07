import { Link } from 'react-router-dom';
import { BUTTON_BASE, BUTTON_SIZES } from './buttonStyles';

const VARIANTS = {
  gold: 'bg-gold text-plum-dark hover:bg-gold-light',
  plum: 'bg-plum text-ivory hover:bg-plum-light',
  outlineLight: 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-plum',
  outlineDark: 'border border-plum/70 text-plum hover:bg-plum hover:text-ivory',
};

export default function ButtonLink({ to, children, variant = 'gold', size = 'md', className = '' }) {
  return (
    <Link to={to} className={`${BUTTON_BASE} ${BUTTON_SIZES[size]} ${VARIANTS[variant]} ${className}`}>
      {children}
    </Link>
  );
}
