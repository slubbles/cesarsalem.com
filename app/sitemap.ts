import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const pages = ['', 'about/', 'now/', 'work/', 'stack/', 'contact/'];
  return [
    ...pages.map((path, index) => ({
      url: `${base}/${path}`,
      changeFrequency: 'monthly' as const,
      priority: index === 0 ? 1 : 0.8,
    })),
    ...projects.map((project) => ({
      url: `${base}/work/${project.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: project.featured ? 0.9 : 0.6,
    })),
  ];
}
