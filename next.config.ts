import type { NextConfig } from "next";

const noindexHeader = [
  {
    key: "X-Robots-Tag",
    value: "noindex, nofollow, noarchive",
  },
];

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self)",
  },
];

const immutableCache = [
  {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
];

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Permanent redirect from non-www apex domain to official www domain
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "vikasaservices.in",
          },
        ],
        destination: "https://www.vikasaservices.in/:path*",
        permanent: true,
      },
      // Permanent redirect from legacy public Vercel production alias to official www domain
      // Unique branch/hash preview deployment hostnames are NOT matched so previews remain testable
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "vikasa-service-two.vercel.app",
          },
        ],
        destination: "https://www.vikasaservices.in/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // Prevent indexing of private, admin, API, tracking, confirmation & offline routes
      { source: "/admin", headers: noindexHeader },
      { source: "/admin/:path*", headers: noindexHeader },
      { source: "/technician", headers: noindexHeader },
      { source: "/technician/:path*", headers: noindexHeader },
      { source: "/track", headers: noindexHeader },
      { source: "/track/:path*", headers: noindexHeader },
      { source: "/request/success/:path*", headers: noindexHeader },
      { source: "/offline", headers: noindexHeader },
      { source: "/api/:path*", headers: noindexHeader },
      // Immutable static asset caching
      { source: "/icons/:path*", headers: immutableCache },
      { source: "/logo/:path*", headers: immutableCache },
      { source: "/showcase/:path*", headers: immutableCache },
      { source: "/og/:path*", headers: immutableCache },
      { source: "/favicon.ico", headers: immutableCache },
    ];
  },
};

export default nextConfig;
