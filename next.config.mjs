/** @type {import('next').NextConfig} */

// Analytics vendor hosts (kept in sync with lib/site-config.json analyticsTags):
// GA4/GTM: www.googletagmanager.com, *.google-analytics.com
// Clarity: *.clarity.ms
// Cloudflare Web Analytics: static.cloudflareinsights.com, cloudflareinsights.com
// Plausible: plausible.shipsolo.io
const CSP_HEADER = {
  key: "Content-Security-Policy",
  value: [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://static.cloudflareinsights.com https://cloudflareinsights.com https://plausible.shipsolo.io",
    "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://cloudflareinsights.com https://plausible.shipsolo.io",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://*.google-analytics.com https://www.google-analytics.com",
    "font-src 'self' data:",
    "frame-src 'self' https://www.googletagmanager.com",
  ].join("; "),
}

const isProductionBuild = process.env.NEXT_PUBLIC_BUILD_ENV === "production"

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    // Production-only: preview/dev builds get no CSP, preserving current behavior.
    if (!isProductionBuild) {
      return []
    }
    return [
      {
        source: "/:path*",
        headers: [CSP_HEADER],
      },
    ]
  },
}

export default nextConfig
