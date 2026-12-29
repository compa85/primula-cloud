import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  reactStrictMode: true,
  // a static site has no server to optimize images:
  // without this option the build passes but the images do not show
  images: { unoptimized: true },
};

export default withMDX(config);
