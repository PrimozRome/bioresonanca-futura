/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Chakra priporoča — naloži se samo tisto, kar stran dejansko uporablja
  experimental: {
    optimizePackageImports: ["@chakra-ui/react"],
  },
  async redirects() {
    return [
      // 301 preusmeritve s stare Wix strani
      { source: "/zdravljenje", destination: "/terapije", permanent: true },
      { source: "/links", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
