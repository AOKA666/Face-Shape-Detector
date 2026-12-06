# Self-hosted MediaPipe assets (offline fallback)

This folder is the local fallback for the browser-side face shape engine
(`lib/face-detect`). When the public CDN is unreachable, or when
`NEXT_PUBLIC_FACE_LANDMARKER_SOURCE=local` is set, the engine loads the
runtime and the model from here.

## Expected layout

```
public/models/
  vision_bundle.mjs
  face_landmarker.task
  wasm/
    vision_wasm_internal.js
    vision_wasm_internal.wasm
    vision_wasm_internal_simd.js
    vision_wasm_internal_simd.wasm
```

## Download (pinned to @mediapipe/tasks-vision 0.10.14)

```bash
BASE=https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14
mkdir -p public/models/wasm
curl -fL -o public/models/vision_bundle.mjs "$BASE/vision_bundle.mjs"
curl -fL -o public/models/wasm/vision_wasm_internal.js "$BASE/wasm/vision_wasm_internal.js"
curl -fL -o public/models/wasm/vision_wasm_internal.wasm "$BASE/wasm/vision_wasm_internal.wasm"
curl -fL -o public/models/wasm/vision_wasm_internal_simd.js "$BASE/wasm/vision_wasm_internal_simd.js"
curl -fL -o public/models/wasm/vision_wasm_internal_simd.wasm "$BASE/wasm/vision_wasm_internal_simd.wasm"
curl -fL -o public/models/face_landmarker.task \
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
```

## Notes

- These are runtime assets used by the browser only when detection is first
  used (or served locally for offline-first deployments). The build does not
  require them. If the folder is empty the engine falls back to the CDN and,
  if that also fails, throws a `FaceDetectError` with code `asset-load-failed`.
- The pinned model is Google's official `face_landmarker.task` (float16,
  478 landmarks). Keep the engine's pinned tasks-vision version and these
  assets in sync.
- The engine never uploads photo bytes anywhere; these assets are the only
  downloads related to the detector.
