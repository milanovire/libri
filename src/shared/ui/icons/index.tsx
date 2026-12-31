import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement>;

const iconBase = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
} as const;

export function LogoMarkIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <path d="M5.5 5.75C8.25 4.25 10.75 4.25 12 6.1c1.25-1.85 3.75-1.85 6.5-.35v12.5c-2.75-1.5-5.25-1.5-6.5.35-1.25-1.85-3.75-1.85-6.5-.35v-12.5Z" />
      <path d="M12 6.1v12.5" />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <path d="M4 11.25 12 4.5l8 6.75" />
      <path d="M6.25 9.75V19.5h11.5V9.75" />
      <path d="M10 19.5v-5h4v5" />
    </svg>
  );
}

export function LibraryIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <path d="M4.5 4.5h4v15h-4z" />
      <path d="M10.5 4.5h3v15h-3z" />
      <path d="M16.5 4.5h3v15h-3z" />
      <path d="M3.5 19.5h17" />
    </svg>
  );
}

export function DiscoverIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="m15.4 8.6-1.85 4.8-4.95 1.85 1.85-4.8 4.95-1.85Z" />
    </svg>
  );
}

export function CollectionsIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <path d="m12 4 8.5 4.75L12 13.5 3.5 8.75 12 4Z" />
      <path d="m4.5 12 7.5 4.25L19.5 12" />
      <path d="m4.5 15.5 7.5 4.25 7.5-4.25" />
    </svg>
  );
}

export function AboutIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </svg>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <path d="M4 7h8.5" />
      <path d="M17.5 7H20" />
      <circle cx="15" cy="7" r="2" />
      <path d="M4 12h2.5" />
      <path d="M10.5 12H20" />
      <circle cx="8" cy="12" r="2" />
      <path d="M4 17h10.5" />
      <path d="M18.5 17H20" />
      <circle cx="16" cy="17" r="2" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <path d="m14.5 7-5 5 5 5" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...iconBase} {...props}>
      <path d="m9.5 7 5 5-5 5" />
    </svg>
  );
}
