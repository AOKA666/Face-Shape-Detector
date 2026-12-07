# Content Spec: /what-is-my-face-shape

Strategy record: strat-2026-12-07-06cd881d

## Target Keyword

- Primary keyword: `what is my face shape`
- Approximate monthly search volume: ~370
- Search intent: informational/self-diagnostic — the user does not know their face shape and wants a way to figure it out themselves before investing in styling decisions.
- Current gap: no existing page on the site directly serves this exact phrasing. The sibling page `/what-face-shape-do-i-have` targets a close variant; this page should complement (not cannibalize) it by being a more guided, self-test-first walkthrough.

## Page Metadata

- URL: `/what-is-my-face-shape`
- Title (H1 and `<title>`): `What Is My Face Shape? | Guided Self-Test to Find Out`
- Meta description: `Not sure what your face shape is? Follow a guided self-test — mirror observation, photo tracing, and a four-feature comparison of forehead width, cheekbones, jaw, and face length — then confirm with our free AI face shape detector.`
- Canonical: `https://www.yourface.online/what-is-my-face-shape`
- Tone and structure should follow the existing sibling page under `app/what-face-shape-do-i-have/`: dark-neutral sections, lime accent CTAs, plain English, no-BS framing.

## Page Outline

### 1. Intro: "What Is My Face Shape?"

- Open by acknowledging the question: most people cannot objectively see their own face proportions because mirrors, angles, and hair get in the way.
- Promise: a step-by-step self-test you can do in under five minutes, plus a free tool to confirm.
- Early internal link to the homepage upload tool (`/#hero` / homepage detector) for users who want to skip straight to AI analysis.

**Section-end CTA:**

> Heading: "Skip the guessing"
> Copy: "If you'd rather let AI measure your forehead, cheekbones, jaw, and face length for you, upload a photo to our free face shape detector — it runs in your browser and nothing is stored."
> Button: "Upload a Photo and Find My Face Shape" → `/`

### 2. Step 1: Observe Your Face in a Mirror

- Pull hair back fully so the hairline and jaw outline are visible.
- Face a mirror straight on in even lighting, neutral expression, head level.
- Note your first impression: does your face look longer than it is wide? Where does it look widest?

**Section-end CTA:**

> Heading: "Get a second opinion in seconds"
> Copy: "Mirror impressions can be biased. Upload a clear front-facing photo and get an instant, private face shape read — free, no account needed."
> Button: "Check My Face Shape with AI" → `/`

### 3. Step 2: Trace Your Face From a Photo

- Take a straight-on selfie in good light, hair pulled back, neutral face.
- Print it or open it in any drawing app and trace along the outline of your face.
- The traced silhouette makes proportions much easier to judge than a live reflection — you can compare width at different heights without moving.

**Section-end CTA:**

> Heading: "Let AI do the tracing"
> Copy: "Our detector reads 478 facial landmarks from your photo and compares your proportions automatically. All analysis happens on your device — your photo never leaves the page."
> Button: "Analyze My Photo Now" → `/`

### 4. Step 3: Compare Your Four Key Features

Explain that face shape is judged from four measurements, mirroring the site's existing measurement model (forehead / cheekbones / jaw / length):

1. **Forehead width** — straight distance across the widest part of the forehead, above the brow bones.
2. **Cheekbone width** — across the most prominent cheekbone points; usually the widest band.
3. **Jaw width** — across the mandibular angles below both ears; also note whether the jawline is soft/curved or sharp/angular.
4. **Face length ratio** — vertical distance from mid-hairline to chin tip, compared against maximum face width.

Guiding questions:

- Is your face clearly longer than it is wide? (Yes → oval/oblong lean. Roughly equal → round/square lean.)
- Which band looks widest — forehead, cheekbones, or jaw?
- Is your chin pointed, rounded, or squared off?

**Section-end CTA:**

> Heading: "Don't want to measure by hand?"
> Copy: "The free detector returns your forehead, cheekbone, and jaw ratios plus your length-to-width number in one pass — the same four numbers this guide walks you through."
> Button: "Get My Measurements Automatically" → `/`

### 5. Six Face Shapes: Quick-Reference Table

