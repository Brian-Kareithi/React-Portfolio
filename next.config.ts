import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { viewTransition: true },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ppkfgsakvcijmmhjwbcz.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/expertise", destination: "/how-i-work", permanent: true },
      { source: "/techstack", destination: "/how-i-work", permanent: true },
      { source: "/engineering", destination: "/how-i-work", permanent: true },
      { source: "/hobbies", destination: "/homelab", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      // Media in public/ keeps its file name when replaced, so cache for a day and revalidate in the
      // background for a week, rather than "immutable". Stops the hero reel re-downloading mid-loop.
      ...["/hero/:path*", "/projects/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      })),
      {
        source: "/favicon.ico",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
