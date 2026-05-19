/**
 * Landing v2 — Next.js static export.
 *
 * Pivot Egide-OS · Direction D (Cyber Enterprise, Fortinet-inspired).
 * SSG only · no server runtime · deployable to Scaleway Object Storage
 * + Edge or OVH Web Cloud (ADR 017 anti-Vercel).
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  poweredByHeader: false,
};

export default nextConfig;
