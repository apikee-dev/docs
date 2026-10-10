import type { ReactNode } from 'react';

/**
 * The landing page ships its own header and footer (see `page.tsx`), so this
 * route group intentionally does not wrap children in Fumadocs' HomeLayout.
 */
export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