See the table content below. Present as a markdown/HTML table with columns: Face shape · Forehead width · Cheekbones · Jawline · Face length vs. width · Chin.

### 6. Common Misjudgments

Content mirrors the `Common Mistakes` section tone on the sibling page:

- **Hair covering the outline.** Bangs or side hair hide forehead width and jaw shape — always pull hair back first.
- **Camera angle distortion.** Selfies taken above or below eye level stretch or compress the jaw and forehead; shoot at eye level.
- **Confusing round with oval.** Round means length ≈ width with soft curves; oval is visibly longer than wide.
- **Judging from the chin alone.** A pointed chin can appear on heart, diamond, and even oval faces — judge the full outline.
- **Weight and facial hair effects.** Softness from weight change or a beard changes the visible outline but not the underlying bone structure; judge from the clean-shaven, hair-back baseline when possible.

**Section-end CTA:**

> Heading: "Remove the bias"
> Copy: "AI analysis uses standardized landmarks, so hair angles and mirror bias don't skew the result. Upload one clear photo and get a consistent answer."
> Button: "Confirm My Face Shape Free" → `/`

### 7. Final Section: From "What Is My Face Shape" to Better Styling

- Once you know your shape, apply it to haircuts, beard styles, glasses, brows, and posing — same benefits list as the existing guide.
- Position personalized suggestions as the natural next step: the homepage tool returns not just the shape but haircut/beard/glasses recommendations based on your detected proportions.

**Primary conversion CTA:**

> Heading: "Find your face shape and what suits it"
> Copy: "Upload a photo to the free detector: it identifies your face shape among oval, round, square, heart, diamond, and oblong, then suggests haircuts, beards, and glasses that fit your proportions. 100% in-browser, nothing uploaded or stored."
> Button: "Detect My Face Shape Now" → `/`

## Six-Shape Quick-Reference Table Content

| Face shape | Forehead width | Cheekbones | Jawline | Length vs. width | Chin |
|---|---|---|---|---|---|
| Oval | Slightly wider than jaw | Widest or near-widest | Rounded, softer | Noticeably longer than wide | Rounded |
| Round | Similar to cheeks and jaw | Full, widest impression | Soft, curved | Roughly equal to width | Rounded, curved |
| Square | Close to cheekbones and jaw | Broad | Strong, angular, near jaw width | Roughly equal to width | Squared off |
| Heart | Widest feature | High, prominent | Narrow, tapering | Longer than wide | Pointed |
| Diamond | Narrower than cheekbones | Clearly widest point | Narrow | Longer than wide | Often pointed |
| Oblong | Similar to cheeks and jaw | Even width throughout | Soft-to-moderate | Clearly longer than wide | Rounded |

Implementation note: render as a responsive table (horizontal scroll on mobile is acceptable); keep the lime accent for the shape-name column to match the site's visual language.

## Internal Linking Plan

- Homepage upload tool: `/` (and `/#hero` anchor) — primary conversion target, used in every section-end CTA.
- Sibling guide: `/what-face-shape-do-i-have` — cross-link from "Common Misjudgments" ("for a full step-by-step with measurement photos, see the complete guide").
- Related content links (footer/related-guides block, mirroring `internal-links.tsx` pattern):
  - `/blog/face-shape-types-explained`
  - `/blog/how-to-tell-your-face-shape-from-a-selfie`
  - `/face-shape-detector-online`
  - `/face-shape-detector-for-men`

## Conversion / Monetization Framing

- Free-first: every CTA leads to the free, in-browser homepage detector with no account required.
- Personalized haircut/beard/glasses recommendations surfaced by the tool act as the paid/registration hook — mention them in CTA copy but never gate the shape result itself.
- One CTA per section, placed at the section end, so the page stays informational rather than salesy.

## SEO / Production Checklist

- [ ] Title tag and meta description include `what is my face shape`.
- [ ] H1 uses the exact keyword phrase.
- [ ] Six-shape table present and crawlable as real table markup.
- [ ] Internal links to homepage tool and sibling guide present.
- [ ] Add the URL to the sitemap so `/what-is-my-face-shape` is indexed.
- [ ] Canonical set as above to avoid competing with `/what-face-shape-do-i-have`.
