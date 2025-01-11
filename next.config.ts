import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  /* config options here */
  images: {
    // unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn-course-minio.classbon.com"
      },
      {
        protocol: 'https',
        hostname: "temp-folder.s3.ir-tbz-sh1.arvanstorage.ir"
      }
    ]
  },
};

export default nextConfig;
