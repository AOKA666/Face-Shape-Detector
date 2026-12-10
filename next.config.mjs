/**
 * Notes for local-inference (MediaPipe Face Landmarker):
 * - No CSP/security headers are configured here, so the public CDN assets
 *   (https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14 WASM runtime
 *   and https://storage.googleapis.com/mediapipe-models/... face_landmarker.task)
 *   load without any header-based blocking.
 * - If a CSP is ever added, it must include: script-src 'wasm-unsafe-eval'
 *   https://cdn.jsdelivr.net; worker-src blob:; connect-src
 *   https://cdn.jsdelivr.net https://storage.googleapis.com; img-src blob: data:
 * - No Supabase/COS environment variables are required to build or run.
 * - Static export: the preview deploy uploads the produced `out/` directory,
 *   so the build must emit static output. Route handlers are force-static and
 *   middleware.ts was removed (unsupported in static export).
 */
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
  output: "export",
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
