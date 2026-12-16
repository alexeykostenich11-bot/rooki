import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the landing page styled even if a separate CSS request times out.
  experimental: { inlineCss: true },
  async redirects() {
    // Старая страница регистрации мастеров больше не нужна
    return [{ source: "/register", destination: "/", permanent: false }];
  },
};

export default nextConfig;
