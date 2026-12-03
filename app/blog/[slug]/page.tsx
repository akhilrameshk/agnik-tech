import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import BlogDetailClient, { type PublicBlogPost } from './BlogDetailClient';

export const dynamic = 'force-dynamic';

interface SingleBlogPageProps {
  params: Promise<{ slug: string }>;
}

interface BlogDoc {
  _id?: unknown;
  title?: unknown;
  slug?: unknown;
  excerpt?: unknown;
  category?: unknown;
  tags?: unknown;
  coverImage?: unknown;
  blocks?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

function normalizeSlug(rawSlug: string): string {
  try {
    return decodeURIComponent(rawSlug).trim();
  } catch {
    return rawSlug.trim();
  }
}

export async function generateMetadata({
  params,
}: SingleBlogPageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = normalizeSlug(rawSlug);
  const canonicalPath = `/blog/${encodeURIComponent(slug)}`;

  try {
    await connectDB();
    const doc = (await Blog.findOne({ slug, published: true })
      .select('title excerpt coverImage tags createdAt')
      .lean()) as BlogDoc | null;

    if (!doc) {
      return {
        title: 'Post Not Found',
        robots: { index: false, follow: false },
      };
    }

    const title = String(doc.title || 'Blog Post').trim();
    const description =
      String(doc.excerpt || '').trim() ||
      `Read ${title} on Agnik Tech full-stack development blog.`;
    const coverImage = String(doc.coverImage || '').trim();
    const tags = Array.isArray(doc.tags)
      ? doc.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : [];
    const publishedTime = doc.createdAt
      ? new Date(String(doc.createdAt)).toISOString()
      : undefined;

    return {
      title,
      description,
      alternates: { canonical: canonicalPath },
      openGraph: {
        title: `${title} | Agnik Tech`,
        description,
        type: 'article',
        url: canonicalPath,
        ...(publishedTime ? { publishedTime } : {}),
        ...(tags.length > 0 ? { tags } : {}),
        ...(coverImage ? { images: [{ url: coverImage, alt: title }] } : {}),
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} | Agnik Tech`,
        description,
        ...(coverImage ? { images: [coverImage] } : {}),
      },
    };
  } catch {
    return {
      title: 'Blog Post',
      alternates: { canonical: canonicalPath },
    };
  }
}

export default async function SingleBlogPage({ params }: SingleBlogPageProps) {
  const { slug: rawSlug } = await params;
  const slug = normalizeSlug(rawSlug);

  if (!slug) {
    notFound();
  }

  let doc: BlogDoc | null = null;

  try {
    await connectDB();
    doc = (await Blog.findOne({ slug, published: true }).lean()) as BlogDoc | null;
  } catch (error) {
    console.error('Failed to fetch blog post:', error);
    throw error;
  }

  if (!doc) {
    notFound();
  }

  const rawBlocks = Array.isArray(doc.blocks) ? doc.blocks : [];

  const serializedPost: PublicBlogPost = JSON.parse(
    JSON.stringify({
      _id: String(doc._id ?? ''),
      title: String(doc.title ?? ''),
      slug: String(doc.slug ?? slug),
      excerpt: String(doc.excerpt ?? ''),
      category: String(doc.category ?? 'Latest Tech'),
      tags: Array.isArray(doc.tags)
        ? doc.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
        : [],
      coverImage: String(doc.coverImage ?? ''),
      blocks: rawBlocks.map((b: unknown) => {
        const block = (b && typeof b === 'object' ? b : {}) as Record<string, unknown>;
        const rawType = block.type;
        const type =
          rawType === 'heading' ||
          rawType === 'code' ||
          rawType === 'image' ||
          rawType === 'paragraph'
            ? rawType
            : 'paragraph';

        return {
          type,
          content: String(block.content ?? ''),
          language: String(block.language ?? 'typescript'),
          caption: String(block.caption ?? ''),
        };
      }),
      createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : '',
    })
  );

  return <BlogDetailClient post={serializedPost} />;
}