import type { ComponentType, SVGProps } from 'react';
import {
  AboutIcon,
  CollectionsIcon,
  DiscoverIcon,
  HomeIcon,
  LibraryIcon,
  SettingsIcon,
} from '@shared/ui';

export type NavigationIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavigationItem {
  id: string;
  label: string;
  icon: NavigationIcon;
  to?: string;
  end?: boolean;
  soon?: boolean;
}

export const navigationItems: NavigationItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: HomeIcon,
    to: '/',
    end: true,
  },
  {
    id: 'library',
    label: 'My Library',
    icon: LibraryIcon,
    soon: true,
  },
  {
    id: 'discover',
    label: 'Discover',
    icon: DiscoverIcon,
    soon: true,
  },
  {
    id: 'collections',
    label: 'Collections',
    icon: CollectionsIcon,
    soon: true,
  },
  {
    id: 'about',
    label: 'About Libri',
    icon: AboutIcon,
    to: '/about',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: SettingsIcon,
    soon: true,
  },
];
