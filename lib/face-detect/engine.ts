import { FaceDetectError } from "./errors"

/**
 * Browser-side wrapper around Google's open-source MediaPipe Face Landmarker
 * (@mediapipe/tasks-vision, WASM inference on CPU/WebGL).
 *
 * The runtime bundle is loaded at runtime from a CDN (jsDelivr by default) or
 * from a self-hosted copy under /models. It is intentionally not a static npm
 * import: the build stays dependency-free, and the page keeps working offline
 * once the assets are cached or served from public/models. The dynamic import
 * carries the webpackIgnore magic comment so webpack never tries to resolve
 * the remote URL at build time.
 *
 * Asset downloads (JS/WASM runtime and the .task model) are the only network
 * traffic this module triggers; user photo bytes never leave the page and are
 * never requested here.
 */

const TASKS_VISION_VERSION = "0.10.14"
const CDN_BASE_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${TASKS_VISION_VERSION}`
const CDN_MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
const LOCAL_BASE_URL = "/models"
const LOCAL_MODEL_URL = `${LOCAL_BASE_URL}/face_landmarker.task`

// Referenced literally (not via process.env[name]) so Next.js inlines the
// NEXT_PUBLIC_* values into the client bundle at build time.
const ENV_BASE_URL = process.env.NEXT_PUBLIC_FACE_LANDMARKER_BASE_URL
const ENV_MODEL_URL = process.env.NEXT_PUBLIC_FACE_LANDMARKER_MODEL_URL
const ENV_SOURCE = process.env.NEXT_PUBLIC_FACE_LANDMARKER_SOURCE

export type FaceEngineSource = "cdn" | "local"

type Delegate = "GPU" | "CPU"

interface NormalizedLandmark {
  x: number
  y: number
  z: number
}

type DetectImageSource =
  | HTMLImageElement
  | HTMLCanvasElement
  | ImageBitmap
  | OffscreenCanvas
  | HTMLVideoElement

interface FaceLandmarkerLike {
  detect(image: DetectImageSource): { faceLandmarks?: NormalizedLandmark[][] }
  close(): void
}

interface WasmFilesetLike {
  wasmLoaderPath: string
  wasmBinaryPath: string
}

interface VisionBundleLike {
  FilesetResolver: {
    forVisionTasks(wasmBasePath: string): Promise<WasmFilesetLike>
  }
  FaceLandmarker: {
    createFromOptions(fileset: WasmFilesetLike, options: Record<string, unknown>): Promise<FaceLandmarkerLike>
  }
}

interface AssetPlan {
  id: FaceEngineSource
  baseUrl: string
  modelUrl: string
}

function resolveAssetPlans(): AssetPlan[] {
  if (ENV_BASE_URL) {
    return [
      {
        id: "local",
        baseUrl: ENV_BASE_URL,
        modelUrl: ENV_MODEL_URL || `${ENV_BASE_URL}/face_landmarker.task`,
      },
    ]
  }

  const cdn: AssetPlan = { id: "cdn", baseUrl: CDN_BASE_URL, modelUrl: ENV_MODEL_URL || CDN_MODEL_URL }
  const local: AssetPlan = { id: "local", baseUrl: LOCAL_BASE_URL, modelUrl: ENV_MODEL_URL || LOCAL_MODEL_URL }

  if (ENV_SOURCE === "local") return [local]
  if (ENV_SOURCE === "cdn") return [cdn]
  // Default: public CDN first, local public/models copy as the offline fallback.
  return [cdn, local]
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

interface GlCanvasProbe {
  canvas: HTMLCanvasElement
  hasWebGL2: boolean
  hasWebGL: boolean
}

/**
 * Creates a fresh DOM <canvas> (instead of letting MediaPipe create a 1x1
 * OffscreenCanvas, whose WebGL context is null or lost in several browsers)
 * and probes whether WebGL2 / WebGL is actually available on this device.
 */
function createGlCanvasProbe(): GlCanvasProbe | null {
  if (typeof document === "undefined") return null
  const canvas = document.createElement("canvas")
  canvas.width = 1
  canvas.height = 1

  try {
    if (canvas.getContext("webgl2")) {
      return { canvas, hasWebGL2: true, hasWebGL: true }
    }
  } catch {
    // Fall through to WebGL1 probe.
  }

  try {
    if (canvas.getContext("webgl")) {
      return { canvas, hasWebGL2: false, hasWebGL: true }
    }
  } catch {
    // No WebGL available.
  }

  return { canvas, hasWebGL2: false, hasWebGL: false }
}

function isWebGlContextError(error: unknown): boolean {
  const text = describeError(error)
  return /activeTexture|GLctx|webgl|context lost|No OpenGL canvas/i.test(text)
}

async function importVisionBundle(baseUrl: string): Promise<VisionBundleLike> {
  if (typeof window === "undefined") {
    throw new FaceDetectError(
      "unsupported-environment",
      "The MediaPipe runtime can only be loaded inside a browser tab.",
    )
  }

  const bundleUrl = `${baseUrl}/vision_bundle.mjs`
  try {
    const bundle = await import(/* webpackIgnore: true */ bundleUrl)
    return bundle as VisionBundleLike
  } catch (error) {
    throw new FaceDetectError("asset-load-failed", `Could not load the MediaPipe runtime from ${bundleUrl}.`, {
      cause: error,
    })
  }
}

/**
 * Lazily initialized engine wrapper. Loads assets CDN-first with a local
 * /models fallback, prefers the WebGL delegate and automatically rebuilds on
 * the CPU delegate when WebGL creation or inference fails.
 */
export class FaceShapeEngine {
  private landmarker: FaceLandmarkerLike | null = null
  private loadPromise: Promise<FaceLandmarkerLike> | null = null
  private delegate: Delegate = "GPU"

  async load(): Promise<FaceLandmarkerLike> {
    if (this.landmarker) return this.landmarker
    if (!this.loadPromise) {
      this.loadPromise = this.createLandmarker().finally(() => {
        this.loadPromise = null
      })
    }
    return this.loadPromise
  }

  /** Runs landmark inference and returns the first detected face. */
  async detectLandmarks(image: DetectImageSource): Promise<NormalizedLandmark[]> {
    const landmarker = await this.load()
    try {
      return this.extractFirstFace(landmarker.detect(image))
    } catch (error) {
      if (error instanceof FaceDetectError) throw error

      if (this.delegate !== "GPU") {
        console.error("[face-detect] CPU inference failed:", error)
        // Drop the potentially corrupted WASM/graph instance so the next upload starts fresh.
        this.dispose()
        if (isWebGlContextError(error)) {
          throw new FaceDetectError(
            "detection-failed",
            "WebGL could not be initialized in this browser, which MediaPipe requires even in CPU mode. Enable graphics/hardware acceleration in your browser settings or try another browser or device.",
            { cause: error, omitHint: true },
          )
        }
        throw new FaceDetectError(
          "detection-failed",
          `Face landmark inference failed (${describeError(error)}).`,
          { cause: error },
        )
      }

      console.warn("[face-detect] GPU inference failed, retrying on CPU:", error)
      // Some devices fail on the first WebGL inference even though creation
      // succeeded; rebuild once with a fresh DOM canvas and the CPU delegate.
      this.dispose()
      this.delegate = "CPU"
      try {
        const cpuLandmarker = await this.load()
        return this.extractFirstFace(cpuLandmarker.detect(image))
      } catch (retryError) {
        if (retryError instanceof FaceDetectError) throw retryError
        console.error("[face-detect] CPU retry failed:", retryError)
        this.dispose()
        if (isWebGlContextError(retryError)) {
          throw new FaceDetectError(
            "detection-failed",
            "WebGL could not be initialized in this browser, which MediaPipe requires even in CPU mode. Enable graphics/hardware acceleration in your browser settings or try another browser or device.",
            { cause: retryError, omitHint: true },
          )
        }
        throw new FaceDetectError(
          "detection-failed",
          `Face landmark inference failed on both WebGL and CPU (${describeError(retryError)}).`,
          { cause: retryError },
        )
      }
    }
  }

  dispose(): void {
    try {
      this.landmarker?.close()
    } catch {
      // closing twice is harmless
    }
    this.landmarker = null
    this.loadPromise = null
  }

  private extractFirstFace(result: { faceLandmarks?: NormalizedLandmark[][] }): NormalizedLandmark[] {
    const face = result?.faceLandmarks?.[0]
    if (!face || face.length === 0) {
      throw new FaceDetectError("no-face-detected", "No face was found in the photo.")
    }
    return face
  }

  /** Releases the active MediaPipe instance and all GPU resources. */
  async release(): Promise<void> {
    this.dispose()
  }

  private async createLandmarker(): Promise<FaceLandmarkerLike> {
    const failures: string[] = []

    for (const plan of resolveAssetPlans()) {
      try {
        const vision = await importVisionBundle(plan.baseUrl)
        const fileset = await vision.FilesetResolver.forVisionTasks(`${plan.baseUrl}/wasm`)
        const landmarker = await this.createFromOptions(vision, fileset, plan.modelUrl)
        this.landmarker = landmarker
        return landmarker
      } catch (error) {
        if (
          error instanceof FaceDetectError &&
          (error.code === "unsupported-environment" || error.code === "detection-failed")
        ) {
          throw error
        }
        failures.push(`[${plan.id}] ${describeError(error)}`)
      }
    }

    throw new FaceDetectError(
      "asset-load-failed",
      `Could not load the face detection assets. Attempts: ${failures.join("; ") || "none"}.`,
    )
  }

  private async createFromOptions(
    vision: VisionBundleLike,
    fileset: WasmFilesetLike,
    modelUrl: string,
  ): Promise<FaceLandmarkerLike> {
    const initialProbe = createGlCanvasProbe()
    if (initialProbe && !initialProbe.hasWebGL) {
      throw new FaceDetectError(
        "detection-failed",
        "WebGL is unavailable in this browser, which MediaPipe requires for face detection. Enable graphics/hardware acceleration in your browser settings or try another browser or device.",
        { omitHint: true },
      )
    }

    // Prefer GPU only when WebGL2 is available; otherwise go straight to CPU
    // with a fresh DOM canvas so GPU init failures do not corrupt shared GL state.
    const preferGpu = this.delegate === "GPU" && (initialProbe?.hasWebGL2 ?? true)
    const delegates: Delegate[] = preferGpu ? ["GPU", "CPU"] : ["CPU"]
    const failures: string[] = []

    for (let i = 0; i < delegates.length; i++) {
      const delegate = delegates[i]
      const probe = i === 0 ? initialProbe : createGlCanvasProbe()
      try {
        const landmarker = await vision.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: modelUrl, delegate },
          ...(probe?.hasWebGL ? { canvas: probe.canvas } : {}),
          runningMode: "IMAGE",
          numFaces: 1,
          outputFaceBlendshapes: false,
          outputFacialTransformationMatrixes: false,
        })
        this.delegate = delegate
        return landmarker
      } catch (error) {
        console.warn(`[face-detect] createFromOptions failed for ${delegate}:`, {
          error,
          hasWebGL2: probe?.hasWebGL2,
          hasWebGL: probe?.hasWebGL,
        })
        failures.push(`${delegate}: ${describeError(error)}`)
      }
    }

    throw new FaceDetectError(
      "asset-load-failed",
      `The face landmarker model could not be initialized from ${modelUrl}. Details: ${failures.join("; ")}.`,
    )
  }
}

let sharedEngine: FaceShapeEngine | null = null

export function getSharedFaceEngine(): FaceShapeEngine {
  if (!sharedEngine) {
    sharedEngine = new FaceShapeEngine()
  }
  return sharedEngine
}
