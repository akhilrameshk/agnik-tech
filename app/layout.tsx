import type { ReactNode } from 'react';
import Script from 'next/script';
import { Poppins } from 'next/font/google';
import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';

import theme from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingMenu from './components/FloatingMenu';
import GoogleAnalytics from './components/GoogleAnalytics';
import { rootMetadata, rootViewport, organizationJsonLd } from './seo';

/* SEO: title, description, share previews, robots, canonical (see app/seo.ts) */
export const metadata = rootMetadata;
export const viewport = rootViewport;

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

function normalizeAdSenseClientId(rawId?: string): string | null {
  const cleaned = rawId?.trim();
  if (!cleaned) return null;
  if (cleaned.startsWith('ca-pub-')) return cleaned;
  if (cleaned.startsWith('pub-')) return `ca-${cleaned}`;
  return cleaned;
}

const adSenseClientId = normalizeAdSenseClientId(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID);
const safeOrganizationJsonLd = JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c');

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning is needed because the theme script sets the light/dark class before React loads
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <Box
        component="body"
        sx={{
          m: 0,
          bgcolor: 'background.default',
          color: 'text.primary',
          fontFamily: 'var(--font-poppins), sans-serif',
        }}
      >
        {/* Applies the saved light/dark choice before first paint (no flash) */}
        <InitColorSchemeScript attribute="class" defaultMode="light" />

        {/* Google Analytics (GA4) */}
        <GoogleAnalytics />

        {/* Google AdSense verification & ad loader */}
        {adSenseClientId && (
          <Script
            id="google-adsense-script"
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adSenseClientId)}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}

        {/* Structured data so Google understands the business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeOrganizationJsonLd }}
        />

        <ThemeProvider theme={theme} defaultMode="light">
          <CssBaseline />
          <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Header />
            <Box component="main" sx={{ flexGrow: 1 }}>
              {children}
            </Box>
            <Footer />
          </Box>

          {/* Floating menu: theme toggle, WhatsApp, contact, scroll up/down */}
          <FloatingMenu />
        </ThemeProvider>
      </Box>
    </html>
  );
}