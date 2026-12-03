import React from 'react';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import mongoose from 'mongoose';
import { getSessionAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import AdminShell from '@/app/admin/components/AdminShell';
import BlogEditorForm, { type BlockType, type EditorBlock } from '@/app/admin/components/BlogEditorForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Edit Blog | Agnik Tech Admin',
  robots: {
    index: false,
    follow: false,
  },
};

interface EditBlogPageProps {
  params: Promise<{ id: string }>;
}

interface BlogDoc {
  _id?: unknown;
  title?: unknown;
  slug?: unknown;
  excerpt?: unknown;
  category?: unknown;
  tags?: unknown;
  coverImage?: unknown;
  published?: unknown;
  blocks?: unknown;
}

function normalizeBlockType(rawType: unknown): BlockType {
  if (
    rawType === 'heading' ||
    rawType === 'code' ||
    rawType === 'image' ||
    rawType === 'paragraph'
  ) {
    return rawType;
  }
  return 'paragraph';
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect('/admin/login');
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    notFound();
  }

  let blog: BlogDoc | null = null;

  try {
    await connectDB();
    blog = (await Blog.findById(id).lean()) as BlogDoc | null;
  } catch (error) {
    console.error('Failed to fetch blog for editing:', error);
    throw error;
  }

  if (!blog) {
    notFound();
  }

  const rawBlocks = Array.isArray(blog.blocks) ? blog.blocks : [];
  const formattedBlocks: EditorBlock[] = rawBlocks.map((b: unknown) => {
    const item = (b && typeof b === 'object' ? b : {}) as Record<string, unknown>;
    return {
      type: normalizeBlockType(item.type),
      content: String(item.content ?? ''),
      language: String(item.language ?? 'typescript'),
      caption: String(item.caption ?? ''),
    };
  });

  const tagsValue = Array.isArray(blog.tags)
    ? blog.tags.map((t: unknown) => String(t).trim()).filter(Boolean).join(', ')
    : String(blog.tags ?? '');

  return (
    <AdminShell>
      <BlogEditorForm
        mode="edit"
        initialData={{
          _id: String(blog._id ?? id),
          title: String(blog.title ?? ''),
          slug: String(blog.slug ?? ''),
          excerpt: String(blog.excerpt ?? ''),
          category: String(blog.category ?? 'Next.js'),
          tags: tagsValue,
          coverImage: String(blog.coverImage ?? ''),
          published: Boolean(blog.published),
          blocks: formattedBlocks,
        }}
      />
    </AdminShell>
  );
}