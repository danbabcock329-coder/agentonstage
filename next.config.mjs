/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/og/[slug]": ["./content/use-cases/**/*"],
  },
};

export default nextConfig;
