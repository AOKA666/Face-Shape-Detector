#!/usr/bin/env node
/**
 * Pure-text icon generator: encodes PNGs using only Node's built-in
 * zlib + Buffer (no image libraries, no committed binaries).
 *
 * Draws a simple, symmetric brand mark: dark background with a lime
 * green scan frame and a centered scan line, matching the site theme.
 *
 * Outputs:
 *   public/logo.png            512x512
 *   public/apple-touch-icon.png 180x180
 *   public/icon-192.png        192x192
 */
import { deflateSync } from "node:zlib"
import { mkdirSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const PUBLIC_DIR = join(ROOT, "public")

// ---- palette (matches the dark + lime site theme) ----
const BG = [11, 11, 15] // #0b0b0f
const LIME = [163, 230, 53] // #a3e635

// ---- PNG primitives ----
const CRC_TABLE = (() => {
  const table = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[n] = c
  }
  return table
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const typeBuf = Buffer.from(type, "ascii")
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crcBuf])
}

function encodePNG(width, height, rgb) {
  // rgb: Uint8Array of width*height*3 bytes
  const stride = width * 3
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0 // filter type: None
    Buffer.from(rgb.buffer, rgb.byteOffset + y * stride, stride).copy(raw, y * (stride + 1) + 1)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 2 // color type: truecolor RGB
  ihdr[10] = 0 // compression
  ihdr[11] = 0 // filter
  ihdr[12] = 0 // interlace
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ])
}

// ---- drawing ----
function render(size) {
  const px = new Uint8Array(size * size * 3)
  const margin = Math.round(size * 0.12) // frame inset
  const thick = Math.max(2, Math.round(size * 0.05)) // frame stroke
  const lineHalf = Math.max(1, Math.round(size * 0.012)) // scan line half thickness
  const cy = size >> 1
  const inner = margin + thick
  const outer = size - margin

  const inFrame = (x, y) => {
    const onEdgeL = x >= margin && x < inner
    const onEdgeR = x < outer && x >= outer - thick
    const onEdgeT = y >= margin && y < inner
    const onEdgeB = y < outer && y >= outer - thick
    const inside = x >= margin && x < outer && y >= margin && y < outer
    return inside && (onEdgeL || onEdgeR || onEdgeT || onEdgeB)
  }
  const inScanLine = (x, y) =>
    Math.abs(y - cy) <= lineHalf &&
    x >= inner + Math.round(size * 0.06) &&
    x < outer - thick - Math.round(size * 0.06)

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 3
      const c = inFrame(x, y) || inScanLine(x, y) ? LIME : BG
      px[i] = c[0]
      px[i + 1] = c[1]
      px[i + 2] = c[2]
    }
  }
  return px
}

// ---- emit ----
const targets = [
  { file: "logo.png", size: 512 },
  { file: "apple-touch-icon.png", size: 180 },
  { file: "icon-192.png", size: 192 },
]

mkdirSync(PUBLIC_DIR, { recursive: true })
for (const { file, size } of targets) {
  const out = join(PUBLIC_DIR, file)
  writeFileSync(out, encodePNG(size, size, render(size)))
  console.log(`generated ${file} (${size}x${size})`)
}
