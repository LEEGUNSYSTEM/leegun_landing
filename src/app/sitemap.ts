import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://leegun.co.kr';

const ROUTES: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/about/company', priority: 0.8 },
  { path: '/about/projects', priority: 0.7 },
  { path: '/about/location', priority: 0.6 },
  { path: '/products/horizontal', priority: 0.9 },
  { path: '/products/vertical', priority: 0.9 },
  { path: '/products/heavy', priority: 0.9 },
  { path: '/products/vacuum', priority: 0.9 },
  { path: '/products/etc', priority: 0.7 },
  { path: '/features', priority: 0.8 },
  { path: '/applications', priority: 0.8 },
  { path: '/contact', priority: 0.8 },
  { path: '/privacy', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency: 'monthly',
    priority,
  }));
}
