# OKNO Models — Design and Production Plan

Status: **Models entry implemented. Signature data and Forza motion proof are in progress.**

This plan follows a YAGNI-first scope: build the two-path Models entry page, then prove the Signature experience with one model (Forza), and only then extend the same system to the remaining models and Bespoke path.

## 1. Product goal

The Models experience should present an OKNO home as a designed object, not as an ecommerce catalog tile. The interaction architecture may follow the supplied reference recording—one persistent full-screen stage, a compact navigation island, a model selector dock, cinematic palette changes, product callouts, and a full-screen technical detail view—but the brand language, typography, colors, content, photography, and motion timing must be distinctively OKNO.

The experience has two levels:

1. `/models`: the choice between **Signature Collection** and **Bespoke**.
2. `/models/signature`: the black-and-gold product stage for the Signature catalogue. The interaction is first proven with Forza, then extended to the approved models.

`/models/bespoke` is designed now but implemented only after the Signature prototype is accepted.

## 2. What makes the reference feel premium

The supplied 61.6-second, 1914 × 1011, 60 fps recording is not primarily a catalog. It is a continuous product presentation system:

- One product occupies almost the whole viewport.
- The page chrome stays quiet and stable while the product changes.
- The selected product begins in silhouette and is revealed through lighting.
- Each product has its own restrained background color.
- A bottom dock controls model selection and exposes the detail action.
- Technical cards appear only after the user has spent time with the product.
- The detail action replaces the stage with an editorial, full-screen specification dashboard.
- Model changes are slow enough to read as deliberate, without trapping or delaying the user.

We should reproduce those principles, not Porsche/Cartier branding, proprietary typography, exact components, or copy.

### Creative guardrails

- Do not inherit the existing HTML page's boxy cards, diagram tiles, gold-on-black pseudo-technical notation, coordinate labels, or concept-study graphics.
- Do not use generic AI-luxury devices such as excessive glass cards, glowing borders, random grids, decorative data, fake measurements, or unexplained labels.
- Do not turn the page into a dashboard or a standard catalog grid.
- Every label and control must have a real purpose: navigation, model selection, a verified specification, or a clear action.
- Let the model render, typography, negative space, controlled light, and motion establish the luxury tone.
- The reference governs interaction pacing and hierarchy only. The visual composition must be newly designed for OKNO.

## 3. Available assets and current gaps

### Canonical public catalogue

The client-rendered OKNO website was verified on 2026-08-17. Its current public catalogue contains eleven models:

1. Trib
2. Kioo
3. Octapod
4. Kray
5. Forza
6. Tish
7. Orgo
8. Tengo
9. Caddy
10. Kasten
11. Bosca

This public spelling takes precedence over the earlier working names `Keo`, `Grey`, `Tango`, and `Casten` until OKNO requests a rename. The typed source of truth lives in `src/data/models.ts`.

The folders currently present or being added include X3, X2 / 2 BHK, Trib, Tango, Crove, Grey, Gaze, Forza, and Tish. Those folder labels are not yet assumed to be public model names; a simple mapping table must be approved before assets are wired into the site.

### Audited assets

- **Forza:** 13 usable renders. Strong tropical exterior hero angles, interiors, and axonometric/floor-plan-like views.
- **Kray:** 5 usable renders. Strong premium exterior mountain/studio angles and two interiors.
- **Tengo:** 16 usable renders. Exterior, pool, night, interiors, and axonometric views.
- **Trib:** 18 usable renders. Distinctive A-frame exteriors, interiors, and axonometric views; many are portrait crops.
- Additional sets exist for Gaze, Krov, Octapod, X2, and X3.
- The existing HTML provides provisional Signature copy and pricing:
  - Forza — 450–550 sq ft, 1 BHK, verandah deck, 90 days, from ₹34.5 lakh.
  - Kray — 400 sq ft, studio, 90 days, from ₹26 lakh.
  - Tish — up to 1,000 sq ft, 2 BHK, 90 days, from ₹68 lakh.

### Gaps

- Tish assets are being added and should be audited when available.
- Several current folder names—X3, X2 / 2 BHK, Crove, and Gaze—still need to be mapped to the eleven public model names.
- The older HTML uses the name `Kray`, while the supplied eleven-model catalogue uses `Grey`; the current catalogue takes priority unless the client confirms otherwise.
- None of the current render sets is a same-camera, same-light, evenly spaced 360° turntable sequence.
- Several technical claims still need company verification: exact dimensions, materials, glazing, warranty, certifications, inclusions, exclusions, and current prices.
- Final destinations for Configure, Enquire, and the concierge flow are not locked.

