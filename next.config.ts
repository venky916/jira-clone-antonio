import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sgp.cloud.appwrite.io",  // ✅ add this
        port: "",
        pathname: "/v1/storage/buckets/**", // ✅ allow all bucket paths
      },
    ],
  },
};

export default nextConfig;
