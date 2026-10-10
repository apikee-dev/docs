import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

// Set at build time when hosting the container beneath a URL prefix.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const config = {
  output: 'standalone',
  reactStrictMode: true,
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default withMDX(config);
