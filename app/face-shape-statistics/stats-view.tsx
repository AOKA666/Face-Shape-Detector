"use client"

import { useEffect, useState } from "react"

type ShapeStat = {
  shape: string
  count: number
  percentage: number
}

type StatsPayload = {
  ok: boolean
  error?: string
  shapes: ShapeStat[]
  total: number
  unrecognized: number
  last_event_at: string | null
  generated_at: string
}

/** Live aggregate of the site's own detection events. */
const STATS_ENDPOINT = "/api/_site/face-shape-stats"

/** Canonical display order of the six shapes (fallback order for ties). */
const CANONICAL_ORDER = ["oval", "round", "square", "oblong", "heart", "diamond"]

const SHAPE_LABELS: Record<string, string> = {
  oval: "Oval",
  round: "Round",
  square: "Square",
  oblong: "Oblong",
  heart: "Heart",
  diamond: "Diamond",
}

/** One-line identifier so the table doubles as a mini guide. */
const SHAPE_IDENTIFIERS: Record<string, string> = {
  oval: "Length about 1.5× cheekbone width; forehead slightly wider than the jaw",
  round: "Length ≈ width; full cheeks; soft, curved jawline",
  square: "Length ≈ width; forehead, cheekbones, and jaw nearly equal",
  oblong: "Clearly longer than wide; forehead, cheekbones, and jaw similar",
  heart: "Forehead widest; jaw tapers to a narrow or pointed chin",
  diamond: "Cheekbones clearly widest; forehead and jaw both narrower",
}

const noteClass =
  "rounded-xl border border-studio-rule bg-studio-wash px-5 py-4 text-sm leading-relaxed text-studio-muted"

function canonicalIndex(shape: string): number {
  const index = CANONICAL_ORDER.indexOf(shape)
  return index === -1 ? CANONICAL_ORDER.length : index
}

function formatCount(value: number): string {
  return value.toLocaleString("en-US")
}

function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}

export function StatsView() {
  const [payload, setPayload] = useState<StatsPayload | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(STATS_ENDPOINT, { headers: { accept: "application/json" } })
      .then((response) => {
        if (!response.ok) throw new Error(`stats_status_${response.status}`)
        return response.json() as Promise<StatsPayload>
      })
      .then((data) => {
        if (!cancelled) setPayload(data)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (failed) {
    return (
      <p className={noteClass}>
        The live totals are momentarily unavailable. Please reload in a moment — the method,
        limitations, and citation terms below always apply to the numbers.
      </p>
    )
  }

  if (!payload) {
    return (
      <p className={noteClass}>
        Loading the latest totals from the detector&apos;s event records…
      </p>
    )
  }

  const rawShapes = Array.isArray(payload.shapes) ? payload.shapes : []
  const shapes = rawShapes
    .filter(
      (entry): entry is ShapeStat =>
        typeof entry?.shape === "string" &&
        typeof entry?.count === "number" &&
        Number.isFinite(entry.count) &&
        typeof entry?.percentage === "number" &&
        Number.isFinite(entry.percentage),
    )
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count
      return canonicalIndex(a.shape) - canonicalIndex(b.shape)
    })

  if (!payload.ok || shapes.length === 0) {
    return (
      <p className={noteClass}>
        The statistics store did not answer with usable totals. Please reload in a moment — the
        method, limitations, and citation terms below always apply to the numbers.
      </p>
    )
  }

  const total =
    typeof payload.total === "number" && Number.isFinite(payload.total) ? payload.total : 0
  const unrecognized =
    typeof payload.unrecognized === "number" && Number.isFinite(payload.unrecognized)
      ? payload.unrecognized
      : 0
  const lastEventAt = typeof payload.last_event_at === "string" ? payload.last_event_at : null
  const hasResults = total > 0

  return (
    <div>
      {!hasResults && (
        <p className={noteClass}>
          No detection results have been recorded in the current window yet. The table below shows
          the structure of the report; totals and shares fill in automatically as visitors run the
          detector.
        </p>
      )}

      <div className="mt-4 overflow-x-auto rounded-2xl border border-studio-rule bg-studio-paper">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-studio-rule bg-studio-mist text-xs uppercase tracking-wide text-studio-muted">
              <th scope="col" className="px-4 py-3 font-semibold">
                Face shape
              </th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                Results
              </th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                Share
              </th>
            </tr>
          </thead>
          <tbody>
            {shapes.map((entry, index) => {
              const label = SHAPE_LABELS[entry.shape] ?? entry.shape
              const identifier = SHAPE_IDENTIFIERS[entry.shape]
              const isTop = hasResults && index === 0
              const shareWidth = Math.max(0, Math.min(100, entry.percentage))
              return (
                <tr key={entry.shape} className="border-b border-studio-rule last:border-b-0">
                  <td className="px-4 py-3 align-top">
                    <span className="font-semibold text-studio-ink">{label}</span>
                    {isTop && (
                      <span className="ml-2 inline-block rounded-full bg-studio-mint px-2 py-0.5 text-xs font-medium text-studio-forest">
                        most common
                      </span>
                    )}
                    {identifier && (
                      <span className="mt-1 block text-xs leading-relaxed text-studio-muted">
                        {identifier}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right align-top tabular-nums text-studio-muted">
                    {formatCount(entry.count)}
                  </td>
                  <td className="px-4 py-3 text-right align-top">
                    <span className="font-semibold tabular-nums text-studio-ink">
                      {entry.percentage.toFixed(1)}%
                    </span>
                    <span className="mt-1 block h-1.5 w-full overflow-hidden rounded-full bg-studio-mist">
                      <span
                        className="block h-full rounded-full bg-studio-sage"
                        style={{ width: `${shareWidth}%` }}
                      />
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-studio-muted">
        Based on {formatCount(total)} recorded detection result{total === 1 ? "" : "s"}
        {lastEventAt ? `, most recent recorded ${formatDate(lastEventAt)}` : ""}. Percentages are
        each shape&apos;s share of recorded results and sum to 100; the window rolls continuously,
        so the shares shift as new results arrive.
        {unrecognized > 0 &&
          ` ${formatCount(unrecognized)} recorded value${unrecognized === 1 ? "" : "s"} outside the six shapes are excluded from the shares.`}
      </p>
    </div>
  )
}
