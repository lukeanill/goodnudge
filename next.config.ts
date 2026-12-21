import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Card backgrounds: browsers keep them a day (then refresh in the background), the CDN keeps them until the next deploy.
  // Not "immutable", because the file names stay the same when the art changes.
  async headers() {
    return [
      {
        source: "/bg/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
