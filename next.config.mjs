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
 */
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the deploy pipeline uploads the `out/` directory as a
  // static asset version. Requires no middleware / dynamic API routes.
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
