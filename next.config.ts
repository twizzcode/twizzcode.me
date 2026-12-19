import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatar.vercel.sh",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.twizzcode.me",
        port: "",
        pathname: "/achievements/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "cdn.twizzcode.me",
        port: "",
        pathname: "/projects/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "cdn.twizzcode.me",
        port: "",
        pathname: "/posts/**",
        search: "",
      },
    ],
  },
}

export default nextConfig
