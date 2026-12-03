import type { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nawy-order.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['ar', 'en'].map((locale) => ({ url: `${siteUrl}/${locale}`, changeFrequency: 'monthly' }));
}
