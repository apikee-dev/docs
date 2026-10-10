import { socialImage } from '@/lib/og';
import { appDescription } from '@/lib/shared';

export const dynamic = 'force-static';
export function GET() {
  return socialImage('Your API. Access, under control.', appDescription);
}
