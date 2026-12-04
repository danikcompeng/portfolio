import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  devIndicators: false,
  partialPrefetching: true,
  images: {
    // AVIF first, WebP as the fallback (Next 16 serves WebP only by default).
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  // The case studies were removed in round 21. Temporary (307), so old links still land on
  // their project on the home page.
  async redirects() {
    return ["bitewise", "ascend", "orbit"].map((slug) => ({
      source: `/work/${slug}`,
      destination: `/#${slug}`,
      permanent: false,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
