import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMetadata } from '../seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Our Work & Portfolio',
    description:
      'Explore live web projects built by Agnik Tech, including Alleppey Mermaid Houseboats, Daffodils Inn Homestay, event management systems, and custom web apps.',
    path: '/portfolio',
  }),
  keywords: [
    'Agnik Tech Portfolio',
    'Web Development Projects Kerala',
    'Houseboat Booking Website',
    'Next.js Developer Alappuzha',
  ],
};

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return children;
}