import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Brand } from '@/components/brand';
import { githubUrl } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: { title: <><Brand /><span className="brand-label">Docs</span></>, transparentMode: 'none' },
    githubUrl,
  };
}
