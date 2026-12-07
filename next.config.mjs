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
