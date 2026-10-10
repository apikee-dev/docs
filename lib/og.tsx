import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export async function socialImage(title: string, description: string) {
  const logo = await readFile(join(process.cwd(), 'public/logo/wide-white.png'));
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: '52px 70px', background: '#0c1c29', color: '#edf5fa', fontFamily: 'sans-serif', borderBottom: '12px solid #20a1e5' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        {/* ImageResponse embeds the original platform logo directly. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo.toString('base64')}`} width={180} height={90} alt="Apikee" />
        <span style={{ fontSize: 23, color: '#9eb9cc', borderLeft: '1px solid #395163', paddingLeft: 28 }}>DOCUMENTATION</span>
      </div>
      <div style={{ display: 'flex', fontSize: 62, fontWeight: 700, letterSpacing: '-2px', lineHeight: 1.1, marginTop: 40 }}>{title}</div>
      <div style={{ display: 'flex', fontSize: 25, lineHeight: 1.5, color: '#b3c9d8', marginTop: 24, maxWidth: 990 }}>{description}</div>
      <div style={{ display: 'flex', marginTop: 'auto', fontSize: 19, color: '#68c7fc' }}>API keys · SDKs · Self-hosting · API management</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
