// app/admin/blogs/page.tsx
import React from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSessionAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import AdminShell from '@/app/admin/components/AdminShell';
import AdminBlogsClient, { type AdminBlogItem } from '@/app/admin/components/AdminBlogsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Manage Blogs | Agnik Tech Admin',
  robots: {
    index: false,
    follow: false,
  },
};

interface BlogRecord {
  _id?: unknown;
  title?: unknown;
  slug?: unknown;
  category?: unknown;
  published?: unknown;
  createdAt?: unknown;
}

export default async function AdminBlogsPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect('/admin/login');
  }

  let blogs: AdminBlogItem[] = [];

  try {
    await connectDB();
    const docs = (await Blog.find().sort({ createdAt: -1 }).lean()) as BlogRecord[];

    blogs = docs.map((d) => ({
      _id: String(d._id ?? ''),
      title: String(d.title ?? 'Untitled Post'),
      slug: String(d.slug ?? ''),
      category: String(d.category ?? 'Latest Tech'),
      published: Boolean(d.published),
      createdAt: d.createdAt ? new Date(String(d.createdAt)).toISOString() : '',
    }));
  } catch (error) {
    console.error('Failed to fetch admin blogs:', error);
    blogs = [];
  }

  return (
    <AdminShell>
      <AdminBlogsClient initialBlogs={blogs} />
    </AdminShell>
  );
}