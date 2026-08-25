import { NavItem } from '@/types';

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Our Stones',
    href: '/stones',
    children: [
      { label: 'Marble', href: '/stones/marble' },
      { label: 'Travertine', href: '/stones/travertine' },
      { label: 'Granite', href: '/stones/granite' },
      { label: 'Limestone', href: '/stones/limestone' },
      { label: 'Onyx', href: '/stones/onyx' },
      { label: 'Custom', href: '/stones/custom' },
    ],
  },
  { label: 'Quarry', href: '/quarry' },
  { label: 'Processing', href: '/processing' },
  { label: 'Projects', href: '/projects' },
  { label: 'Export', href: '/export' },
  { label: 'Contact', href: '/contact' },
];

export const ctaButton = {
  label: 'Request a Quote',
  href: '/contact#quote',
};
