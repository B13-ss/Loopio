const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    tsconfigPath: "./tsconfig.build.json",
  },
  basePath: "/dashboard",
  output: process.env.NEXT_STANDALONE !== "false" ? "standalone" : undefined,
  pageExtensions: ["page.tsx", "page.ts"],
  poweredByHeader: false,
  reactStrictMode: true,
  transpilePackages: ["isomorphic-lib", "backend-lib", "emailo"],
  eslint: {
    // already performed in CI, redundant
    ignoreDuringBuilds: true,
  },
  swcMinify: true,
  images: {
    domains: ["*"],
    unoptimized: true,
  },
  async headers() {
    return [
      {
        // Apply CORS headers to /dashboard/public path
        source: "/public/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/dashboard",
        basePath: false,
        permanent: false,
      },
    ];
  },
  experimental: {
    outputFileTracingRoot: path.join(__dirname, "../../"),
  },
  webpack: (config, { isServer }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "backend-lib": path.resolve(__dirname, "../backend-lib"),
      "isomorphic-lib": path.resolve(__dirname, "../isomorphic-lib"),
    };
    if (isServer) {
      config.externals = [
        ...(Array.isArray(config.externals) ? config.externals : [config.externals].filter(Boolean)),
        /^@temporalio\//,
        /^@clickhouse\//,
        /^@hyperdx\//,
        /^@opentelemetry\//,
        /^@aws-sdk\//,
        /^@googleapis\//,
        /^@sendgrid\//,
        /^@mailchimp\//,
        /^@signalwire\//,
        /^@fastify\//,
        /^@fast-csv\//,
        /^nodemailer(\/|$)/,
        /^postmark(\/|$)/,
        /^twilio(\/|$)/,
        /^resend(\/|$)/,
        /^firebase-admin(\/|$)/,
        /^kafkajs(\/|$)/,
        /^mjml(\/|$)/,
        /^pg(\/|$)/,
        /^google-auth-library(\/|$)/,
        /^sns-payload-validator(\/|$)/,
        /^geo-tz(\/|$)/,
        /^fastify(\/|$)/,
        "pg-error-enum",
        "pg-types",
      ];
    }
    return config;
  },
};

console.log("nextConfig", nextConfig);
module.exports = nextConfig;
