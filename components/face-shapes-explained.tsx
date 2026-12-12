"use client"
import { StylePhoto } from "./style-photo"
import { useState } from "react"

const shapes = [
  ["Oval", "A gently tapered jaw and a face longer than it is wide.", "M50 8 C5 8 14 61 28 79 Q50 107 72 79 C86 61 95 8 50 8Z"],
  ["Round", "Full cheeks with a soft, curved jaw.", "M50 12 C-3 12 0 89 50 89 S103 12 50 12Z"],
  ["Square", "A broad forehead and a strong, angular jaw.", "M50 11 Q14 11 14 35 L16 72 Q16 81 39 89 H61 Q84 81 84 72 L86 35 Q86 11 50 11Z"],
  ["Heart", "A wide forehead tapering to a narrow chin.", "M50 12 C16 1 2 32 21 60 Q34 80 50 92 Q66 80 79 60 C98 32 84 1 50 12Z"],
  ["Diamond", "Prominent cheekbones with a narrower forehead and jaw.", "M50 8 Q27 8 22 27 L12 49 L30 77 Q50 105 70 77 L88 49 L78 27 Q73 8 50 8Z"],
  ["Oblong", "Long, nearly parallel sides and a rounded chin.", "M50 4 Q19 4 19 33 L20 68 Q22 96 50 96 Q78 96 80 68 L81 33 Q81 4 50 4Z"],
]

export function ShapePortrait({ name }: { name: string }) {
  const index = shapes.findIndex(([shape]) => name.toLowerCase().includes(shape.toLowerCase()))
  return <Portrait index={index < 0 ? 5 : index} />
}

function Portrait({ index }: { index: number }) {
  return (
    <svg viewBox="-12 -8 124 118" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
      <path d={shapes[index][2]} fill="#fffdf7" />
      <path d="M25 39 Q32 35 43 39 M57 39 Q68 35 75 39" strokeWidth="2.6"/>
      <path d="M27 46 Q34 41 42 46 M58 46 Q66 41 73 46 M49 46 L46 59 Q50 62 54 59 M41 70 Q50 68 59 70 M46 74 H54"/>
      <g fill="currentColor"><circle cx="35" cy="46" r="1.6"/><circle cx="65" cy="46" r="1.6"/></g>
      <path d="M-3 52 H103 M50 -2 V103" stroke="#42866e" strokeDasharray="1 2" strokeWidth=".55"/>
      <g fill="#35755f" stroke="none"><circle cx="50" cy="52" r="1.6"/><circle cx="-3" cy="52" r="1.6"/><circle cx="103" cy="52" r="1.6"/></g>
    </svg>
  )
}

export function ShapeViewer({ photos = true }: { photos?: boolean }) {
  const [photo, setPhoto] = useState(false)
  const [index, select] = useState(0)
  return <figure className="viewer">
    <div className="shape-stage">
      {photo ? <StylePhoto name={shapes[index][0]} /> : <Portrait index={index}/>}
    </div>
    <figcaption>
      <button type="button" aria-label="Previous shape" onClick={() => select((index+5)%6)}>←</button>
      <span aria-live="polite">{shapes[index][0]} · {index+1} / 6</span>
      <button type="button" aria-label="Next shape" onClick={() => select((index+1)%6)}>→</button>
    </figcaption>
    {photos && <button className="shape-switch" type="button" onClick={() => setPhoto(!photo)}>
      {photo ? "Show outline" : "See style example"}
    </button>}
  </figure>
}

export function FaceShapesExplained() {
  return <section id="shapes">
    <h2>Six face shapes</h2>
    <div className="shape-list">{shapes.map(([name, description], index) =>
      <article key={name}><Portrait index={index}/><div><h3>{name}</h3><p>{description}</p></div></article>
    )}</div>
  </section>
}
