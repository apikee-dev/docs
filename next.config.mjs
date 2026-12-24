import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

// Set at build time when serving beneath a URL prefix, such as a GitHub
// Pages project site at https://<owner>.github.io/<repo>/.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  reactStrictMode: true,
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default withMDX(config);
