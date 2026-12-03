import React from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSessionAdmin } from '@/lib/auth';
import AdminShell from '@/app/admin/components/AdminShell';
import BlogEditorForm from '@/app/admin/components/BlogEditorForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'New Blog | Agnik Tech Admin',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function NewBlogPage() {
  const admin = await getSessionAdmin();
  if (!admin) {
    redirect('/admin/login');
  }

  return (
    <AdminShell>
      <BlogEditorForm mode="create" />
    </AdminShell>
  );
}