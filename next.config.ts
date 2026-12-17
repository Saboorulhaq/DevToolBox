import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      // Old URLs -> new /tools/<category>/<tool-name> structure.
      { source: "/web-dev", destination: "/tools/webdev", permanent: true },
      {
        source: "/web-dev/:slug",
        destination: "/tools/webdev/:slug",
        permanent: true,
      },
      { source: "/tools", destination: "/tools/webdev", permanent: false },
    ];
  },
};

export default nextConfig;
