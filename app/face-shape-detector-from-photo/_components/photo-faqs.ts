export const PHOTO_FAQS = [
  {
    question: "Is this a free online face reader?",
    answer: "Yes, for photo-based face shape analysis. Open the free detector to choose a photo and receive a closest match across oval, round, square, heart, diamond, and oblong, plus relative measurements and styling suggestions. No account or payment is required for this analysis. It does not read fortunes, personality, or health.",
  },
  {
    question: "Are my photos uploaded or saved?",
    answer: "The detector processes your selected photo locally in browser memory using MediaPipe Face Landmarker; it does not upload the photo or save it to server storage. Resetting the tool or closing or refreshing its page clears its in-page photo and result. Your original file remains on your device. The browser still downloads runtime and model assets, normally from jsDelivr and Google Storage, with a self-hosted fallback. Local photo processing does not mean the website makes no network requests.",
  },
  {
    question: "Can I use a selfie or a group photo?",
    answer: "Use a selfie or portrait of one person, looking straight at an eye-level camera. Step back rather than taking an extreme close-up, use even light and a neutral expression, and keep the forehead, cheeks, and jaw visible. Avoid group photos, filters, sunglasses, and side views because they make the outline less reliable.",
  },
  {
    question: "What photo formats should I choose?",
    answer: "JPG, PNG, and WebP are practical choices. Use a clear image rather than a heavily compressed screenshot. If an image cannot be decoded, export it to one of these formats and retry. A smaller copy can help on devices with limited memory; keep enough detail to see the face outline.",
  },
  {
    question: "What if my result changes or two shapes have similar scores?",
    answer: "Mixed features are normal. Scores compare the six categories for the selected photo; they are not independently validated accuracy percentages. Retake a neutral front-facing photo under consistent lighting, then compare face length, the widest area, and jaw shape manually. Treat close categories as styling references rather than a definitive label.",
  },
  {
    question: "Can the analysis tell my personality or health?",
    answer: "No. This is a face proportion and styling tool, not fortune telling, a personality assessment, or a health test. Photo perspective, occlusion, and landmark errors limit what a result can tell you, and there is no guaranteed accuracy rate.",
  },
]
