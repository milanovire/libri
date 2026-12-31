import { LogoMarkIcon } from './icons';
import './Logo.scss';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={className ? `logo ${className}` : 'logo'}>
      <LogoMarkIcon className="logo__mark" />
      <span className="logo__word">Libri</span>
    </span>
  );
}