The current assets are enough to make the entry page, model selector, posters, editorial details panel, and a high-quality non-scrub prototype. They are not enough for an architecturally faithful 360° scroll video without generating or rendering additional views.

## 4. Information architecture

### Models entry — `/models`

A full-height split choice, with no catalog grid:

- Shared sticky OKNO navigation.
- Overline: `MODELS`.
- Headline: `Two ways to own one.`
- Supporting copy: the same factory standard expressed through a published Signature collection or a home designed around the client's land.
- Left portal: **The Vault / Signature Collection**.
- Right portal: **The Studio / Bespoke**.

Each portal is a real link and remains keyboard accessible. Hover adds a small depth shift and image reveal, not a large 3D tilt. Selecting Signature expands the dark portal to fill the viewport before navigating. Selecting Bespoke expands the cream portal instead.

YAGNI decision: the entry page uses high-resolution stills with controlled parallax and masking. It does not require a separate video for version one.

### Signature stage — `/models/signature`

The route is one persistent full-screen product stage, not three separate vertically stacked pages.

- Left: OKNO logo.
- Center: compact navigation island with Models active.
- Right: Enquire.
- Center: active home's orbit video or poster, kept visually dominant.
- Bottom: one pill-shaped model dock showing the active model, previous/next controls, collection position, and `Explore details`.
- A deliberate collection selector opens from the dock for every approved Signature model. If all eleven belong to Signature, they appear in that selector rather than being squeezed into one row.
- The active model name, size, typology, and a single `Explore details` action live in that dock.
- No duplicate top-right model counter.

The model may also be addressable with a shareable query or slug, but all model switching happens in place so the visual stage remains continuous.

## 5. Visual direction

### Type

Use one refined sans-serif family throughout rather than imitating a proprietary automotive typeface:

- Display and UI: **Instrument Sans Variable** or an approved licensed equivalent.
- Technical micro-labels: **DM Mono**.
- Headings use scale, tracking, and whitespace for luxury—not ornamental serif styling.

Font files should be self-hosted so rendering does not depend on a third-party font request.

### Palette

- Entry canvas: alabaster `#EEE9DF`, ink `#151513`.
- Signature foundation: obsidian `#080806`, bone `#F2EEE5`, antique gold `#BDA16B`.
- Forza stage tint: deep tropical green `#0B1B16`.
- Grey stage tint: smoked slate `#171A20` with restrained copper.
- Third-model stage tint: chosen after its identity is confirmed.

Gold is a directional accent for active states, rules, and technical lines. It should never become a full golden wash.

### Motion language

- Large transitions: 700–1,000 ms, smooth and deliberate.
- UI state changes: 220–360 ms.
- Use opacity and transforms almost exclusively.
- Use spring motion only for settling and input smoothing; no bouncy luxury UI.
- Honor `prefers-reduced-motion` with static posters and direct state changes.

## 6. Models entry storyboard

1. The navigation and overline fade in.
2. The headline reveals by line, followed by the supporting sentence.
3. The two portals resolve from a single central seam.
4. On portal hover, the associated render becomes slightly brighter and the action label gains a gold rule.
5. On Signature selection, the Signature portal expands to the viewport, the background grades to obsidian, and the Signature route appears from the same visual surface.
6. On Bespoke selection, the cream portal performs the equivalent transition.

Desktop uses a 50/50 split. Mobile stacks two large portals and does not use pointer-only effects.

## 7. Signature storyboard

### Stage entry

- Begin with the Forza silhouette against deep tropical green-black.
- Over roughly 1.5 seconds, controlled rim light reveals the roofline and glazing.
- The model selector dock arrives after the house, reinforcing product-first hierarchy.

### Scroll-scrub sequence

The active model is pinned while the document supplies approximately 350–450 viewport-heights of scroll progress. Natural scrolling remains available; the page does not hijack the wheel or snap to arbitrary frames.

- 0–10%: the model settles into its starting angle.
- 10%: left narrative callout — `Forza: built for the edge of things.`
- 30%: right specification callout — `450–550 sq ft · 1 BHK · verandah deck.`
- 60%: left delivery callout — `90-day delivery · from ₹34.5 lakh.`
- 75–90%: optional verified material callouts, such as glazing or cladding. These must be omitted until technically confirmed.
- 90–100%: the orbit completes and `Specs` plus `Configure` appear.

