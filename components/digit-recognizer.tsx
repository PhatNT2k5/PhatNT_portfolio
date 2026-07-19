"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react"
import {
  DIGIT_MODEL_INPUT_SIZE,
  DIGIT_MODEL_METADATA,
  loadDigitModel,
  predictDigit,
  resetDigitModel,
  type DigitPrediction,
} from "@/lib/digit-recognizer"

const CANVAS_SIZE = 560
const MODEL_SIZE = DIGIT_MODEL_INPUT_SIZE
const MODEL_DRAW_SIZE = 22
const LIVE_INFERENCE_INTERVAL_MS = 80

type InferenceMode = "live" | "final"
type InferenceStatus = "loading" | "idle" | "tracking" | "processing" | "ready" | "error"
type ModelStatus = "loading" | "ready" | "error"

interface Point {
  readonly x: number
  readonly y: number
}

interface InkBounds {
  readonly minX: number
  readonly minY: number
  readonly maxX: number
  readonly maxY: number
}

interface InferenceRequest {
  readonly generation: number
  readonly mode: InferenceMode
  readonly pixels: Float32Array
  readonly sequence: number
}

export function DigitRecognizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawingRef = useRef(false)
  const mountedRef = useRef(false)
  const activePointerIdRef = useRef<number | null>(null)
  const lastPointRef = useRef<Point | null>(null)
  const inkBoundsRef = useRef<InkBounds | null>(null)
  const modelCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const liveTimerRef = useRef<number | null>(null)
  const liveFrameRef = useRef<number | null>(null)
  const lastLiveInferenceAtRef = useRef(0)
  const inferenceGenerationRef = useRef(0)
  const requestSequenceRef = useRef(0)
  const latestRequestSequenceRef = useRef(0)
  const pendingInferenceRef = useRef<InferenceRequest | null>(null)
  const inferenceRunningRef = useRef(false)
  const modelStatusRef = useRef<ModelStatus>("loading")
  const [prediction, setPrediction] = useState<DigitPrediction | null>(null)
  const [status, setStatus] = useState<InferenceStatus>("loading")
  const [modelStatus, setModelStatus] = useState<ModelStatus>("loading")
  const [modelError, setModelError] = useState("")
  const [hasInk, setHasInk] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [announcement, setAnnouncement] = useState("Loading the local ONNX digit model.")

  const cancelScheduledInference = useCallback(() => {
    if (liveTimerRef.current !== null) {
      window.clearTimeout(liveTimerRef.current)
      liveTimerRef.current = null
    }

    if (liveFrameRef.current !== null) {
      window.cancelAnimationFrame(liveFrameRef.current)
      liveFrameRef.current = null
    }
  }, [])

  const invalidateInference = useCallback(() => {
    inferenceGenerationRef.current += 1
    requestSequenceRef.current += 1
    latestRequestSequenceRef.current = requestSequenceRef.current
    pendingInferenceRef.current = null
  }, [])

  const drainInferenceQueue = useCallback(async () => {
    if (inferenceRunningRef.current) return

    inferenceRunningRef.current = true
    try {
      while (pendingInferenceRef.current) {
        const request = pendingInferenceRef.current
        pendingInferenceRef.current = null

        try {
          const nextPrediction = await predictDigit(request.pixels)
          const isCurrent =
            mountedRef.current &&
            request.generation === inferenceGenerationRef.current &&
            request.sequence === latestRequestSequenceRef.current

          if (!isCurrent) continue

          modelStatusRef.current = "ready"
          setModelStatus("ready")
          setModelError("")
          setPrediction(nextPrediction)
          setStatus(request.mode === "live" ? "tracking" : "ready")
          if (request.mode === "final") {
            setAnnouncement(
              `Predicted digit ${nextPrediction.digit} with ${Math.round(nextPrediction.confidence * 100)} percent confidence.`,
            )
          }
        } catch {
          const isCurrent =
            mountedRef.current &&
            request.generation === inferenceGenerationRef.current &&
            request.sequence === latestRequestSequenceRef.current

          if (!isCurrent) continue

          modelStatusRef.current = "error"
          setModelStatus("error")
          setModelError("The local ONNX runtime could not complete inference.")
          setPrediction(null)
          setStatus("error")
          setAnnouncement("The local ONNX digit model failed. Use Retry Model to try again.")
        }
      }
    } finally {
      inferenceRunningRef.current = false
    }
  }, [])

  const initializeModel = useCallback(async (forceReload = false): Promise<boolean> => {
    if (forceReload) resetDigitModel()

    modelStatusRef.current = "loading"
    setModelStatus("loading")
    setModelError("")
    setStatus("loading")
    setAnnouncement("Loading the local ONNX digit model.")

    try {
      await loadDigitModel()
      if (!mountedRef.current) return false

      modelStatusRef.current = "ready"
      setModelStatus("ready")
      setStatus(drawingRef.current ? "tracking" : inkBoundsRef.current ? "processing" : "idle")
      setAnnouncement("Local CNN digit model ready. Draw a digit to start recognition.")
      return true
    } catch {
      if (!mountedRef.current) return false

      modelStatusRef.current = "error"
      setModelStatus("error")
      setModelError("The model or WebAssembly runtime could not be loaded.")
      setStatus("error")
      setAnnouncement("The local ONNX digit model could not be loaded. Use Retry Model to try again.")
      return false
    }
  }, [])

  useEffect(() => {
    mountedRef.current = true
    const modelLoadTimer = window.setTimeout(() => {
      void initializeModel()
    }, 0)

    return () => {
      window.clearTimeout(modelLoadTimer)
      mountedRef.current = false
      cancelScheduledInference()
      invalidateInference()
    }
  }, [cancelScheduledInference, initializeModel, invalidateInference])

  const queueInference = useCallback(
    (mode: InferenceMode, pixels: Float32Array) => {
      if (modelStatusRef.current === "error") return

      const sequence = requestSequenceRef.current + 1
      requestSequenceRef.current = sequence
      latestRequestSequenceRef.current = sequence
      pendingInferenceRef.current = {
        generation: inferenceGenerationRef.current,
        mode,
        pixels,
        sequence,
      }

      if (mode === "final") {
        setStatus(modelStatusRef.current === "loading" ? "loading" : "processing")
      }
      void drainInferenceQueue()
    },
    [drainInferenceQueue],
  )

  const runInference = useCallback(
    (mode: InferenceMode) => {
      const canvas = canvasRef.current
      if (!canvas || modelStatusRef.current === "error") return

      if (!modelCanvasRef.current) {
        const modelCanvas = document.createElement("canvas")
        modelCanvas.width = MODEL_SIZE
        modelCanvas.height = MODEL_SIZE
        modelCanvasRef.current = modelCanvas
      }

      const pixels = extractModelPixels(canvas, inkBoundsRef.current, modelCanvasRef.current)
      if (!pixels) {
        setPrediction(null)
        setStatus(modelStatusRef.current === "loading" ? "loading" : "idle")
        if (mode === "final") setAnnouncement("No digit was detected.")
        return
      }

      queueInference(mode, pixels)
    },
    [queueInference],
  )

  const scheduleLiveInference = useCallback(() => {
    if (
      modelStatusRef.current === "error" ||
      liveTimerRef.current !== null ||
      liveFrameRef.current !== null
    ) {
      return
    }

    const generation = inferenceGenerationRef.current
    const elapsed = performance.now() - lastLiveInferenceAtRef.current
    const delay = Math.max(0, LIVE_INFERENCE_INTERVAL_MS - elapsed)

    liveTimerRef.current = window.setTimeout(() => {
      liveTimerRef.current = null
      liveFrameRef.current = window.requestAnimationFrame((timestamp) => {
        liveFrameRef.current = null
        if (generation !== inferenceGenerationRef.current || !drawingRef.current) return

        lastLiveInferenceAtRef.current = timestamp
        runInference("live")
      })
    }, delay)
  }, [runInference])

  const startDrawing = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (event.button !== 0 || !event.isPrimary || drawingRef.current) return

    event.preventDefault()
    cancelScheduledInference()
    invalidateInference()
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = getCanvasPoint(event)
    drawingRef.current = true
    activePointerIdRef.current = event.pointerId
    lastPointRef.current = point
    drawDot(event.currentTarget, point)
    inkBoundsRef.current = expandInkBounds(
      inkBoundsRef.current,
      point,
      getBrushWidth(event.currentTarget) / 2 + 2,
      event.currentTarget,
    )
    setHasInk(true)
    setIsDrawing(true)
    setStatus(
      modelStatusRef.current === "error"
        ? "error"
        : modelStatusRef.current === "loading"
          ? "loading"
          : "tracking",
    )
    scheduleLiveInference()
  }

  const continueDrawing = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || activePointerIdRef.current !== event.pointerId) return

    event.preventDefault()
    const point = getCanvasPoint(event)
    const previousPoint = lastPointRef.current ?? point
    drawLine(event.currentTarget, previousPoint, point)
    lastPointRef.current = point
    const brushRadius = getBrushWidth(event.currentTarget) / 2 + 2
    inkBoundsRef.current = expandInkBounds(
      expandInkBounds(inkBoundsRef.current, previousPoint, brushRadius, event.currentTarget),
      point,
      brushRadius,
      event.currentTarget,
    )
    scheduleLiveInference()
  }

  const stopDrawing = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || activePointerIdRef.current !== event.pointerId) return

    cancelScheduledInference()
    drawingRef.current = false
    activePointerIdRef.current = null
    lastPointRef.current = null
    setIsDrawing(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    runInference("final")
  }

  const cancelDrawing = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== event.pointerId) return

    cancelScheduledInference()
    drawingRef.current = false
    activePointerIdRef.current = null
    lastPointRef.current = null
    setIsDrawing(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    runInference("final")
  }

  const clearCanvas = () => {
    cancelScheduledInference()
    invalidateInference()
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (canvas && context) {
      context.clearRect(0, 0, canvas.width, canvas.height)
    }
    drawingRef.current = false
    activePointerIdRef.current = null
    lastPointRef.current = null
    inkBoundsRef.current = null
    lastLiveInferenceAtRef.current = 0
    setHasInk(false)
    setIsDrawing(false)
    setPrediction(null)
    setStatus(
      modelStatusRef.current === "loading"
        ? "loading"
        : modelStatusRef.current === "error"
          ? "error"
          : "idle",
    )
    setAnnouncement("Drawing cleared. Draw another digit to continue.")
  }

  const runFinalInference = () => {
    cancelScheduledInference()
    setIsDrawing(false)
    runInference("final")
  }

  const retryModel = () => {
    cancelScheduledInference()
    invalidateInference()
    setPrediction(null)
    void initializeModel(true).then((loaded) => {
      if (loaded && inkBoundsRef.current) runInference("final")
    })
  }

  const probabilities = prediction?.probabilities ?? Array.from({ length: 10 }, () => 0)
  const confidence = prediction ? Math.round(prediction.confidence * 100) : 0
  const statusLabel =
    status === "loading"
      ? "MODEL_LOADING"
      : status === "error"
        ? "MODEL_ERROR"
        : status === "processing"
          ? "FINALIZING_SIGNAL"
          : status === "tracking"
            ? "LIVE_ESTIMATE"
            : prediction
              ? "SIGNAL_CLASSIFIED"
              : "WAITING_FOR_STROKE"
  const modelBusy = status === "loading" || status === "processing"

  return (
    <section
      className="digit-lab crt-border-bright"
      data-drawing={isDrawing}
      data-model-status={modelStatus}
      aria-busy={modelBusy}
      aria-labelledby="digit-lab-title"
    >
      <header className="digit-lab-titlebar">
        <div className="min-w-0">
          <div className="text-[0.65rem] tracking-[0.24em] glow-dim">LIVE_AI_DEMO / ONNX_WASM</div>
          <h2
            id="digit-lab-title"
            className="truncate glow-sm"
            style={{ fontFamily: "VT323, monospace", fontSize: "clamp(1.55rem, 3vw, 2.15rem)" }}
          >
            DIGIT_RECOGNIZER.EXE
          </h2>
        </div>
        <div className="digit-lab-status" data-status={status}>
          <span aria-hidden="true">●</span> {statusLabel}
        </div>
      </header>

      <div className="digit-lab-body">
        <div className="digit-draw-column">
          <div className="digit-canvas-label">
            <span>INPUT_BUFFER</span>
            <span>560×560 → 28×28</span>
          </div>
          <p id="digit-canvas-instructions" className="digit-canvas-instructions">
            {modelStatus === "error"
              ? `${modelError} Select Retry Model to reload it.`
              : "Draw one digit (0–9) with a mouse or touch. Confidence updates while you draw."}
          </p>
          <div className="digit-canvas-frame">
            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              className="digit-canvas"
              aria-label="Draw a handwritten digit from zero to nine"
              aria-describedby="digit-canvas-instructions"
              onPointerDown={startDrawing}
              onPointerMove={continueDrawing}
              onPointerUp={stopDrawing}
              onPointerCancel={cancelDrawing}
              onLostPointerCapture={cancelDrawing}
              onContextMenu={(event) => event.preventDefault()}
            />
            {!hasInk && (
              <div className="digit-canvas-empty" aria-hidden="true">
                <span>DRAW 0–9</span>
                <small>{modelStatus === "loading" ? "LOADING LOCAL CNN" : "USE MOUSE OR TOUCH"}</small>
              </div>
            )}
          </div>

          <div className="digit-controls">
            <button type="button" onClick={clearCanvas} className="digit-control-button">
              [ CLEAR ]
            </button>
            <button
              type="button"
              onClick={modelStatus === "error" ? retryModel : runFinalInference}
              disabled={modelStatus === "loading" || status === "processing" || (!hasInk && modelStatus !== "error")}
              className="digit-control-button digit-control-primary"
            >
              {modelStatus === "error"
                ? "[ RETRY MODEL ]"
                : modelStatus === "loading"
                  ? "[ LOADING CNN ]"
                  : "[ RUN CNN ]"}
            </button>
          </div>
        </div>

        <div className="digit-output-column">
          <div className="digit-output-heading">PREDICTED_DIGIT</div>
          <div className="digit-output-value" aria-hidden="true">
            <span key={prediction?.digit ?? "empty"}>{prediction?.digit ?? "?"}</span>
          </div>
          <div className="digit-confidence">
            <span>CONFIDENCE</span>
            <strong>{confidence.toString().padStart(2, "0")}%</strong>
          </div>

          <div className="digit-probabilities" aria-label="Probability for each digit">
            {probabilities.map((probability, digit) => (
              <div className="digit-probability" key={digit}>
                <span>{digit}</span>
                <div className="digit-probability-track" aria-hidden="true">
                  <div
                    className="digit-probability-fill"
                    style={{ transform: `scaleX(${Math.max(0, Math.min(1, probability))})` }}
                  />
                </div>
                <small>{Math.round(probability * 100)}%</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
      <p className="sr-only">
        Current visual estimate: {prediction ? `digit ${prediction.digit}, ${confidence} percent confidence` : "none"}.
      </p>

      <footer className="digit-lab-footer">
        <span>MODEL: CNN 28×28 / ONNX</span>
        <span>
          TEST: {(DIGIT_MODEL_METADATA.evaluation.testAccuracy * 100).toFixed(2)}% /{" "}
          {DIGIT_MODEL_METADATA.evaluation.totalSamples.toLocaleString("en-US")}
        </span>
        <span>LOCAL WASM / NO UPLOAD</span>
      </footer>
    </section>
  )
}

function getCanvasPoint(event: ReactPointerEvent<HTMLCanvasElement>): Point {
  const canvas = event.currentTarget
  const bounds = canvas.getBoundingClientRect()
  return {
    x: ((event.clientX - bounds.left) / bounds.width) * canvas.width,
    y: ((event.clientY - bounds.top) / bounds.height) * canvas.height,
  }
}

function prepareContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
  const context = canvas.getContext("2d")
  if (!context) return null

  context.strokeStyle = "rgba(255, 255, 255, 0.96)"
  context.fillStyle = "rgba(255, 255, 255, 0.96)"
  context.lineWidth = getBrushWidth(canvas)
  context.lineCap = "round"
  context.lineJoin = "round"
  return context
}

function getBrushWidth(canvas: HTMLCanvasElement): number {
  return (24 / 280) * canvas.width
}

function expandInkBounds(
  currentBounds: InkBounds | null,
  point: Point,
  radius: number,
  canvas: HTMLCanvasElement,
): InkBounds {
  const pointBounds = {
    minX: Math.max(0, Math.floor(point.x - radius)),
    minY: Math.max(0, Math.floor(point.y - radius)),
    maxX: Math.min(canvas.width - 1, Math.ceil(point.x + radius)),
    maxY: Math.min(canvas.height - 1, Math.ceil(point.y + radius)),
  }

  if (!currentBounds) return pointBounds

  return {
    minX: Math.min(currentBounds.minX, pointBounds.minX),
    minY: Math.min(currentBounds.minY, pointBounds.minY),
    maxX: Math.max(currentBounds.maxX, pointBounds.maxX),
    maxY: Math.max(currentBounds.maxY, pointBounds.maxY),
  }
}

function drawDot(canvas: HTMLCanvasElement, point: Point) {
  const context = prepareContext(canvas)
  if (!context) return

  context.beginPath()
  context.arc(point.x, point.y, context.lineWidth / 2, 0, Math.PI * 2)
  context.fill()
}

function drawLine(canvas: HTMLCanvasElement, from: Point, to: Point) {
  const context = prepareContext(canvas)
  if (!context) return

  context.beginPath()
  context.moveTo(from.x, from.y)
  context.lineTo(to.x, to.y)
  context.stroke()
}

function extractModelPixels(
  canvas: HTMLCanvasElement,
  bounds: InkBounds | null,
  modelCanvas: HTMLCanvasElement,
): Float32Array | null {
  if (!bounds) return null

  const inkWidth = bounds.maxX - bounds.minX + 1
  const inkHeight = bounds.maxY - bounds.minY + 1
  const padding = Math.max(2, Math.round(Math.max(inkWidth, inkHeight) * 0.04))
  const sourceX = Math.max(0, bounds.minX - padding)
  const sourceY = Math.max(0, bounds.minY - padding)
  const sourceWidth = Math.min(canvas.width - sourceX, inkWidth + padding * 2)
  const sourceHeight = Math.min(canvas.height - sourceY, inkHeight + padding * 2)
  const scale = MODEL_DRAW_SIZE / Math.max(sourceWidth, sourceHeight)
  const targetWidth = sourceWidth * scale
  const targetHeight = sourceHeight * scale
  const targetX = (MODEL_SIZE - targetWidth) / 2
  const targetY = (MODEL_SIZE - targetHeight) / 2

  const modelContext = modelCanvas.getContext("2d", { willReadFrequently: true })
  if (!modelContext) return null

  modelContext.clearRect(0, 0, MODEL_SIZE, MODEL_SIZE)
  modelContext.imageSmoothingEnabled = true
  modelContext.imageSmoothingQuality = "high"
  modelContext.drawImage(
    canvas,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    targetX,
    targetY,
    targetWidth,
    targetHeight,
  )

  let modelImage = modelContext.getImageData(0, 0, MODEL_SIZE, MODEL_SIZE)
  const centerOffset = getCenterOfMassOffset(modelImage)
  if (centerOffset.x !== 0 || centerOffset.y !== 0) {
    modelContext.clearRect(0, 0, MODEL_SIZE, MODEL_SIZE)
    modelContext.putImageData(modelImage, centerOffset.x, centerOffset.y)
    modelImage = modelContext.getImageData(0, 0, MODEL_SIZE, MODEL_SIZE)
  }

  return Float32Array.from({ length: MODEL_SIZE * MODEL_SIZE }, (_, index) => {
    return modelImage.data[index * 4 + 3] / 255
  })
}

function getCenterOfMassOffset(image: ImageData): Point {
  let mass = 0
  let weightedX = 0
  let weightedY = 0

  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const alpha = image.data[(y * image.width + x) * 4 + 3] / 255
      mass += alpha
      weightedX += x * alpha
      weightedY += y * alpha
    }
  }

  if (mass === 0) return { x: 0, y: 0 }

  const targetCenter = (MODEL_SIZE - 1) / 2
  return {
    x: Math.round(targetCenter - weightedX / mass),
    y: Math.round(targetCenter - weightedY / mass),
  }
}
