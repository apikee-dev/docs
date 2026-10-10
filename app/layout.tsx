import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, DM_Mono, DM_Sans } from 'next/font/google';
import { Provider } from '@/components/provider';
import { appDescription, siteName, siteUrl, withBasePath } from '@/lib/shared';
import './global.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bricolage',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: appDescription,
  applicationName: siteName,
  category: 'technology',
  creator: 'Apikee',
  publisher: 'Apikee',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  icons: { icon: withBasePath('/favicon.ico'), apple: withBasePath('/apple-touch-icon.png') },
  manifest: withBasePath('/manifest.webmanifest'),
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f7fafb' }, { media: '(prefers-color-scheme: dark)', color: '#08151f' }],
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmMono.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
