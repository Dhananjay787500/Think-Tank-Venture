/**
 * Central site configuration.
 * Values can be overridden at build time via PUBLIC_* environment variables
 * (see .env.example). Edit the fallbacks below or set env vars — no code
 * changes required for rebranding basics.
 */

export const site = {
  name: import.meta.env.PUBLIC_COMPANY_NAME ?? 'Think Tank Venture',
  tagline: 'High-quality data annotation for intelligent AI',
  description:
    'Professional data annotation and AI data services: image, video, audio, text, LiDAR/3D annotation and model evaluation with human-in-the-loop quality assurance.',
  url: (import.meta.env.PUBLIC_SITE_URL ?? 'https://www.example.com').replace(/\/$/, ''),
  email: import.meta.env.PUBLIC_SUPPORT_EMAIL ?? 'hello@example.com',
  phone: import.meta.env.PUBLIC_PHONE ?? '+1 (555) 000-0000',
  location: import.meta.env.PUBLIC_LOCATION ?? 'San Francisco, CA',
  linkedin: import.meta.env.PUBLIC_LINKEDIN ?? 'https://www.linkedin.com/company/example',
  hours: import.meta.env.PUBLIC_BUSINESS_HOURS ?? 'Mon – Fri, 9:00 – 18:00 (GMT)',
  formspreeId: import.meta.env.PUBLIC_FORMSPREE_ID ?? '',
  formspreeEndpoint:
    import.meta.env.PUBLIC_FORMSPREE_ENDPOINT ??
    (import.meta.env.PUBLIC_FORMSPREE_ID
      ? `https://formspree.io/f/${import.meta.env.PUBLIC_FORMSPREE_ID}`
      : ''),
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'About Us', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
];