Each callout uses a fine gold leader line and an unobtrusive smoked-glass label. It should never obscure the house.

### Model switching

Selecting a different model in the dock:

1. Fades callouts and secondary UI.
2. Drops the active house back to silhouette.
3. Crossfades the stage tint and poster/video.
4. Reveals the new house.
5. Resets scroll progress to the start only after explicit selection.

Only the active model's video is decoded. Inactive models retain lightweight posters.

### Specs

`Specs` opens a full-screen editorial technical sheet with a close control and focus trap:

- Model summary and verified price.
- Dimensions and area.
- Axonometric or floor plan.
- Material palette.
- Included / priced separately.
- Delivery and warranty information.

The detail panel follows the reference's information density without becoming a box dashboard. It uses oversized model typography, a dominant plan/axonometric drawing, full-width image bands, carefully aligned specification rows, restrained hairline dividers, and generous negative space. No decorative coordinates, fake engineering labels, or unexplained gold notation are permitted.

### Configure

For the prototype, Configure is a clear route or enquiry action. It does not create a fake 3D configurator. The configurator becomes a later project only when the client's pricing and option logic are available.

## 8. Required media

### Entry page

Required now:

- One landscape Signature portal image, ideally Forza exterior.
- One landscape Bespoke portal image, selected from a bespoke/project render.
- One mobile crop for each.

Optional later:

- A 3–4 second quiet ambient loop for each portal. No loop is required for the first release.

### Signature stage — per model

Required:

- One desktop poster, 2560 × 1440 master, exported as AVIF/WebP.
- One mobile poster, 1080 × 1350 or 1080 × 1920.
- One clean 360° orbit master with constant angular speed.
- One floor plan or axonometric image.
- Two to four verified material/detail images.
- Final specification and pricing copy.

Orbit master specification:

- 8–12 seconds.
- 24 or 30 fps.
- 3840 × 2160 master.
- Exactly one uninterrupted 360° orbit.
- Same house geometry in every frame.
- Fixed focal length, camera height, orbit radius, horizon, exposure, and lighting.
- The house remains centered and occupies approximately 60–70% of the frame.
- No people, cars, text, moving foliage, changing weather, morphing doors/windows, or camera zoom.
- First and last frames must align.

Web derivatives:

- Desktop MP4/H.264 at 1920 × 1080 with frequent keyframes and `faststart`.
- Mobile MP4/H.264 at 960 × 1200 or 720p-equivalent.
- Poster AVIF/WebP.
- Optional WebM fallback only if testing shows a material size or quality benefit.

## 9. How to produce the orbit video

Detailed generation instructions and model-specific prompts are intentionally deferred until the client asks for the video phase. The page shell can be designed and tested with posters first.

### Option A — recommended for production

Obtain the actual 3D model or ask the renderer to export a turntable. This is the only method that guarantees architectural consistency around all four sides. Render a 4K image sequence with locked lighting and assemble it into the master video.

### Option B — acceptable for the demo

Use reference-driven AI video, understanding that unseen sides may be invented and therefore cannot be treated as a technical representation.

The detailed keyframe board, generation workflow, locked prompt, negative prompt, continuity checks, and stitching settings are defined in `docs/forza-orbit-generation-brief.md`.

### Option C — safe fallback

Use the best existing exterior views as separate editorial scenes with masked crossfades and subtle parallax. This is architecturally honest and lightweight, but it should be described as an angle story, not a 360° scrub.

## 10. Web implementation strategy

- Next.js App Router and the already installed Motion package.
- Native `<video>` remains the source of the house orbit because there is no accurate 3D house model.
- Three.js may be used as a restrained environmental stage behind the video: atmospheric depth, an abstract floor plane, soft light movement, subtle camera parallax, and palette transitions.
- Three.js must not reconstruct, distort, or fake the architecture. It cannot turn a flat video into a true 3D house.
- Natural page scrolling controls progress through Motion/DOM scroll state. Three.js renders stage atmosphere; it does not hijack the wheel or create scroll physics.
- The WebGL layer is introduced only after a still/video stage works. It must be dynamically loaded, cap device pixel ratio, pause when hidden, and fall back to CSS on low-power devices or reduced-motion mode.
- Map normalized scroll progress deterministically to `video.currentTime`.
- Smooth the target progress inside `requestAnimationFrame`; never block the user's wheel input.
- Prefer `requestVideoFrameCallback` where available for coordinated visual updates.
- Preload the active poster immediately and the active orbit only when the stage is near.
- Do not preload all model videos.
- Pause and release inactive video sources when appropriate.
- Keep callout animation to transforms, opacity, and SVG stroke progress.
- Reduced-motion mode uses the poster plus manual angle/model controls.

