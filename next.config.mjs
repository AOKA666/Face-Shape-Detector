/**
 * Notes for local-inference (MediaPipe Face Landmarker):
 * - Preview/dev builds keep no CSP/security headers, so the public CDN assets
 *   (https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14 WASM runtime
 *   and https://storage.googleapis.com/mediapipe-models/... face_landmarker.task)
 *   load there without any header-based blocking, exactly as before.
 * - Any CSP must include: script-src 'wasm-unsafe-eval'
 *   https://cdn.jsdelivr.net; worker-src blob:; connect-src
 *   https://cdn.jsdelivr.net https://storage.googleapis.com; img-src blob: data:
 *   (the production CSP below does).
 * - next.config headers() are not registered: with `output: "export"` Next.js
 *   never applies them to responses (and flags them as incompatible with
 *   static export at build time), and the host serves the static `out/`
 *   directory directly. The production-only CSP below
 *   (NEXT_PUBLIC_BUILD_ENV=production) is therefore the source of truth for
 *   the production Content-Security-Policy header on the hosting side;
 *   preview/dev never get a CSP.
 * - No Supabase/COS environment variables are required to build or run.
 * - Static export: the preview deploy uploads the produced `out/` directory,
 *   so the build must emit static output. Route handlers are force-static and
 *   middleware.ts was removed (unsupported in static export).
 */
// Production-only Content-Security-Policy (production = builds with
// NEXT_PUBLIC_BUILD_ENV=production). Every host required by the owner's
// analytics tags (lib/site-config.json -> analyticsTags) is allowed in both
// script-src and connect-src:
//   GA4 + Google Tag Manager:  www.googletagmanager.com (gtag.js / gtm.js and
//                              their beacons)
//   GA4 beacons:               *.google-analytics.com
//                              (analytics.google.com kept for GA4 collection)
//   Microsoft Clarity:         *.clarity.ms
//   Cloudflare Web Analytics:  static.cloudflareinsights.com (beacon script)
//                              and cloudflareinsights.com (beacon events)
//   Plausible:                 plausible.shipsolo.io, the script host from
//                              analyticsTags.plausible.src (and its
//                              /api/event endpoint)
// analytics.ahrefs.com is the analytics tag already present in
// app/layout.tsx. 'unsafe-inline' (inline bootstrap scripts and styles),
// 'wasm-unsafe-eval' and the jsdelivr/storage/blob allowances keep the site
// and MediaPipe working, per the notes above.
const productionCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net https://www.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://static.cloudflareinsights.com https://cloudflareinsights.com https://plausible.shipsolo.io https://analytics.ahrefs.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self' https://cdn.jsdelivr.net https://storage.googleapis.com https://www.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.clarity.ms https://static.cloudflareinsights.com https://cloudflareinsights.com https://plausible.shipsolo.io https://analytics.ahrefs.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ")

// Exported so the production header configuration on the hosting side has a
// single source of truth. It is never applied to preview/dev, which keep the
// current no-CSP behavior.
export const productionContentSecurityPolicy = productionCsp

/** @type {import('next').NextConfig} */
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
}

export default nextConfig
