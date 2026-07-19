import modelMetadata from "@/public/models/digit-cnn-28x28.metadata.json"

export interface DigitPrediction {
  readonly digit: number
  readonly confidence: number
  readonly probabilities: readonly number[]
}

export const DIGIT_MODEL_METADATA = modelMetadata
export const DIGIT_MODEL_INPUT_SIZE = 28

const INPUT_VALUE_COUNT = DIGIT_MODEL_INPUT_SIZE * DIGIT_MODEL_INPUT_SIZE
const CLASS_COUNT = 10
const WASM_FILENAME = "ort-wasm-simd-threaded.wasm"
const RUNTIME_SCRIPT_ID = "onnxruntime-web-wasm"
const RUNTIME_SCRIPT_PATH = "/ort/ort.wasm.min.js"

type OrtModule = typeof import("onnxruntime-web/wasm")

declare global {
  interface Window {
    ort?: OrtModule
  }
}

interface DigitSession {
  readonly ort: OrtModule
  readonly session: import("onnxruntime-web").InferenceSession
}

let runtimePromise: Promise<OrtModule> | undefined
let sessionPromise: Promise<DigitSession> | undefined

async function loadRuntime(): Promise<OrtModule> {
  if (typeof window === "undefined") {
    throw new Error("The ONNX runtime can only load in a browser")
  }

  if (window.ort) return window.ort

  if (!runtimePromise) {
    runtimePromise = new Promise<OrtModule>((resolve, reject) => {
      const staleScript = document.getElementById(RUNTIME_SCRIPT_ID)
      staleScript?.remove()

      const script = document.createElement("script")
      script.id = RUNTIME_SCRIPT_ID
      script.src = new URL(RUNTIME_SCRIPT_PATH, window.location.origin).href
      script.async = true
      script.addEventListener(
        "load",
        () => {
          if (window.ort) {
            resolve(window.ort)
          } else {
            reject(new Error("ONNX Runtime loaded without exposing its browser API"))
          }
        },
        { once: true },
      )
      script.addEventListener(
        "error",
        () => reject(new Error("ONNX Runtime script could not be loaded")),
        { once: true },
      )
      document.head.append(script)
    }).catch((error: unknown) => {
      runtimePromise = undefined
      document.getElementById(RUNTIME_SCRIPT_ID)?.remove()
      throw error
    })
  }

  return runtimePromise
}

async function createSession(): Promise<DigitSession> {
  const ort = await loadRuntime()
  const runtimeBaseUrl = new URL("/ort/", window.location.origin)

  ort.env.wasm.numThreads = 1
  ort.env.wasm.proxy = false
  ort.env.wasm.wasmPaths = {
    wasm: new URL(WASM_FILENAME, runtimeBaseUrl).href,
  }

  const session = await ort.InferenceSession.create(DIGIT_MODEL_METADATA.artifact.path, {
    executionProviders: ["wasm"],
    graphOptimizationLevel: "all",
  })

  if (!session.inputNames.includes(DIGIT_MODEL_METADATA.input.name)) {
    throw new Error(`Digit model input '${DIGIT_MODEL_METADATA.input.name}' was not found`)
  }

  if (!session.outputNames.includes(DIGIT_MODEL_METADATA.output.name)) {
    throw new Error(`Digit model output '${DIGIT_MODEL_METADATA.output.name}' was not found`)
  }

  return { ort, session }
}

async function getSession(): Promise<DigitSession> {
  if (!sessionPromise) {
    sessionPromise = createSession().catch((error: unknown) => {
      sessionPromise = undefined
      throw error
    })
  }

  return sessionPromise
}

export async function loadDigitModel(): Promise<void> {
  await getSession()
}

export function resetDigitModel(): void {
  sessionPromise = undefined
}

function validatePixels(pixels: readonly number[] | Float32Array): void {
  if (pixels.length !== INPUT_VALUE_COUNT) {
    throw new RangeError(
      `Digit model expects ${INPUT_VALUE_COUNT} pixels, received ${pixels.length}`,
    )
  }

  pixels.forEach((pixel, index) => {
    if (!Number.isFinite(pixel) || pixel < 0 || pixel > 1) {
      throw new RangeError(`Pixel ${index} must be a finite number between 0 and 1`)
    }
  })
}

/** Classifies a centered 28x28 grayscale digit with values in [0, 1]. */
export async function predictDigit(
  pixels: readonly number[] | Float32Array,
): Promise<DigitPrediction> {
  validatePixels(pixels)

  const { ort, session } = await getSession()
  const inputValues = pixels instanceof Float32Array ? pixels : Float32Array.from(pixels)
  const inputTensor = new ort.Tensor("float32", inputValues, [
    1,
    1,
    DIGIT_MODEL_INPUT_SIZE,
    DIGIT_MODEL_INPUT_SIZE,
  ])
  const results = await session.run({
    [DIGIT_MODEL_METADATA.input.name]: inputTensor,
  })
  const output = results[DIGIT_MODEL_METADATA.output.name]

  if (!output || output.data.length !== CLASS_COUNT) {
    throw new Error("Digit model returned an invalid probability tensor")
  }

  const rawProbabilities: number[] = []
  for (let index = 0; index < output.data.length; index += 1) {
    rawProbabilities.push(Number(output.data[index]))
  }
  if (rawProbabilities.some((probability) => !Number.isFinite(probability) || probability < 0)) {
    throw new Error("Digit model returned non-finite probabilities")
  }

  const probabilityTotal = rawProbabilities.reduce((sum, probability) => sum + probability, 0)
  if (!Number.isFinite(probabilityTotal) || probabilityTotal <= 0) {
    throw new Error("Digit model returned an empty probability distribution")
  }

  const probabilities = rawProbabilities.map((probability) => probability / probabilityTotal)
  let digit = 0
  for (let classIndex = 1; classIndex < CLASS_COUNT; classIndex += 1) {
    if (probabilities[classIndex] > probabilities[digit]) {
      digit = classIndex
    }
  }

  return {
    digit,
    confidence: probabilities[digit],
    probabilities,
  }
}
