'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiDotnet, SiNodedotjs, SiOpenjdk, SiPython } from 'react-icons/si';
import { appReleasesUrl, dashboardImageUrl, dockerHubUrl, ghcrUrl, sdkPackages } from '@/lib/packages';

const icons = { node: SiNodedotjs, python: SiPython, java: SiOpenjdk, dotnet: SiDotnet };

function RegistryBadge({ src, label }: { src: string; label: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  // Registry badges refresh independently of the static docs build.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={label} loading="lazy" height={20} onError={() => setFailed(true)} />;
}

export function PackageLinks({ sdk }: { sdk?: string }) {
  const packages = sdk ? sdkPackages.filter((pkg) => pkg.id === sdk) : sdkPackages;
  return (
    <div className="package-directory not-prose">
      <div className={`package-grid${sdk ? ' package-grid-single' : ''}`}>
        {packages.map((pkg) => {
          const Icon = icons[pkg.id as keyof typeof icons];
          return <article className="package-card" key={pkg.id}>
            <div className="package-card-heading"><Icon size={26} aria-hidden="true" /><span>{pkg.provider}</span></div>
            <a className="package-title" href={pkg.url} target="_blank" rel="noopener noreferrer">{pkg.name}<ArrowUpRight size={17} aria-hidden="true" /></a>
            <p>{pkg.frameworks}</p><code>{pkg.command}</code>
            <a className="package-badges" href={pkg.url} target="_blank" rel="noopener noreferrer" aria-label={`${pkg.name} version and statistics on ${pkg.provider}`}>
              <RegistryBadge src={pkg.versionBadge} label={`${pkg.provider} latest published version`} />
              {'statsBadge' in pkg && pkg.statsBadge && <RegistryBadge src={pkg.statsBadge} label={pkg.statsLabel!} />}
            </a>
            <div className="package-card-links"><a href={pkg.url} target="_blank" rel="noopener noreferrer">View on {pkg.provider}<ArrowUpRight size={13} aria-hidden="true" /></a>{!sdk && <Link href={`/docs/sdks/${pkg.id}`}>Guide <ArrowRight size={13} aria-hidden="true" /></Link>}</div>
          </article>;
        })}
      </div>
      {!sdk && <div className="container-package"><div><span className="container-label">SELF-HOSTED</span><strong>Apikee server</strong><code>docker pull usmhic/apikee:latest</code></div><div className="container-package-links"><a href={dockerHubUrl} target="_blank" rel="noopener noreferrer">Docker Hub <ArrowUpRight size={14} aria-hidden="true" /></a><a href={ghcrUrl} target="_blank" rel="noopener noreferrer">GHCR <ArrowUpRight size={14} aria-hidden="true" /></a><a href={dockerHubUrl} target="_blank" rel="noopener noreferrer"><RegistryBadge src="https://img.shields.io/docker/pulls/usmhic/apikee" label="Docker Hub total pulls" /></a></div></div>}
      {!sdk && <div className="container-package"><div><span className="container-label">WEB DASHBOARD</span><strong>Apikee web dashboard</strong><code>docker pull ghcr.io/apikee-dev/apikee-web:latest</code></div><div className="container-package-links"><a href={dashboardImageUrl} target="_blank" rel="noopener noreferrer">GHCR <ArrowUpRight size={14} aria-hidden="true" /></a><Link href="/docs/apps/web-dashboard">Guide <ArrowRight size={14} aria-hidden="true" /></Link></div></div>}
      {!sdk && <div className="container-package"><div><span className="container-label">DESKTOP & MOBILE</span><strong>Windows, macOS, Android and iOS apps</strong><code>github.com/apikee-dev/platform/releases</code></div><div className="container-package-links"><a href={appReleasesUrl} target="_blank" rel="noopener noreferrer">Downloads <ArrowUpRight size={14} aria-hidden="true" /></a><Link href="/docs/apps">Guide <ArrowRight size={14} aria-hidden="true" /></Link></div></div>}
    </div>
  );
}
