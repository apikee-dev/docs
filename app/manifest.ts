import type { MetadataRoute } from 'next';
import { appDescription, siteName, withBasePath } from '@/lib/shared';

export const dynamic = 'force-static';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName, short_name: 'Apikee Docs', description: appDescription, lang: 'en',
    start_url: withBasePath('/'), scope: withBasePath('/'), display: 'browser',
    background_color: '#f7fafb', theme_color: '#20a1e5',
    icons: [{ src: withBasePath('/logo/icon.png'), sizes: '500x500', type: 'image/png', purpose: 'any' }],
  };
}
