/**
 * Central site configuration.
 * Values can be overridden at build time via PUBLIC_* environment variables
 * (see .env.example). Edit the fallbacks below or set env vars — no code
 * changes required for rebranding basics.
 */

const defaultFormspreeEndpoint = 'https://formspree.io/f/mzegdrjr';

export const site = {
  name: import.meta.env.PUBLIC_COMPANY_NAME ?? 'Think Tank Venture',
  tagline: 'High-quality data annotation for intelligent AI',
  description:
    'Professional data annotation and AI data services: image, video, audio, text, LiDAR/3D annotation and model evaluation with human-in-the-loop quality assurance.',
  url: (import.meta.env.PUBLIC_SITE_URL ?? 'https://www.example.com').replace(/\/$/, ''),
  email: import.meta.env.PUBLIC_SUPPORT_EMAIL ?? 'hr@thinktankventure.in',
  phone: import.meta.env.PUBLIC_PHONE ?? '+91 92725 75429',
  location:
    import.meta.env.PUBLIC_LOCATION ??
    'Office No: 603, 7th Floor, Opposite Zensar Company, Pune',
  linkedin: import.meta.env.PUBLIC_LINKEDIN ?? 'https://www.linkedin.com/company/thinktank-venture/home/',
  hours: import.meta.env.PUBLIC_BUSINESS_HOURS ?? 'Mon – Fri, 9:00 – 18:00 (GMT)',
  formspreeId: import.meta.env.PUBLIC_FORMSPREE_ID ?? '',
  formspreeEndpoint:
    import.meta.env.PUBLIC_FORMSPREE_ENDPOINT ??
    (import.meta.env.PUBLIC_FORMSPREE_ID
      ? `https://formspree.io/f/${import.meta.env.PUBLIC_FORMSPREE_ID}`
      : defaultFormspreeEndpoint),
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'About Us', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
];
