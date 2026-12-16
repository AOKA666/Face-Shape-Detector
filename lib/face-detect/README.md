# Browser-side face shape engine (`lib/face-detect`)

Local face shape analysis built on Google's open-source MediaPipe Face
Landmarker (`@mediapipe/tasks-vision`, WASM inference on CPU/WebGL).
Everything runs inside the user's browser tab:

- No photo upload, no server analysis API, no Supabase/COS storage.
- The photo exists only as an in-memory `Blob`/`blob:` URL or data URL while
  the tab is open; nothing is written to storage and nothing is sent anywhere.
- The only network traffic is one-time asset loading (JS/WASM runtime plus the
  `.task` model), never user image bytes.

## Modules

| File | Responsibility |
| --- | --- |
| `types.ts` | Public data contracts (`FaceShapeKey`, `FaceAnalysisResult`, ...). |
| `errors.ts` | `FaceDetectError` with stable machine-readable codes. |
| `measurements.ts` | Aspect-ratio-corrected landmark measurements from the 478 landmarks. |
| `classifier.ts` | Pure six-shape classifier producing probabilities (sum = 1) and percent confidences (sum = 100). |
| `recommendations.ts` | Haircut / beard / glasses suggestions per shape. |
| `engine.ts` | FaceLandmarker wrapper: asset loading, delegate fallback, shared singleton. |
| `detect.ts` | `analyzeFaceImage(input)` end-to-end entry point. |

## Usage

```ts
import { analyzeFaceImage } from "@/lib/face-detect"

// file comes straight from <input type="file"> and stays in memory only
const result = await analyzeFaceImage(file)

result.shape.faceShape // "oval" | "round" | "square" | "heart" | "diamond" | "oblong"
result.probabilities   // Record over the six shapes, values sum to 1
result.confidences     // Record of whole-number percentages (0-100), the six values sum to 100
result.confidence      // confidence percentage of result.shape.faceShape
result.measurements    // faceLengthRatio / foreheadWidthRatio / cheekboneWidthRatio / jawWidthRatio
result.recommendations // { haircuts, beards, glasses }
```

`result.shape.faceShape` matches the contract already consumed by
`lib/analytics/useResultView.ts`, so the existing result panel and analytics
hooks keep working unchanged.

## Asset sources

By default the engine tries, in order:

1. jsDelivr CDN: `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14` plus the official `.task` model on Google Storage.
2. Self-hosted fallback: `/models` (`public/models`, see `public/models/README.md`).

Optional `NEXT_PUBLIC_*` overrides (inlined by Next.js at build time):

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_FACE_LANDMARKER_BASE_URL` | Use a single custom base (e.g. `/models` or another CDN); the model is expected at `${BASE}/face_landmarker.task`. |
| `NEXT_PUBLIC_FACE_LANDMARKER_MODEL_URL` | Override only the model URL. |
| `NEXT_PUBLIC_FACE_LANDMARKER_SOURCE` | `cdn` or `local` to force one source. |

Inference runs with the WebGL delegate and automatically rebuilds with the CPU
delegate when WebGL creation or inference fails. If both asset sources fail, a
`FaceDetectError` with code `asset-load-failed` is thrown so the UI can show a
clear degradation message instead of hanging.

## Privacy invariants (statically checkable)

- This directory contains no network calls carrying image content: no XHR, no
  sendBeacon, no form uploads, no storage SDKs, no storage keys.
- `analyzeFaceImage` rejects remote http(s) URLs by design.

Quick check:

```bash
grep -RInE 'fetch[[:space:]]*\(|XMLHttpRequest|sendBeacon|axios|supabase|FormData' lib/face-detect
# expected: no matches in .ts files
```

## Error codes

| `code` | Meaning |
| --- | --- |
| `unsupported-environment` | Called outside a browser tab (SSR). |
| `asset-load-failed` | WASM runtime or `.task` model could not be loaded from any configured source. |
| `detection-failed` | Image could not be decoded, or landmark inference failed. |
| `no-face-detected` | Image decoded but contained no face. |
