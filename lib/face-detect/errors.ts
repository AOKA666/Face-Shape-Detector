export type FaceDetectErrorCode =
  /** Browser APIs unavailable (e.g. SSR). The engine is browser-only by design. */
  | "unsupported-environment"
  /** WASM runtime, JS bundle or the .task model could not be loaded. */
  | "asset-load-failed"
  /** Landmark inference failed or produced unusable output. */
  | "detection-failed"
  /** Image decoded fine, but no face was found in it. */
  | "no-face-detected"

const CODE_HINTS: Record<FaceDetectErrorCode, string> = {
  "unsupported-environment":
    "The detector only runs inside a browser tab so photo bytes never leave the page.",
  "asset-load-failed":
    "Check the network connection, or self-host the assets under public/models and set NEXT_PUBLIC_FACE_LANDMARKER_SOURCE=local (see lib/face-detect/README.md).",
  "detection-failed": "Try a clearer, front-facing photo in good light.",
  "no-face-detected": "Use a clear, front-facing photo of a single face.",
}

export class FaceDetectError extends Error {
  readonly code: FaceDetectErrorCode

  constructor(
    code: FaceDetectErrorCode,
    message: string,
    options?: { cause?: unknown; omitHint?: boolean },
  ) {
    super(options?.omitHint ? message : `${message} ${CODE_HINTS[code]}`, { cause: options?.cause })
    this.name = "FaceDetectError"
    this.code = code
  }
}
