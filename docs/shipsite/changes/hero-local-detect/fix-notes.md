# Hero local detect fix notes

## What changed

- `components/hero.tsx` no longer calls `POST /api/upload/init` and no longer PUTs the photo to any object-storage URL.
- `components/hero.tsx` no longer calls `POST /api/face-analysis`.
- `processFile` resizes the photo in-canvas as before, then hands the in-memory data URL directly to `analyzeFaceImage` from `lib/face-detect`.
- `analyzeFaceImage` runs the MediaPipe Face Landmarker fully in the browser; the only network traffic is the one-time model/WASM asset load (jsDelivr CDN / storage.googleapis.com), never photo bytes.
- The local `FaceAnalysisResult` is mapped into the existing `AnalysisPayload` shape (shape label, probabilities as percentages, facial measurements, merged recommendations) so all existing tabs, bars and lead CTA keep working unchanged.
- Error handling reuses the existing `setError` path; `FaceDetectError` messages (including hints) surface to the user.

## Removed helpers

- `requestUploadInit`, `dataUrlToBlob`, `sha256Hex`, `getFingerprint`, `UploadInfo`, and the `uploadedUrl` state.

## Verification hints

- Network panel should show no `/api/upload/init` and no Supabase/COS domain requests.
- `grep -RInE 'upload/init|supabase' components/hero.tsx` should return nothing.
