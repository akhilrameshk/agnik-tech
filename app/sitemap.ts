import type { MetadataRoute } from 'next';
import { SITE_URL } from './seo';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';

export const dynamic = 'force-dynamic';

interface SitemapBlogDoc {
  slug?: unknown;
  updatedAt?: unknown;
  createdAt?: unknown;
}

const staticRoutes: {
  path: string;
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
}[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/blog', priority: 0.9, changeFrequency: 'daily' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/solutions', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/portfolio', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/privacy-policy', priority: 0.3, changeFrequency: 'monthly' },
  { path: '/terms-and-conditions', priority: 0.3, changeFrequency: 'monthly' },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL.replace(/\/$/, '');
  const now = new Date();

  const entries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  try {
    await connectDB();
    const posts = (await Blog.find({ published: true })
      .select('slug updatedAt createdAt')
      .lean()) as SitemapBlogDoc[];

    for (const post of posts) {
      const slug = String(post.slug ?? '').trim();
      if (!slug) continue;

      const rawDate = post.updatedAt ?? post.createdAt;
      const parsedDate = rawDate ? new Date(String(rawDate)) : now;
      const lastModified = Number.isNaN(parsedDate.getTime()) ? now : parsedDate;

      entries.push({
        url: `${baseUrl}/blog/${encodeURIComponent(slug)}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  } catch (error) {
    console.error('Failed to load blog posts for sitemap:', error);
  }

  return entries;
}