import Image from 'next/image';
import { withBasePath } from '@/lib/shared';

// Exact platform assets; CSS chooses the theme before hydration.
export function Brand() {
  return <span className="brand">
    <Image src={withBasePath('/logo/wide-black.png')} alt="Apikee" width={500} height={250} className="brand-light" priority />
    <Image src={withBasePath('/logo/wide-white.png')} alt="Apikee" width={500} height={250} className="brand-dark" priority />
  </span>;
}
