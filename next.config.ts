import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/insights/5-minute-revenue-cliff-missed-calls-voice-ai", destination: "/insights/whatsapp-booking", permanent: true },
      { source: "/insights/95-percent-b2b-deals-won-day-one-founder-authority", destination: "/insights/count-bookings", permanent: true },
      { source: "/insights/why-we-prefer-ai-killed-agency-websites-2026", destination: "/insights/mobile-booking", permanent: true },
      { source: "/services/:path+", destination: "/services", permanent: true },
      { source: "/portfolio", destination: "/work", permanent: true },
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/case-studies/:path*", destination: "/work", permanent: true },
      { source: "/about/abhisek-pani", destination: "/about", permanent: true },
      { source: "/about/next-scale", destination: "/about", permanent: true },
      { source: "/press", destination: "/about", permanent: true },
      { source: "/pricing-studio", destination: "/pricing", permanent: true },
      { source: "/contact", destination: "/start", permanent: true },
      { source: "/compare", destination: "/pricing", permanent: true },
      { source: "/resources", destination: "/insights", permanent: true },
      { source: "/resources/:path*", destination: "/insights", permanent: true },
      { source: "/tools", destination: "/free", permanent: true },
      { source: "/tools/website-cost-calculator", destination: "/free/website-cost-calculator", permanent: true },
      { source: "/tools/seo-audit", destination: "/free/website-grader", permanent: true },
      { source: "/tools/ai-roi-calculator", destination: "/free/ai-automation-finder", permanent: true },
      { source: "/tools/:path*", destination: "/free", permanent: true },
      { source: "/careers/apply", destination: "/careers", permanent: true },
      { source: "/industries", destination: "/services", permanent: true },
      { source: "/industries/:path*", destination: "/services", permanent: true },
      { source: "/locations", destination: "/services", permanent: true },
      { source: "/locations/:path*", destination: "/services", permanent: true },
      { source: "/products", destination: "/services", permanent: true },
      { source: "/products/:path*", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
