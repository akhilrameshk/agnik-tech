import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMetadata } from '../seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Us: Web Company Building Fast, Secure Websites',
  description:
    'Agnik Tech in Alappuzha, Kerala builds fast, maintainable web applications and software while sharing practical full-stack development training guides.',
  path: '/about',
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}