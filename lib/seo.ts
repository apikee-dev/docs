import type { Metadata } from 'next';
import { absoluteUrl, pageUrl, siteName } from './shared';

export function pageMetadata(title: string, description: string, path: string, image = '/og/home/image.png'): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  const images = [{ url: absoluteUrl(image), width: 1200, height: 630, alt: fullTitle }];
  return {
    title, description,
    alternates: { canonical: pageUrl(path) },
    openGraph: { type: 'website', locale: 'en_US', siteName, title: fullTitle, description, url: pageUrl(path), images },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}