### Three.js acceptance gate

The hybrid layer stays only if a focused proof demonstrates a visible improvement without making scroll or video decoding worse. It must meet all of these conditions:

- No noticeable input latency or wheel interception.
- Stable layout while the canvas loads.
- No material frame-rate regression on the test laptop and representative mobile device.
- A CSS-only fallback that preserves the complete experience.
- Canvas effects remain atmospheric and do not compete with the model.

If it fails this gate, Motion plus native video is the premium implementation. Three.js itself does not make scrolling smoother; disciplined event handling, encoding, loading, and frame scheduling do.

Encoding matters as much as JavaScript. Long-GOP video seeks poorly even on a fast computer. The web master should use frequent keyframes; the final interval is chosen after testing file size against seeking smoothness.

## 11. Performance budgets

- Entry poster: target 250–400 KB per breakpoint.
- Active desktop orbit: initial target 8–18 MB; adjust only after real-device testing.
- Active mobile orbit: target 4–8 MB.
- No download of inactive orbit videos on entry.
- If the Three.js proof passes, use only the minimum Three.js surface required for the atmospheric stage. Do not add further 3D or general-purpose smooth-scroll libraries.
- Target LCP under 2.5 seconds on a representative mobile connection.
- Maintain stable 50–60 fps UI transforms on a normal laptop; video decode rate depends on device.

## 12. Validation and tests

The implementation phase follows RED–GREEN–REFACTOR in an isolated Models worktree.

Automated behaviors to cover:

- Signature and Bespoke portals have real navigable destinations.
- Palette and state transition correctly for each path.
- Scroll progress maps to valid video time and clamps at both ends.
- Reverse scroll moves video backward.
- Model switching changes the active poster/video/data without loading every video.
- Specs panel opens, closes, traps focus, and restores focus.
- Keyboard operation and reduced-motion fallbacks work.

Manual/visual gates:

- Desktop: 1440p and 1920p.
- Laptop: 1366 × 768.
- Tablet portrait and landscape.
- Mobile: 390 × 844 and 360 × 800.
- Trackpad, mouse wheel, keyboard, and touch input.
- Throttled network and mid-range mobile decoding.

## 13. Phased delivery

### Phase 0 — design lock

- Confirm which of the eleven models belong to Signature.
- Confirm provisional versus publishable specs/prices.
- Select one hero image per path and per model.
- Approve the visual palette, font direction, and stage wireframe.

### Phase 1 — Models entry

- Create an isolated `codex/page-models` worktree after safely preserving the Process branch.
- Build and test the shared Models header and two-path portal page.
- Validate desktop/mobile composition and transition intent using existing stills.

### Phase 2 — Signature shell

- Build the full-screen stage, bottom selector dock, model data system, posters, and route behavior.
- Build Specs as a real accessible full-screen panel.
- Use still images until the first approved orbit exists.
- Build a small Three.js atmosphere proof behind one poster and keep it only if it passes the performance gate.

### Phase 3 — Forza motion proof

- Produce one Forza orbit only.
- Encode desktop/mobile derivatives.
- Implement and tune reversible scroll scrubbing, callouts, loading, and reduced-motion behavior.
- Test on real devices before producing more videos.

### Phase 4 — Collection completion

- Audit and map the remaining supplied folders to the eleven canonical model names.
- Apply the proven orbit pipeline only to the approved Signature models; do not generate eleven expensive videos by default.
- Add verified copy, plans, material details, and filters only if they solve a real navigation problem.

### Phase 5 — Bespoke

- Build the cream studio journey and five-step narrative after Signature is accepted.

### Phase 6 — finish and review

- Performance audit, accessibility review, code review, responsive visual review, and final acceptance before PR/merge.

## 14. Decisions required before implementation

1. Map X3, X2 / 2 BHK, Crove, Gaze, and any other working folder labels to the eleven public model names.
2. Confirm which models belong to the Signature collection and which are standard or Bespoke references. The first motion proof remains Forza.
3. Confirm whether `Grey` replaces the older HTML name `Kray`.
4. Are the prices/specifications in the current HTML approved for public display, or should they carry `Prototype — subject to confirmation`?
5. Video prompts and generation are paused until the client explicitly begins that phase.
