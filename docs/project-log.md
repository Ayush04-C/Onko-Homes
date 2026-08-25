# OKNO Homes — Project Decision Log

This is the durable record of decisions, approved directions, generated assets, experiments, and next actions for the OKNO Homes website.

## Logging protocol

- Add a new dated entry whenever the user says **“we’re done”** or **“compile.”**
- Append new entries; do not rewrite history.
- Record the objective, decisions, finalized specifications, created or changed files, rejected directions, known limitations, pending work, and the next session’s starting point.
- If a decision changes, retain the old decision and label it **Superseded** in the newer entry.
- Separate verified company data from provisional creative or technical assumptions.
- Do not record credentials, access tokens, passwords, or other secrets.

---

## 2026-08-18 — Models page and Forza floating-orbit preparation

### Session outcome

The Models experience was scoped as a premium product presentation rather than a catalog grid. The first proof is focused on Forza. A floating visual direction was selected with the client, an eight-angle concept set was prepared, and an exact closing-frame duplicate was added for future loop continuity.

The new floating-frame set is complete. No new full-orbit video was generated from it during this session; video generation is intentionally deferred to the next session.

### Working location

- Repository worktree: `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Onko-Homes-models`
- Branch: `codex/page-models`
- Models planning document: `docs/models-page-design-plan.md`
- Forza orbit production brief: `docs/forza-orbit-generation-brief.md`
- Canonical website model data: `src/data/models.ts`

No commit or push was performed as part of this compilation.

### Product and interaction decisions

- `/models` begins with two intentional paths: **Signature Collection / The Vault** and **Bespoke / The Studio**.
- The design must be original to OKNO. The supplied Porsche/Cartier-style material is a reference for pacing, hierarchy, restraint, and product focus—not something to copy literally.
- Do not reuse the old HTML page’s boxy cards, fake engineering coordinates, unexplained technical notation, generic gold-on-black diagrams, or AI-looking dashboard elements.
- The Signature model stage should feel like one persistent full-screen product presentation.
- The primary interaction will use a scroll-scrubbed video rather than a heavy real-time 3D home because no production 3D models are available.
- Downward scroll advances the orbit; upward scroll reverses it.
- Model title, specifications, leader lines, pricing, buttons, and other callouts must be live HTML/CSS/Motion UI overlays. They must **not** be baked into the generated video.
- Three.js is optional and should only be added if it materially improves the environment or transitions. It is not required for the house orbit and should not be used merely for visual novelty.
- Build and approve Forza first, then extend the accepted system to other models.

### Catalogue and source-data decisions

The current public OKNO catalogue was captured in `src/data/models.ts`. Public website spellings take precedence over provisional working names until the company confirms otherwise.

Current public model list:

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

Forza data currently recorded from the public site:

- **Forza Studio:** 376 sq ft, one bed, one bath, one kitchenette, smart-home provision, ₹18.50 lakh.
- **Forza 1 BHK:** 502 sq ft, one bed, one bath, one living room, smart-home provision, ₹25.10 lakh.

The working asset folders previously identified by the user include X3, X2 / 2 BHK, Trib, Tango, Crove, Grey, Gaze, Forza, and Tish. These folder names are not assumed to map directly to the public catalogue until the mapping is confirmed.

### Forza orbit approach

The source Forza renders do not constitute a locked 360-degree turntable. They provide strong front and three-quarter references, but unseen side and rear elevations must be inferred by image generation.

Therefore:

- The current angle set is approved as a **visual prototype**, not a technically exact architectural record.
- Rear and right-side geometry must not be used as the source for construction claims or dimensions.
- A future orbit exported from the original production 3D model remains the only way to guarantee perfect architecture across all angles.
- Technical measurements and verified material claims remain web overlays so they can be corrected independently of the video.

### Earlier non-floating angle pass

An initial eight-angle Forza orbit concept and an exact closing duplicate were prepared in:

`public/models/forza/orbit-keyframes/`

Files:

- `forza-a00.png`
- `forza-a45.png`
- `forza-a90.png`
- `forza-a135.png`
- `forza-a180.png`
- `forza-a225.png`
- `forza-a270.png`
- `forza-a315.png`
- `forza-a360.png`
- `forza-angle-contact-sheet.jpg`

This set established the orbit sequence but was superseded visually by the floating concept selected later in the session.

### Motion-generation proof completed earlier

Higgsfield MCP was registered and authenticated for a motion feasibility test.

- Engine: Seedance 2.0
- Inputs: initial `A00 → A45`
- Requested output: 4 seconds, 720p, 16:9, standard quality, no audio
- Cost: 18 credits
- Generation ID: `db0435f1-7eb5-4623-aa40-65abab839de4`
- Saved file: `public/models/forza/orbit-video/segments/forza-00-a00-a45.mp4`
- Saved review sheet: `public/models/forza/orbit-video/segments/forza-00-a00-a45-checkpoints.jpg`
- Actual file: 1280 × 720, 24 fps, 4.041667 seconds, H.264, no audio

The generated motion performed close to a complete orbit rather than only the requested 45-degree movement. The user accepted the character of the movement, but the original non-floating art direction was later superseded.

Account values observed during the test:

- Initial balance: 187.55 credits
- Balance after the 18-credit test: 169.55 credits
- 1080p estimates checked at the time: 8 seconds / 72 credits, 10 seconds / 90 credits, 12 seconds / 108 credits, 15 seconds / 135 credits

These prices and balances are historical session notes and must be checked again before spending credits.

### Floating concept exploration

Three floating treatments were explored:

1. Invisible architectural levitation
2. Antique-gold support ring
3. Reflective water presentation with atmospheric depth

The client selected the third direction. Subsequent refinements compared different float heights and removed unwanted atmosphere beneath the platform.

Rejected or superseded directions:

- The antique-gold ring was not selected.
- The lower, nearly grounded presentation was not selected.
- The 85 cm floating version was not selected.
- Mist, fog, smoke, vapor, or cloudy atmosphere beneath the platform was explicitly rejected.
- Decorative labels and technical text baked into the images/video were rejected.

### Final floating visual lock

The approved master look is based on:

`public/models/forza/floating-options/forza-floating-green-clean-55cm.png`

Locked characteristics:

- Approximate visual float height: **55 cm**.
- The house, white plinth, timber deck, and steps move as one rigid object.
- A clearly readable, clean air gap remains beneath the platform.
- No mist, fog, smoke, vapor, dust, or atmospheric cloud is present in the air gap.
- The floor is mirror-black water with a restrained, physically plausible reflection.
- A subtle diffuse deep-emerald glow remains behind and above the roof, fading smoothly into black.
- Botanical shadows remain quiet and only at the far edges.
- Warm antique-gold rim light defines the roofline, timber ribs, and glazing without turning the image into a gold wash.
- The background, exposure, house scale, camera height, light direction, and reflective surface remain as consistent as possible between angles.
- No people, vehicles, signs, text, logos, or decorative UI are present in the frames.

### Final floating angle set

Directory:

`public/models/forza/orbit-keyframes-floating-55/`

The angle frames are 1672 × 941 PNG files:

| File | Intended angle | Role |
|---|---:|---|
| `forza-float-a00.png` | 0° | Front-left orbit start |
| `forza-float-a45.png` | 45° | Approved 55 cm style master |
| `forza-float-a90.png` | 90° | Left-side view |
| `forza-float-a135.png` | 135° | Rear-left three-quarter view |
| `forza-float-a180.png` | 180° | Rear view |
| `forza-float-a225.png` | 225° | Rear-right three-quarter view |
| `forza-float-a270.png` | 270° | Right-side view |
| `forza-float-a315.png` | 315° | Front-right three-quarter view |
| `forza-float-a360.png` | 360° | Exact byte-for-byte duplicate of A00 |

Continuity review sheet:

`public/models/forza/orbit-keyframes-floating-55/forza-float-contact-sheet.jpg`

The contact sheet is 2176 × 798. `A00` and `A360` share this SHA-256 value, confirming an exact closing duplicate:

`67efa8040b832154b0c60d06abd17420e92a54722859167b0fd95533b64ffebb`

Exact 1920 × 1080 delivery copies for tomorrow's video generation are stored in:

`public/models/forza/orbit-keyframes-floating-55-1080p/`

These are high-quality Lanczos resizes of the generated masters, not regenerated images. Their filenames add the `-1080p` suffix. The 1080p `A360` is an exact copy of the resized `A00`; both share this SHA-256 value:

`8061cf97e3f9214fe23347decf34185886bdd928553f230e8b02748e718e0c40`

### Image-generation method

The built-in image-generation workflow was used for the raster concept frames.

- The original Forza renders governed the front architecture and identity.
- The approved 55 cm A45 image governed the floating presentation, background glow, reflection, palette, and lighting.
- Each requested angle was generated as the same product-stage shot with only camera azimuth changed.
- `A360` was copied from `A00`; it was not regenerated.
- The sequence was assembled into one contact sheet for continuity review.

Core generation constraint used throughout:

> Preserve the same OKNO Forza home, proportions, gable roof, white standing-seam cladding, timber accent ribs, glazed front elevation, plinth, deck, steps, lighting, background, camera height, scale, and 55 cm clean-air float. Rotate only the camera azimuth. Keep the mirror-black water reflection and subtle emerald background glow. No mist, fog, text, people, architecture redesign, window movement, material change, zoom, or perspective jump.

### Known visual limitations

- The rear and right elevations are generated interpretations because the source set does not provide a technically locked 360-degree model.
- Small window, roof-seam, deck, and facade variations may appear between the independent frames.
- Image-to-video generation can still introduce temporal morphing even when the endpoints are approved.
- The frames are suitable for the prototype and client art-direction review; they should not be presented as construction documentation.

### Next session — video generation

Start from the finalized floating frame set. Do not return to the earlier non-floating sequence unless the client explicitly changes direction.

Planned output:

- One **8–10 second, 1920 × 1080** full-orbit video.
- Constant clockwise angular motion.
- Fixed scale, horizon, orbit radius, focal length, exposure, and lighting.
- No zoom, dolly, vertical camera movement, changing environment, moving water pattern, text, logo, or audio.
- The first and last frames should resolve to the same approved front composition.
- Download and archive the generated result immediately because hosted output URLs may expire.
- Review start, quarter, midpoint, three-quarter, and end frames before accepting the clip.

Before generation:

1. Recheck the current Higgsfield model, duration, resolution, and exact credit cost.
2. Confirm whether the selected engine supports enough image references to preserve all eight angles.
3. If it only accepts start/end references, test the lowest-cost viable approach before committing to a full 1080p run.
4. Do not spend credits on multiple variants without explicit approval.

After video approval:

1. Create a scroll-seekable H.264 web derivative with frequent keyframes and `faststart`.
2. Add title, specs, verified price, leader lines, progress, Specs, and Configure as responsive website overlays.
3. Test forward and reverse scrubbing on desktop and mobile.
4. Honor `prefers-reduced-motion` with a static poster and direct UI states.

### End-of-session status

- Models experience direction: **defined**
- Forza data pass: **recorded**
- Floating treatment: **client-approved**
- Float height: **55 cm approved**
- Mist beneath platform: **removed**
- Emerald background glow: **retained**
- Eight orbit angles plus A360 duplicate: **complete**
- Exact 1920 × 1080 input copies: **complete**
- Contact sheet: **complete**
- New 1080p floating-orbit video: **not generated; deferred**

---

## 2026-08-18 - Client direction compilation

### Outcome

A client-ready landscape review pack was compiled from the generated Forza floating-stage concepts. It preserves the exploration history while clearly separating superseded options from the latest client-directed composition.

Final PDF:

`output/pdf/okno-forza-floating-direction-review.pdf`

Build source:

`scripts/build_forza_client_pack.py`

### Pack contents

1. Cover and review context
2. Invisible levitation, gold orbit ring, and reflective-water concept routes
3. Original and raised reflective-water treatments
4. Clean 55 cm and 85 cm height comparison
5. Emerald-glow 55 cm and 85 cm comparison
6. Previously approved 55 cm platform direction, now marked superseded
7. Previous eight-angle orbit feasibility sheet
8. Current no-base cabin levitation direction
9. Direct comparison and client approval gate

### Current decision state

- The large rectangular timber platform and gold ring are removed.
- The cabin itself is the floating object.
- The cabin is enlarged to approximately 70% of the frame width.
- A separated, soft diffused shadow provides the levitation cue.
- The background remains almost black with a barely visible real tropical landscape.
- The previous 55 cm platform concept is retained only as design history and is marked superseded.
- The no-base image is the current review candidate.
- No new angle set or video has been generated from the no-base direction yet.

### Delivery verification

- Format: 9-page, 16:9 landscape PDF
- Final size: approximately 2.1 MB
- All pages were rendered to PNG and visually checked for clipping, hierarchy, image quality, and legibility.
- Extracted text was checked successfully.
- Original full-resolution concept PNGs remain unchanged in `public/models/forza/floating-options/`.

---

## 2026-08-18 - Client pack scope correction

### Superseded compilation

The earlier 9-page client review pack was considered too broad for the immediate discussion. Its exploratory history remains recorded above, but the deliverable itself was replaced with a shorter, focused version.

### Final client-share scope

The PDF at `output/pdf/okno-forza-floating-direction-review.pdf` now contains only four pages:

1. Cover
2. Three Porsche reference screenshots illustrating product scale, controlled light, silhouette, and rotation language
3. Three generated Forza directions, each retaining the subtle emerald glow:
   - Blank / invisible levitation
   - Gold orbit ring
   - Reflective mist and water
4. Latest client-directed no-base cabin levitation concept

### Reference handling

- The Porsche screenshots are labeled as third-party presentation and motion references only.
- They were extracted from the user-supplied Porsche website recording.
- Selected stills are stored in `docs/references/porsche-stage/`.
- The reference governs scale, product dominance, lighting reveal, and rotational storytelling; it does not authorize copying Porsche branding or interface design.

### Delivery verification

- Final length: 4 pages
- Final size: approximately 1.2 MB
- All pages were rendered and visually checked after the reduction.
- No video or additional Forza angle generation was performed.

---

## 2026-08-20 — Eight-model Signature orbit-frame production

### Session outcome

The approved floating architectural-product language was extended to eight working models: Tish, Trib, Tengo, Octapod, Gaze, Krov, X3, and X2. Each model now has a complete nine-frame orbit concept set, a 1920×1080 delivery set, and a labeled continuity contact sheet. No video-generation credits were spent.

### Direction and decisions

- The near-black obsidian studio, product scale, 50 mm camera, clean air gap, separated soft shadow, restrained floor reflection, and warm architectural edge lighting remain consistent across the collection.
- The background glow must vary subtly by model rather than being identical across every set.
- Locked glow identities:
  - Tish — dark moss jade
  - Trib — smoked amber/copper
  - Tengo — indigo slate
  - Octapod — muted aubergine/violet-grey
  - Gaze — moonlit cyan
  - Krov — cedar umber
  - X3 — muted wine/oxblood
  - X2 — graphite cobalt
- The glow is low-saturation atmosphere only: never neon, a visible ring, a halo, mist, fog, or a replacement for the black background.
- Working-name mappings for Gaze, Krov, X3, and X2 were accepted for prototype asset organization because the user explicitly requested those models. This does not establish their final public catalogue naming.
- A360 is always copied from A00, never regenerated.
- Website callouts and specifications remain live UI, not baked into the generated images or future video.

### Production method

1. Create and visually review one A00 stage/architecture master.
2. Generate A90, A180, and A270 primary anchors from A00 plus the strongest original renders.
3. Generate A45, A135, A225, and A315 from adjacent approved anchors only.
4. Copy A00 to A360.
5. Create labeled 3×3 contact sheets.
6. Produce 1920×1080 Lanczos delivery copies and again copy the resized A00 to A360.
7. Verify frame counts, dimensions, and A00/A360 hashes.

### Quality-control corrections

Contact-sheet review found that the first Tish A225, Gaze A225, and Krov A225 frames rotated toward the principal facade too early. They were replaced with rear-dominant corrected frames generated from A180 and A270. The superseded files are retained inside the relevant full-resolution folder under `rejected/`.

### Verified outputs

- Eight models × nine full-resolution frames: 72 PNGs at 1672×941.
- Eight models × nine delivery frames: 72 PNGs at 1920×1080.
- Eight labeled model contact sheets.
- One collection overview: `public/models/signature-orbit-overview.jpg`.
- Every source A00/A360 pair is byte-identical.
- Every 1080p A00/A360 pair is byte-identical.

Complete folder paths and QA notes are recorded in `docs/signature-orbit-asset-manifest.md`. Reusable exact prompting rules are recorded in `docs/signature-orbit-prompt-library.md`. The broader generation and future-video method remains in `docs/signature-model-generation-playbook.md`.

### Known limitation

These are visual-prototype orbit assets inferred from the available render folders. Unseen elevations can contain small generated interpretations and must not be presented as measured construction documentation. A production 3D model remains the only reliable source for perfectly rigid, architecturally exact rotation.

### Next approval gate

The Seedance consistency experiment remains unstarted. Before any credits are used, confirm the engine, cost, duration, resolution, exact input references, and whether the test should compare Forza motion transfer against a controlled two-half start/end workflow.

### Repository verification

- `npm test`: passed — 3 test files, 7 tests.
- `npm run build`: passed — production build and TypeScript completed; all routes prerendered successfully.
- `npm run lint`: one existing unrelated error remains in `src/app/journal/page.tsx` for using an HTML anchor for the home route, plus two existing warnings in About/Journal components. These files were unchanged in this asset-production pass and were not modified during cleanup.

---

## 2026-08-20 — Kray 1080p motion-transfer test

### Authorization and spend

The user explicitly approved uploading Kray A00/A90/A180 and a four-second Forza motion-reference clip to Higgsfield, then approved one 1080p, four-second test costing 36 credits. Only one paid generation was submitted. The successful generation reduced the account balance from 1924.55 to 1888.55 credits.

### Execution

- Seedance 2.0 first rejected the request before generation with `not_enough_boost_credits`; no credits were deducted. Request ID: `d0d7758b-ed15-4329-be78-b98acae44cc3`.
- Seedance 2.5 omni-reference supported the same references, 1080p resolution, four-second duration, high bitrate, silent output, and the same 36-credit price.
- Successful job ID: `4cbda2ae-12fd-4f6e-9ad4-244f867ef9ee`.
- Local output: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-motion-transfer-1080p-4s.mp4`.
- Checkpoint sheet: `public/models/kray/video-tests/seedance-motion-transfer/review/kray-seedance25-checkpoints.jpg`.
- Verified media: HEVC, 1920×1080, 24 fps, 4.0417 seconds, silent, approximately 9.06 Mbps.

### QA verdict

The camera completes the intended front-to-rear half-orbit and the overall obsidian/petrol-teal stage remains coherent. It does not preserve construction geometry tightly enough for the website: the black center cladding and window/opening pattern drift around the midpoint. Quantitative frame-difference inspection also shows repeating motion spikes every fourth frame through the central orbit, which risks visible cadence jitter when scroll-scrubbed.

**Decision:** reject this motion-transfer recipe for production and do not replicate it across the remaining models. Retain the output as an experiment. The next video test, if authorized, should compare a strictly controlled start/end two-half generation without the Forza motion reference; architecture-exact delivery still requires a real 3D model.

### Follow-up: four-image fixed-speed test

The user approved one additional 36-credit Seedance 2.5 test using only four image anchors—A00, A45, A135, and A180—with no Forza video reference. The prompt specified a linear 45-degree-per-second orbit, immediate motion, fixed camera/lens/scale, and fully static glow and lighting.

- Job ID: `4d0d670a-6c04-4055-a237-b7e21eb1b7c5`
- Output: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-four-anchor-fixed-speed-1080p-4s.mp4`
- Review: `public/models/kray/video-tests/seedance-motion-transfer/review/kray-seedance25-four-anchor-fixed-speed-checkpoints.jpg`
- Verified: HEVC, 1920×1080, 24 fps, 4.0417 seconds, silent, approximately 12.08 Mbps
- Balance after generation: 1852.55 credits

The glow remains more stable and motion variation improves substantially versus the video-reference test, but a four-frame cadence pattern remains. The A90 region also breaks the architecture: roof planes separate/change, black center cladding disappears, and openings/deck geometry mutate. This second recipe is rejected. No batch generation should use it.

### Matching A180→A360 half

The user explicitly approved uploading A225/A315 and spending another 36 credits for the second fixed-speed half. Seedance 2.5 used A180 start, A225/A315 references, and the byte-identical A360/A00 closing frame.

- Job ID: `5a2d35ea-88c1-45c1-b78a-eb81dc2efdc0`
- Output: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-four-anchor-fixed-speed-half-02-1080p-4s.mp4`
- Review: `public/models/kray/video-tests/seedance-motion-transfer/review/kray-seedance25-four-anchor-fixed-speed-half-02-checkpoints.jpg`
- Verified: HEVC, 1920×1080, 24 fps, 4.0417 seconds, silent, approximately 11.63 Mbps
- Balance after generation: 1816.55 credits

The second half has smoother measured cadence than the first and a stable petrol-teal glow, but roof planes, glazing divisions, and openings still mutate around A270. It remains a rejected prototype. The two halves were not automatically stitched because that would create a misleading production master from known-bad geometry.

---

## 2026-08-21 — Kray stitched prototype and Signature-page integration

### Decision update

After reviewing both generated halves, the user explicitly directed that they be stitched and integrated into the website. This supersedes the earlier instruction not to create a combined file, but only for the current visual prototype. The known generated geometry drift remains documented and the result must not be treated as an architecture-accurate production master.

### Video assembly

- Joined the approved A00→A180 and A180→A360 clips in orbit order.
- Lossless HEVC archive master: `public/models/kray/video/kray-360-scroll-1080p-24fps.mp4`.
- Archive master verification: HEVC Main 10, 1920×1080, 24 fps, 8.0833 seconds, silent, 11,932,156 bytes.
- Browser delivery master: `public/models/kray/video/kray-360-scroll-1080p-24fps-h264.mp4`.
- Browser master verification: H.264 High, `avc1`, 8-bit `yuv420p`, 1920×1080, 24 fps, 8.0833 seconds, silent, 6,181,153 bytes.
- No generation credits were used for stitching or transcoding.

The H.264 derivative was necessary because the local Chromium runtime did not decode the generated HEVC Main 10 stream. The HEVC file is retained as the higher-fidelity archive source.

### Website integration

- The existing Signature experience now receives both Forza and Kray model records.
- Forza and Kray are functional controls in the centered model selector; Tish and Orgo remain visibly unavailable until their website videos are ready.
- Switching models synchronously crossfades the full product stage and updates the title, model number, variant summary, price, enquiry route, callouts, details panel, and gallery.
- Kray uses its stitched H.264 360-degree video and its approved orbit frames for the details gallery.
- The model transition uses a synchronous Motion crossfade so the new video mounts before its scroll-scrub controller is attached.
- Reduced-motion users receive the matching model poster instead of scrubbed video.

### Verification

- Browser media state for Kray: ready state 4, duration 8.0833 seconds, no media error.
- Scroll test: forward scrolling reached 8.0625 seconds; reverse scrolling moved back to 5.1478 seconds, confirming bidirectional scrub control.
- Kray details panel verified with both variants, correct price/area data, model-specific enquiry link, and five-view exterior gallery.
- `npm test`: passed — 3 test files, 8 tests.
- Targeted ESLint: passed for the Signature page, experience component, and tests.
- `npm run build`: passed — production build, TypeScript, and all static routes completed.

### Performance correction after local review

The first browser-compatible Kray derivative still felt visibly delayed during fast wheel input. Two independent causes were corrected:

1. The original H.264 delivery had only two keyframes across the full 8.08-second orbit, forcing Chromium to decode long spans for every random-access scroll seek.
2. The scrub loop waited for an obsolete seek to finish before accepting the newest scroll position, allowing rapid input to build visible latency.

Final performance delivery:

- File: `public/models/kray/video/kray-360-scroll-1080p-24fps-scrub.mp4`
- H.264 High, `avc1`, 1920×1080, 24 fps, 194 frames
- 66 keyframes — approximately one every 125 ms, matching the proven seek interval of the Forza delivery
- Size: approximately 12.06 MiB
- Duration: 8.083 seconds

The scrub controller now quantizes requests to source frames, limits redundant seeking, coalesces rapid input every 56 ms, and prioritizes the latest scroll target even while an older seek is pending. Browser sampling confirmed that every 120 ms wheel step advanced the video, the controller settled to ready state 4, and no media error occurred.

---

## 2026-08-21 — Kray second-half replacement attempt

The user approved one 36-credit replacement of the rejected Kray A180→A360 half. The generation used the exact A270 image as the primary identity checkpoint, together with A180, A315, and byte-identical A360/A00 anchors. The prompt explicitly required one clockwise direction, a constant 45°/second velocity, fixed camera geometry, and no speed ramp or architecture drift.

- Higgsfield job: `e48d6fb5-3d3a-41a6-9a55-d9415a699469`
- Local render: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-second-half-a270-locked-1080p-4s.mp4`
- Contact sheet: `public/models/kray/video-tests/seedance-motion-transfer/review/kray-second-half-a270-locked-contact-sheet.jpg`
- Discontinuity sheet: `public/models/kray/video-tests/seedance-motion-transfer/review/kray-second-half-a270-locked-spike-review.jpg`
- Verified media: HEVC, 1920×1080, 24 fps, 97 frames, 4.0417 seconds, silent
- Cost: 36 credits; remaining balance: 1780.55 credits

The orbit direction and A270 geometry improved, but QA found a hard one-frame angular jump at 2.50 seconds. Motion at that frame is 4.515× the clip's median frame step. The replacement therefore failed the smoothness requirement and was not stitched or deployed. The current Signature website asset remains unchanged. A further paid retry requires fresh approval.

### Motion-reference correction

The user then supplied the accepted first-half file and requested that its continuous rotation be used as the model for the second half. After a 36-credit preflight, the user explicitly approved one generation. Test 05 used the accepted first-half Higgsfield job as the only motion reference, with A180 and A360 as the only image endpoints and no intermediate image anchor.

- Job: `a3e4360c-2a68-4e76-98ee-a055e906bf21`
- Output: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-motion-referenced-second-half-1080p-4s.mp4`
- Review: `public/models/kray/video-tests/seedance-motion-transfer/review/kray-motion-referenced-second-half-contact.jpg`
- Verified: HEVC, 1920×1080, 24 fps, 97 frames, 4.0417 seconds, silent, approximately 9.86 Mbps
- Cost: 36 credits; remaining balance: 1744.55 credits

The result remains clockwise and visually continuous through the previously broken midpoint. Its largest frame-difference ratio is 2.914× median, materially better than the rejected A270-locked version's 4.515×; direct inspection of the highest-motion frame sequence found no hard angular cut. It is the current best second-half candidate, but remains intentionally unstitched and undeployed pending user review.

---

## 2026-08-21 — Final Kray approval, real-render gallery, and scroll polish

### Final decision

The user approved Test 05 as the Kray second half and directed that it be joined to the accepted first half, deployed to the Signature experience, and made as smooth as possible. Test 05 is therefore no longer a pending candidate. The resulting media remains a deadline-driven visual prototype rather than an architecture-exact source model.

### Final Kray media

- Accepted first half: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-four-anchor-fixed-speed-1080p-4s.mp4`
- Accepted second half: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-motion-referenced-second-half-1080p-4s.mp4`
- HEVC archive: `public/models/kray/video/kray-360-scroll-1080p-24fps.mp4`
- Browser scrub delivery: `public/models/kray/video/kray-360-scroll-1080p-24fps-scrub.mp4`
- Browser verification: H.264 High, 1920×1080, 24 fps, 194 frames, 8.083 seconds, 66 keyframes, approximately 12.05 MB
- Seam QA: the A180 join measured 1.918 against a 2.755 median frame step, so the join is below normal orbit motion rather than a visible spike.
- No generation credits were used for joining or transcoding.

### Explore Details gallery

The generated orbit checkpoints were replaced by five original Kray architectural renders from `Kray_renders`. Optimized 1800×1350 WebP deliveries live in `public/models/kray/gallery/` and cover exterior waterside, living interior, kitchen/lounge interior, deck, and landscape setting. Kray opens directly on the Living interior when **Explore details** is selected.

### Motion and performance decisions

- The UI now follows Motion's spring-smoothed scroll progress directly; the redundant second easing layer was removed to avoid input lag.
- Video seeking is frame-quantized and updated at an adaptive source-frame interval, while newer scroll targets supersede stale ones.
- Product switches remain transform/opacity based and are marked for compositor promotion.
- Forward and reverse browser scrolling both scrubbed continuously with media ready state 4 and no media error.

### Final verification

- `npm test -- --run`: passed — 3 files, 8 tests.
- Targeted ESLint: passed.
- `npm run build`: passed, including TypeScript and static route generation.
- In-browser Kray video, reverse scrub, Explore Details, Living tab, and Kitchen tab: passed.
- Browser console warnings/errors: none.

## 2026-08-21 — Signature model-switch reset and Kray direction audit

### Reported defect

When Forza was scrolled to completion and Kray was selected, the shared scroll track stayed at 100%. Kray therefore mounted on its final frame. The only way to inspect it from that state was to scroll upward, which plays the scrub sequence backward and made the second half appear to reverse direction.

### Correction

- Model selection now returns the Signature track to its exact start before mounting the new model.
- Both the source scroll MotionValue and its spring follower are jumped to zero, preventing residual Forza progress or spring velocity from leaking into Kray.
- Video seek state is reset to frame zero before the new source prepares.
- The reset uses an immediate document-position update; the existing synchronized horizontal product transition masks the state handoff without introducing another delayed scroll animation.

### Kray media audit

The deployed media was inspected independently of its filename. Its angular sequence is continuous in the intended downward-scroll direction: A00 → A315 → A270 → A225 → A180 → A135 → A90 → A45 → A00. The second half is not reversed in the file. The perceived reversal came from entering at progress 100% and then navigating upward.

### Verification

- Reproduction before switch: Forza at `scrollY 3312/3312`, video time 7.583 seconds.
- State after selecting Kray: `scrollY 0`, video time 0, ready state 4.
- Downward Kray samples were monotonic: 0.000, 1.542, 3.125, 3.958, 4.750, 6.333, and 7.917 seconds.
- `npm test -- --run`: passed — 3 files, 8 tests.
- Targeted ESLint: passed.
- `npm run build`: passed.
- Browser console warnings/errors: none.

---

## 2026-08-21 — Tish Half 01 paid motion test

The user explicitly authorized starting Tish video generation. The account balance was 1744.55 credits. Seedance 2.5 preflight matched the approved configuration exactly—`omni_reference`, 1920×1080, four seconds, high bitrate, 16:9, audio off—and returned a cost of 36 credits. One generation was submitted using A00 as the start, A45/A135 as identity and orbit checkpoints, and A180 as the end.

- Job: `67fe9aee-96b9-4c72-afb8-0c6690cf8d02`
- Output: `public/models/tish/video-tests/seedance-2-5-four-anchor-half-01/output/tish-seedance25-four-anchor-fixed-speed-half-01-1080p-4s.mp4`
- Generation record: `public/models/tish/video-tests/seedance-2-5-four-anchor-half-01/generation-record.md`
- Review: `public/models/tish/video-tests/seedance-2-5-four-anchor-half-01/review/`
- Verified: HEVC, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent, approximately 10.38 Mbps
- Cost: 36 credits; remaining balance: 1708.55 credits

QA shows a monotonic front-to-rear orbit, visually coherent architecture at 0.5-second checkpoints, and no hard cut around the largest frame-difference event. Maximum movement is 1.666× the median, below the 3× gate. Cadence nevertheless slows toward the A180 landing: per-second mean frame difference falls from 1.683 to 1.096, with periodic larger steps near frames 12, 36, and 60. The clip is preserved as a review candidate and has not been stitched or integrated. Half 02 requires explicit approval.

---

## 2026-08-21 — Tish animation preflight and gallery preparation

The next Signature-model setup was prepared without spending generation credits. All 13 original `TishX_Renders` files were audited, the existing eight-angle-plus-closure moss-jade orbit was verified, and A00/A360 were confirmed byte-identical at source and 1080p resolutions. The corrected rear-dominant A225 remains the production frame; its front-drift predecessor remains archived as rejected.

Eight original Tish renders were optimized into `public/models/tish/gallery/` for future Explore Details use, covering Living, Kitchen, Bedroom, Bathroom, primary/rear/pool exteriors, and the axonometric plan. The recommended five-tab presentation opens on Living.

The complete no-credit preflight, source-to-delivery mapping, two-half motion recipe, acceptance gates, and integration checklist are recorded in `docs/tish-animation-setup.md`. The subsequently authorized A00→A180 test is recorded above; no Half 02 or full Tish orbit exists yet, and any further paid generation requires fresh approval.

---

## 2026-08-21 — Porsche-style Explore Details bento choreography

The Explore Details overlay was changed from one generic rising modal into a staged four-card assembly. Specification, gallery, build note, and warranty cards now begin from separate spatial origins and use an exponential ease-in curve so the motion starts slowly, accelerates decisively, and resolves into the final bento grid. Closing reverses both the stagger order and each card's spatial path.

Implementation decisions:

- Enter order: specification → gallery → build note → warranty.
- Exit order: warranty → build note → gallery → specification.
- Cards animate only compositor-friendly opacity and transform properties.
- The background and compact header have independent supporting transitions.
- Reduced-motion users skip the spatial assembly.
- The dialog remains mounted until the complete reverse choreography finishes, preserving focus return and accessible close behavior.

Verification:

- Four independent `[data-bento-card]` elements begin at distinct transforms and settle to opacity 1 / no transform.
- Reverse animation visibly progresses in inverse order and fully unmounts the dialog.
- `npm test -- --run`: passed — 3 files, 8 tests.
- Targeted ESLint: passed.
- `npm run build`: passed.
- Browser console warnings/errors: none.

### Superseded after frame-by-frame Porsche comparison

The separate-origin implementation above was rejected during live review because it read as four unrelated cards appearing rather than one interface emerging from the Explore control. A frame-by-frame inspection of the supplied Porsche recording showed a different construction: the complete bento exists first as one compact, faint cluster at the bottom action, then expands outward as a coordinated layout with only a very small settling offset between cards.

The implementation now follows that measured behavior:

- The exact viewport centre of the **Explore details** button is captured when it is selected.
- The final bento is rendered once invisibly for layout measurement; all four cards are then remounted at their real measured paths from that single control position. This prevents the previous random-looking spawn and avoids hard-coded coordinates across responsive sizes.
- Entry uses a restrained 30 ms card-to-card settle, a 1.65-second slow-start expansion, and transform/opacity only. At 90 ms in the 1280×720 browser check, all four card centres were clustered around the Explore centre at `(1188, 684)` before separating into the final grid.
- Retraction follows the same paths back to the Explore control over 1.05 seconds and keeps the dialog mounted until the reverse choreography completes.
- The default interior image is warmed before opening. Remaining gallery images are decoded only after the 1.5-second entrance window, preventing decoding work from competing with the animation.
- Firefox/Zen receives a simpler linear overlay and lighter shadows via a Gecko-only feature query. Chromium retains the richer radial backdrop and original shadows.
- Cards use layout/paint containment, backface hiding, and compositor-friendly transforms; no blur, filter, backdrop-filter, animated shadow, or animated gradient was introduced.
- Reduced-motion users continue to receive the assembled grid without the spatial transition.

Final verification:

- Clean Chromium session: every card began at the measured Explore origin, settled to opacity 1 / no transform, returned toward the same origin on close, and fully unmounted.
- Clean Chromium console: no warnings or errors.
- Firefox headless 1280×720 render: page layout, typography, controls, and Gecko-specific styling loaded successfully.
- `npm test -- --run`: passed — 3 files, 8 tests.
- Targeted ESLint: passed.
- `npm run build`: passed, including TypeScript and static route generation.

---

## 2026-08-21 — Tish quarter experiment paused; Gaze Half 01 rejected

The user reinterpreted the accepted Tish test as one 90-degree quarter because the long structure makes its movement read smaller. A direct Seedance extension job (`d10d22aa-aaf5-42aa-be49-7d64ba5f6976`) failed immediately and charged no credits. A replacement Quarter 02 `omni_reference` job (`303a7102-aed7-4a49-a8be-88b6ba7fb637`) completed for 36 credits and was downloaded to `public/models/tish/video-tests/seedance-2-5-quarter-orbit/q02/output/`. Before QA finished, the user paused Tish and requested another model. Quarter 02 remains unreviewed; Quarter 03/04 were not generated.

The user then explicitly approved uploading Gaze A00/A45/A135/A180 and spending 36 credits on one 1080p, four-second test. Job `ebbb94ab-d2a5-44a5-beba-397549fcc2d8` completed and was preserved under `public/models/gaze/video-tests/seedance-2-5-four-anchor-half-01/`.

Gaze QA found coherent geometry and no hard cut, but the camera performed only a small side-on change rather than the requested A00→A180 orbit. End/reference MAE was 15.6203 and mean frame movement declined from 0.6603 in second one to 0.5049 in second four. The test is rejected and must not be used as the second-half motion reference. No Gaze Half 02 was generated.

### Gaze two-endpoint regeneration

The user explicitly requested one regeneration. The retry removed A45/A135 and used only the existing approved Gaze A00/A180 endpoints; no cross-model motion reference was used. A temporary MCP transport error occurred before submission and produced no job or charge. The identical retry then submitted successfully as job `afb9f146-7bf3-4f5f-bd4b-85325aa5702a` for 36 credits.

The two-endpoint result reaches the rear A180 view and improves end/reference MAE from 15.6203 to 7.2378. Maximum frame movement is 2.316× median, below the 3× cut threshold. Per-second movement varies—2.1470, 1.7416, 2.4111, 2.5481—so the clip is preserved as a candidate pending user review, not yet accepted. No Gaze Half 02 was generated.

### Gaze Half 02 continuation

The user accepted the two-endpoint Half 01 as good enough and explicitly approved one 36-credit Half 02 generation. Seedance 2.5 continued from Gaze A180 to the byte-closing A360 view, using the accepted Half 01 job only as a same-model motion-direction reference.

- Job: `a5683d49-e12b-4029-98c0-f8fa4563628f`
- Output: `public/models/gaze/video-tests/seedance-2-5-two-endpoint-half-02/output/gaze-seedance25-two-endpoint-half-02-1080p-4s.mp4`
- Generation record: `public/models/gaze/video-tests/seedance-2-5-two-endpoint-half-02/generation-record.md`
- Verified: HEVC, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent
- Cost: 36 credits; remaining balance: 1564.55 credits

QA confirms a coherent one-direction A180→A360 continuation. The Half 01/02 join MAE is 2.0100 and the completed-orbit closure MAE is 4.3718. Maximum adjacent-frame movement is 2.8924× median, below the 3× hard-cut gate; however, per-second movement rises from 1.4216 and 1.8621 to 4.0545 and 2.9625. The clip is therefore a review candidate with a known third-second acceleration. It remains unstitched and undeployed pending user acceptance.

---

## 2026-08-21 — Tengo Half 01 paid motion generation

Tish was deliberately deferred until the end of the model sequence. Tengo was selected next because its long rectangular architecture and complete nine-frame indigo-slate orbit set provide a simpler consistency target. The user explicitly approved one paid first-half generation after reviewing the locked A00/A45/A90/A180 inputs.

- Job: `4a7bf95f-27a6-460a-bc7a-aa36e4d87fa3`
- Model: Seedance 2.5, `omni_reference`
- Output: `public/models/tengo/video-tests/seedance-2-5-four-anchor-half-01/output/tengo-seedance25-four-anchor-fixed-speed-half-01-1080p-4s.mp4`
- Browser review: `public/models/tengo/video-tests/seedance-2-5-four-anchor-half-01/output/tengo-seedance25-four-anchor-fixed-speed-half-01-1080p-4s-h264-review.mp4`
- Generation record: `public/models/tengo/video-tests/seedance-2-5-four-anchor-half-01/generation-record.md`
- Verified master: HEVC Main 10, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent, approximately 8.76 Mbps
- Cost: 36 credits; balance moved from 1564.55 to 1528.55 credits

The contact-sheet sequence is monotonic A00→A180 with stable geometry, framing, indigo glow, and no visible cut or direction reversal. Maximum adjacent-frame movement is 1.731× median, below the 3× hard-cut gate. Per-second image-difference means rise from 444.899 to 728.669, 734.337, and 796.489; the long side occupying progressively more pixels explains part of this increase, so the cadence remains a user-review decision. The 10-bit HEVC master was converted locally to an H.264 High/yuv420p review derivative for browser compatibility. Nothing has been integrated and Half 02 requires explicit approval.

### User rejection and corrected A180 candidate

User review identified that the clip ends on a duplicate of the principal front facade rather than a true rear elevation. Inspection confirmed that the problem originates in the supplied `tengo-a180.png` endpoint itself, not only in the video interpolation. Half 01 is therefore rejected and must not be integrated.

A non-destructive corrected endpoint was created at `public/models/tengo/orbit-keyframes-indigo-slate-1080p/tengo-a180-rear-corrected-v1.png`. It preserves the pale shell, charcoal diagonal cladding, side openings, indigo-slate stage, levitation and framing, while replacing the duplicate timber entrance portal with a restrained charcoal rear gable and one clerestory window. Because the actual company rear elevation is undocumented, this is a design candidate requiring user acceptance before any additional paid generation.

### Tengo Half 01 rear-corrected replacement

The user approved the corrected rear candidate. One new 36-credit Seedance 2.5 `omni_reference` job was generated as a replacement for the rejected Half 01.

- Job: `8b4b0e16-a109-4068-b513-46f3df482b70`
- Output: `public/models/tengo/video-tests/seedance-2-5-four-anchor-half-01-rear-corrected-v2/output/tengo-seedance25-half-01-rear-corrected-v2-1080p-4s.mp4`
- Browser review: `public/models/tengo/video-tests/seedance-2-5-four-anchor-half-01-rear-corrected-v2/output/tengo-seedance25-half-01-rear-corrected-v2-1080p-4s-h264-review.mp4`
- Generation record: `public/models/tengo/video-tests/seedance-2-5-four-anchor-half-01-rear-corrected-v2/generation-record.md`
- Verified: 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent
- Cost: 36 credits; remaining balance: 1492.55 credits

Contact-sheet inspection confirms the architectural correction: the camera progresses from the only timber entrance to the charcoal rear gable with one clerestory window, and does not return to or duplicate the front. The sampled orbit is monotonic with coherent product scale, roof, glow, reflection and levitation. Nothing has been integrated and Half 02 remains gated on user acceptance.

### Tengo Half 02 terminal-matched continuation

The user accepted the rear-corrected Half 01 and explicitly approved Half 02. The exact decoded terminal frame from Half 01 was extracted and used as the Half 02 start image. The original A00 image was used as the closure, and the accepted Half 01 job was supplied as a video reference for clockwise direction and speed. The invalid legacy A225/A270/A315 stills were intentionally excluded.

- Job: `cfc6d2ac-7797-4460-866b-15fe32594bd5`
- Output: `public/models/tengo/video-tests/seedance-2-5-terminal-match-half-02/output/tengo-seedance25-terminal-match-half-02-1080p-4s.mp4`
- Browser review: `public/models/tengo/video-tests/seedance-2-5-terminal-match-half-02/output/tengo-seedance25-terminal-match-half-02-1080p-4s-h264-review.mp4`
- Generation record: `public/models/tengo/video-tests/seedance-2-5-terminal-match-half-02/generation-record.md`
- Verified: 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent
- Cost: 36 credits; remaining balance: 1456.55 credits

Contact-sheet inspection shows a monotonic rear-to-opposite-side-to-front continuation. The timber entrance reappears only in the final quarter. The generated first frame differs slightly from the exact supplied terminal (normalized MAE 0.0319048), while the terminal-to-A00 closure MAE is 0.0489437. A short local seam blend/alignment is therefore reserved for the final stitch after user approval. Nothing has been stitched or integrated.

---

## 2026-08-21 — Tengo company-GLB geometry correction

The user rejected the generated Tengo orbit after recognizing that its architecture did not match the supplied model. The earlier AI-built indigo-slate angle set, its inferred rear correction, and both paid motion clips are now superseded as geometry references. They remain preserved for provenance but must not be integrated.

Blender 5.2.0 LTS was installed as a user-only Flatpak and the company file `Assests/3D Models/TENGO 26-08-21.glb` was audited and rendered directly. The GLB imports successfully with 322 mesh objects, 803,511 vertices, 267,837 polygons, 191 materials, and 27 embedded images. It contains no source camera or light.

The real model is an asymmetrical, long two-volume design with a mixed flat/pitched roof, not the earlier generated single-slope cabin. A deterministic fixed-radius orbit was rendered at 1920×1080 using a 52 mm camera, a logical 45-degree source offset for the entrance-facing hero angle, and a subdued obsidian/green product stage. The cabin occupies approximately 70–72% of the hero viewport width.

- Audit: `public/models/tengo/blender-accurate/model-audit.json`
- Final keyframes: `public/models/tengo/blender-accurate/orbit-keyframes-1080p/`
- Contact sheet: `public/models/tengo/blender-accurate/orbit-keyframes-1080p/tengo-real-orbit-contact-sheet.jpg`
- Half mapping: `public/models/tengo/blender-accurate/orbit-keyframes-1080p/orbit-manifest.json`
- Reproducible render script: `scripts/blender/tengo_render_orbit.py`
- Staged Blender scene: `public/models/tengo/blender-accurate/orbit-keyframes-1080p/tengo-real-orbit-stage.blend`

Half 01 is A000→A180 and Half 02 is A180→A360; both share the exact A180 file. A000 and A360 are pixel-identical with RMSE 0, providing a clean full-orbit closure. No image/video generation credits were used for this correction, and no new motion video has been generated or integrated.

### Tengo roof-complete Imagen texture orbit

The user requested a premium textured orbit derived from the corrected company-GLB views, explicitly including the roof and taking the supplied Tengo renders into account. The nine exact Blender frames remain the sole geometry/camera authority. Company renders `4_Tengo.jpg`, `13_Tengo.jpg`, `15_Tengo.jpg`, and `16_Tengo.jpg` were audited for surface evidence: charcoal low-profile roof panels, pearl-white fascia where supported, graphite diagonal flat-lock exterior cladding, walnut recessed walls/soffits, and black-framed glazing.

Eight distinct angles (A000–A315) were textured with the built-in Imagen workflow. Every prompt explicitly required all visible pitched and flat roof planes to be surfaced and prohibited changes to the Blender silhouette, openings, roof junctions, and opposite/rear elevations. A360 is a literal copy of processed A000, producing RMSE `0 (0)` at the loop closure.

- Preserved built-in generation outputs: `public/models/tengo/blender-accurate/styled-imagen-1080p/`
- Actual 1920×1080 final derivatives: `public/models/tengo/blender-accurate/styled-imagen-final-1080p/`
- QA contact sheet: `public/models/tengo/blender-accurate/tengo-styled-roof-orbit-contact-sheet.jpg`
- Final manifest: `public/models/tengo/blender-accurate/styled-imagen-final-1080p/manifest.json`
- First roof-under-specified draft retained only for provenance: `styled-imagen-1080p/tengo-styled-a000-v1.png`; it is superseded by the `roof-v2` sequence.

The raw Blender frames remain authoritative because whole-image generative texturing can still simplify fine facade details between angles. This set is a visual-review candidate, not yet approved for paid motion generation. No Higgsfield credits were used.

### Tengo roof-orbit Half 01 generation — rejected

After the user approved motion generation, one Seedance 2.5 `omni_reference` job was submitted with the roof-complete A000, A045, A090, and A180 frames as ordered anchors. The generic Higgsfield `IN THE DARK` preset recommendation was explicitly declined to prevent restyling. The job cost 36 credits and moved the balance from 1456.55 to 1420.55.

- Job: `9e9c4ab3-3d9c-40e2-b8df-8c7a225fc724`
- Master: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-01/output/tengo-roof-orbit-half-01-1080p-4s.mp4`
- Review copy: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-01/output/tengo-roof-orbit-half-01-1080p-4s-h264-review.mp4`
- Generation record: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-01/generation-record.md`
- QA contact sheet: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-01/review/tengo-roof-orbit-half-01-contact-sheet.jpg`

The result is rejected. Although its per-second difference means are comparatively even, frame 77 contains a visually confirmed hard architectural jump; maximum adjacent-frame movement is 6.517× median, exceeding the 3× cut gate. Half 02 was not generated and nothing was integrated. A retry should use fewer anchors because the four separately textured views force Seedance to reconcile their fine geometric differences as a discrete transition.

### Tengo roof-orbit Half 01 two-endpoint retry

The user approved one 36-credit retry. Seedance 2.5 received only A000 as `start_image` and A180 as `end_image`; A045 and A090 were deliberately omitted to remove the discrete intermediate-anchor reconciliation that caused the previous frame-77 jump.

- Job: `57e6d869-3052-4540-aaf9-568d1ff6ebf3`
- Master: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-01-two-endpoint-retry/output/tengo-roof-orbit-half-01-two-endpoint-1080p-4s.mp4`
- Review copy: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-01-two-endpoint-retry/output/tengo-roof-orbit-half-01-two-endpoint-1080p-4s-h264-review.mp4`
- Generation record: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-01-two-endpoint-retry/generation-record.md`
- Cost: 36 credits; balance moved from 1420.55 to 1384.55

The retry removes the hard cut and remains monotonic. Its maximum/median adjacent-frame difference is 2.659×, below the 3× gate. Cadence is nevertheless uneven: per-second movement means fall from 4.2593 and 3.2706 to 1.8113 and 1.2577, so the orbit materially decelerates toward A180. It is a user-review candidate, not integrated; Half 02 was not generated.

### Tengo roof-orbit Half 02 terminal-matched continuation

The user accepted the two-endpoint Half 01 and approved Half 02. The exact decoded final frame from that Half 01 was uploaded as the Half 02 `start_image`; the byte-closing A360/A000 image was used as the end; and accepted Half 01 job `57e6d869-3052-4540-aaf9-568d1ff6ebf3` was included only as the direction/style video reference.

- Job: `8998e437-3a8c-4fd2-8b6f-c7a71489850d`
- Master: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-02-terminal-matched/output/tengo-roof-orbit-half-02-terminal-matched-1080p-4s.mp4`
- Review copy: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-02-terminal-matched/output/tengo-roof-orbit-half-02-terminal-matched-1080p-4s-h264-review.mp4`
- Generation record: `public/models/tengo/video-tests/seedance-2-5-roof-orbit-half-02-terminal-matched/generation-record.md`
- Cost: 36 credits; balance moved from 1384.55 to 1348.55

Contact-sheet inspection confirms a monotonic continuation in the same camera direction through the opposite side and back to A360. Maximum adjacent-frame movement is 2.194× median, below the 3× gate. The generated first frame still differs slightly from the supplied terminal (normalized MAE 0.03054), and final closure differs from A360 by 0.05952; a short local seam blend/alignment is therefore reserved for the final stitch after user acceptance. Nothing has been stitched or integrated.

### Tengo final stitch and Signature-page integration

The user accepted Half 02 and requested a smooth, jitter-resistant website integration. The accepted halves were joined with a 0.20-second optical crossfade at the rear elevation, motion-interpolated from 24 to 48 fps, and encoded as browser-standard H.264 High Profile with yuv420p, `faststart`, no B-frames, and a fixed 12-frame GOP. The frequent 0.25-second keyframes are intentional: they bound random-access decode work during forward and reverse scroll scrubbing, especially in Firefox/Zen.

- Final browser orbit: `public/models/tengo/video/tengo-360-scroll-1080p-48fps.mp4`
- Verified media: 1920×1080, 48 fps, 376 frames, 7.833333 seconds, 12.29 MB, silent
- Seam review: `public/models/tengo/video/review/tengo-seam-contact-sheet.jpg`
- Full-orbit review: `public/models/tengo/video/review/tengo-orbit-contact-sheet.jpg`

Tengo is now available in the Signature selector with its own restrained indigo/obsidian ambient glow, the real 2 BHK and 3 BHK specifications, and five optimized company-render views: exterior, living, bedroom, dining, and cutaway plan. The scroll stage uses the same Motion spring and 48 fps frame mapping as Forza.

Live browser QA uncovered and fixed a model-transition race: AnimatePresence briefly retains the outgoing video during the horizontal cascade, so a shared object ref could leave the scrub controller connected to the old model. The video now uses a callback ref that retains only the incoming non-null element. Verified behavior after the fix:

- Tengo loads at frame zero with `readyState 4`, 1920×1080 media, and no media error.
- Forward and reverse scroll samples are monotonic and cross the Half 01/Half 02 seam without a direction reversal.
- Switching at a late scroll position resets both page scroll and the incoming model video to zero.
- Tengo Explore Details exposes its company-render gallery and `1,426 sq ft` specification.
- Focused component tests: 10/10 passed.
- Next.js production build: passed, including TypeScript and static generation.

---

## 2026-08-22 — Trib Half 01 two-endpoint generation

The user selected Trib as the next Signature model and explicitly approved beginning the first paid half after a live cost check. The corrected Seedance 2.5 preflight used the current parameter names—`resolution`, `bitrate_mode`, and `generate_audio`—and returned exactly 36 credits for a four-second, 1080p, high-bitrate, silent `omni_reference` job.

To reduce the architectural jumps previously caused by reconciling independently generated intermediate stills, only Trib A00 and A180 were supplied. The prompt locked a clockwise 180-degree camera orbit, constant 45°/second motion, the steep symmetrical A-frame, dark standing-seam planes, front glazing, true timber rear, levitation, reflection, lighting, and smoked-amber stage.

- Job: `976c65f8-691e-4406-8afe-b0d12769119c`
- Cost: 36 credits
- Master: `public/models/trib/video-tests/seedance-2-5-two-endpoint-half-01/output/trib-seedance25-two-endpoint-half-01-1080p-4s.mp4`
- Record: `public/models/trib/video-tests/seedance-2-5-two-endpoint-half-01/generation-record.md`
- Verified media: HEVC, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent

The sampled sequence is monotonic and visually coherent from the glazed front to the true timber rear. Maximum adjacent-frame movement is `1.781×` the median, below the `3×` hard-cut gate. Cadence nevertheless slows materially in the final second: per-second mean frame differences are `1.9476`, `1.5755`, `1.4317`, and `0.6782`. The clip is therefore preserved as a review candidate. Half 02 has not been generated, stitched, or integrated.

### Trib stair-consistency repair

User review identified that the generated Trib orbit stills changed the stair width and placement across angles. A non-destructive V1 repair set was created with built-in ImageGen, treating A00 as the single physical stair authority. A45, A90, A135, A270 and A315 retain the same front-only stair unit under perspective; A180 contains no visible stairs; and A225 no longer attaches a second stair assembly to the timber rear facade. A360 is again an exact A00 copy.

- Source candidate: `public/models/trib/orbit-keyframes-smoked-amber-stair-corrected-v1/`
- 1080p candidate: `public/models/trib/orbit-keyframes-smoked-amber-stair-corrected-v1-1080p/`
- QA sheet: `public/models/trib/orbit-keyframes-smoked-amber-stair-corrected-v1/trib-stair-corrected-contact-sheet.jpg`
- Repair record: `public/models/trib/orbit-keyframes-smoked-amber-stair-corrected-v1/repair-record.md`

The prior orbit files were preserved. This repair does not resolve the larger source-evidence gap: no company rear view or Trib 3D model exists, so the timber rear elevation and its decorative details remain conceptual. No video credits were spent and the candidate has not replaced production assets.

#### A270 facade-protection correction

User review correctly identified that the first A270 stair repair had changed the approved front facade. A second, more constrained attempt used the untouched A270 as the target and only a cropped A00 staircase as reference, but it still shifted the cabin and altered facade proportions. Both generated A270 repairs were rejected. The original A270 was restored into both V1 candidate directories, and the contact sheet was rebuilt. This establishes a strict rule for the remaining review: preserving verified cabin architecture takes priority over generatively normalizing a small stair discrepancy. No video credits were used.

The user subsequently approved the second A270 result and selected its three-tread staircase as the physical reference. The candidate was revised accordingly: A270 now uses the approved frame; A00, A45, A90, and A315 were regenerated against a cropped reference of that stair assembly; A135 was retained because it already follows the three-tread rule; A180 and A225 remain stairless rear views; and A360 was re-closed byte-for-byte to A00. The 1080p derivatives and QA contact sheet were rebuilt. These were built-in still-image edits and did not consume Higgsfield video credits.

### Trib clean-geometry V2 orbit

The user rejected the broader Trib orbit after identifying three continuity faults: changing stair dimensions, an invented see-through/cut-out section in a roof plane, and random logs/props on the rear. A separate V2 pack was built rather than overwriting prior provenance.

The V2 geometry lock has two solid uninterrupted standing-seam roof planes, one glazed front end, one fixed centered three-tread front stair, and one completely clean solid timber rear with no stairs, openings, logs, lights, or props. A00 and A360 are byte-identical. All nine frames have 1920×1080 derivatives and a new contact sheet.

- Source pack: `public/models/trib/orbit-keyframes-smoked-amber-clean-geometry-v2/`
- 1080p pack: `public/models/trib/orbit-keyframes-smoked-amber-clean-geometry-v2-1080p/`
- Geometry record: `public/models/trib/orbit-keyframes-smoked-amber-clean-geometry-v2/geometry-lock.md`
- QA sheet: `public/models/trib/orbit-keyframes-smoked-amber-clean-geometry-v2/trib-clean-geometry-v2-contact-sheet.jpg`

One A270 draft was rejected because using the contaminated old A270 as a camera reference reintroduced a triangular roof opening. The final A270 was generated only from the clean A225 and approved front identity. No Higgsfield video credits were used.

The existing four-second Half 01 remains only partially reusable: its old A180 source contains the now-rejected rear stair, logs, and lights. It can be trimmed before the old rear endpoint and blended into the new clean A180, or retained only as direction/cadence reference for a later clean generation.

### Trib clean-geometry V2 Half 01 generation

The user approved restarting Trib Half 01 from the clean V2 orbit. Seedance 2.5 received only the clean A00 and A180 endpoints to minimize intermediate-frame reconciliation errors. The four-second, 1080p, high-bitrate, silent preflight returned exactly 36 credits; the job was submitted once and the balance moved from 1312.55 to 1276.55 credits.

- Job: `7de0bfb1-7c5f-416c-8688-7ce90615167c`
- Master: `public/models/trib/video-tests/seedance-2-5-clean-v2-half-01/output/trib-clean-v2-half-01-1080p-4s.mp4`
- Record: `public/models/trib/video-tests/seedance-2-5-clean-v2-half-01/generation-record.md`
- Verified container: HEVC, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent
- SHA-256: `a878af2d7e30957539a6424ad27729f5634348219511c99dba66574a65018e95`

The prompt locks a single clockwise A00→A180 orbit at constant nominal speed while treating the roof planes, three-tread front stair, and prop-free timber rear as immutable. The clip is preserved as a review candidate only. Half 02 has not been generated, stitched, or integrated.

### Trib clean-geometry V2 Half 02 generation

After approving the fresh Half 01, the user authorized the continuation. The generic Higgsfield `IN THE DARK` preset recommendation was declined to prevent restyling. Seedance 2.5 received clean A180 as the start, byte-closing A360 as the end, and the accepted Half 01 master only as a direction, framing, and cadence reference.

- Job: `7aaca3d9-063d-41c8-8b6c-4ff8ad26feed`
- Cost: 36 credits; balance moved from 1276.55 to 1240.55
- Master: `public/models/trib/video-tests/seedance-2-5-clean-v2-half-02/output/trib-clean-v2-half-02-1080p-4s.mp4`
- Record: `public/models/trib/video-tests/seedance-2-5-clean-v2-half-02/generation-record.md`
- Verified container: HEVC, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent
- SHA-256: `6e981e5d6c700f6f175ca2db414f27fafba517d8529d3f16f54ab473dfe1450d`

The prompt requires the same clockwise direction from frame one, a prop-free rear, uninterrupted opaque roof planes, and exactly one three-tread stair appearing only at the front. This is a review candidate. No stitch, interpolation, browser transcode, or website integration has been performed.

---

## 2026-08-23 — Trib final orbit and Signature-page integration

After the user approved both clean-geometry V2 halves, the preserved 10-bit HEVC masters were decoded locally into lossless intermediates. No source master was overwritten, no remote upload was used, and no generation credits were spent during integration.

The halves were joined at their shared clean A180 rear elevation with a controlled 0.20-second crossfade, motion-interpolated from 24 to 48 fps, converted to browser-standard H.264 High Profile/yuv420p, and written with `faststart`, no B-frames, and intra-coded frames for bounded random-access work during forward and reverse scroll scrubbing.

- Final browser orbit: `public/models/trib/video/trib-360-scroll-1080p-48fps.mp4`
- Verified media: 1920×1080, 48 fps, 376 frames, 7.833333 seconds, 12.29 MB, silent
- SHA-256: `557b1206150c90f8f601bdada3416a11b18cce9f8caddadaf0125e9e21e41c43`
- Seam review: `public/models/trib/video/review/trib-seam-contact-sheet.jpg`
- Full-orbit review: `public/models/trib/video/review/trib-orbit-contact-sheet.jpg`

Trib is now available in the Signature selector with its verified Trib Studio data: 436 sq ft, one bed, one bath, one kitchenette, Smart home, and ₹21.80 lakh. Its experience uses a restrained smoked-amber ambient glow and three model-specific narrative callouts.

Five actual company renders were optimized into `public/models/trib/gallery/`: forest exterior, bedroom, kitchenette, bathroom, and forest setting. The detail layer uses those images with the same existing bento-card entrance and gallery controls as the other Signature models.

Verification:

- Component tests: 15/15 passed.
- Next.js production build: passed, including TypeScript and static generation.
- Live browser QA: Trib loads at frame zero with `readyState 4`, 1920×1080 media and no media error; mid-page scroll advanced the scrub to 5.083333 seconds; switching reset page scroll to zero; Explore Details exposed four bento cards, the real bedroom render, 436 sq ft, and ₹21.80 lakh.
- Browser console: no errors or warnings.
- Repository-wide lint remains blocked by a pre-existing `/journal` raw-anchor error and two unrelated warnings; the modified Signature files introduce no reported lint issue.

---

## 2026-08-23 — Octapod geometry V2 approval frames

The earlier Octapod orbit set was rejected during user review because several frames repeated the principal facade, camera progression was not a reliable 45-degree sequence, and facade/glazing placement drifted between views. A separate Geometry V2 set was created without overwriting the earlier provenance.

The rebuild uses the company octagonal plan and principal exterior renders as authority. It locks one regular eight-sided shell, one fixed front-glazing sector, opaque side/rear sectors, a continuous charcoal faceted fascia, a thin octagonal plinth, fixed product scale, a 50 mm eye-height orbit camera, a 55 cm levitation gap and the muted-aubergine stage. The angle sequence now advances clockwise through A00, A45, A90, A135, A180, A225, A270 and A315. A360 is byte-identical to A00.

- Source frames: `public/models/octapod/orbit-keyframes-muted-aubergine-geometry-v2/`
- 1080p review frames: `public/models/octapod/orbit-keyframes-muted-aubergine-geometry-v2-1080p/`
- Contact sheet: `public/models/octapod/orbit-keyframes-muted-aubergine-geometry-v2/octapod-geometry-v2-contact-sheet.jpg`
- Generation record: `public/models/octapod/orbit-keyframes-muted-aubergine-geometry-v2/generation-record.md`

One initial A90 draft was rejected because it displayed glazing on both outer edges. The accepted A90 candidate contains only the correct front-glazing sliver on the far-left edge. No video-generation credits were used. Motion generation remains blocked until the user approves the complete V2 contact sheet.

---

## 2026-08-23 — Fresh-chat context consolidation

The user requested a durable context handoff before starting a new, lighter Codex chat. No production code, model media, Git state, or remote service was changed during this documentation pass.

Repository context was consolidated into:

- `docs/current-handoff.md` — working paths, locked product/motion decisions, implementation snapshot, exact next action, and a copy-ready fresh-chat prompt;
- `docs/model-status.md` — authoritative per-model frame/video/integration status and approval gates;
- `docs/decision-register.md` — compact active decisions separated from chronological provenance;
- `AGENTS.md` — repository instructions requiring future chats to read the handoff and preserve the dirty worktree, approval gates, and provenance assets.

Current source-code verification shows five models active in `/models/signature`: Forza, Kray, Gaze, Tengo, and Trib. Tish remains deferred. Octapod Geometry V2 frames exist locally, but no `public/models/octapod/video-tests/` output exists; a fresh chat must verify any external job state before submitting or charging a retry. Krov, X3, and X2 remain frame-only prototypes.

The linked Obsidian dashboard under `Projects/Alphacode AI` was also created/updated as a concise working layer. The repository remains the source of truth for implementation and generation records.

---

## 2026-08-23 — Octapod Geometry V2 Half 01 generation and QA

The user explicitly approved one 36-credit Octapod Half 01 generation after a live preflight reported Seedance 2.5, `omni_reference`, A00/A180 endpoints, four seconds, 1920×1080, high bitrate, 16:9 and audio off. The latest 100 video generations were checked first and contained no Octapod job, preventing a duplicate submission. Balance moved from 1240.55 to 1204.55 credits.

- Job: `97654027-2b93-4104-9d9a-2ac940df5281`
- Master: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-half-01/output/octapod-geometry-v2-half-01-1080p-4s.mp4`
- Browser review: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-half-01/output/octapod-geometry-v2-half-01-1080p-4s-h264-review.mp4`
- Checkpoint sheet: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-half-01/review/octapod-geometry-v2-half-01-checkpoints.jpg`
- Maximum-step sheet: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-half-01/review/octapod-geometry-v2-half-01-max-step.jpg`
- Record: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-half-01/generation-record.md`
- Master SHA-256: `328177564dbffd86ced8e717ff52ececc51894f92ae4afe1a713c52ee63cc026`

The generation deliberately followed the successful Trib two-endpoint method and excluded the rejected Kray multi-anchor and motion-reference recipes. Visual QA shows a monotonic clockwise front-to-rear orbit, no duplicated principal facade, stable octagonal massing, and no hard camera cut. Maximum adjacent-frame motion is 2.488× median; direct inspection around frame 35→36 confirms continuous rotation.

The constant-speed instruction nevertheless failed. Per-second adjacent-frame difference means are `3.8130`, `4.4889`, `1.8971`, and `0.8959`, showing heavy deceleration through the final two seconds. Half 01 is therefore preserved as a user-review candidate rather than approved production media. No Half 02, retry, stitch, integration, or additional credit spend is authorized.

### User rejection and five-view retry preflight

User visual review rejected the clip because a facade wall/opening disappears or changes identity during the orbit, particularly around the A45→A90 region. This semantic architecture failure overrides the earlier sampled-checkpoint description. The 2.488× maximum/median adjacent-frame ratio only shows that there is no abrupt camera cut; it does not prove that walls and openings remain physically continuous through a smooth generative morph.

At the user's request, A45, A90, and A135 from the locked Geometry V2 sequence were uploaded as additional architectural checkpoints. Seedance 2.5 accepted a no-charge preflight containing five ordered inputs—A00 `start_image`, A45/A90/A135 `image_references`, and A180 `end_image`—with no video reference or style preset. The revised prompt treats the views as mandatory one-second checkpoints of one rigid eight-facet shell and explicitly prohibits walls, panels, openings, seams, or the front glazing sector from disappearing, migrating, merging, or changing identity.

- Preflight: Seedance 2.5 `omni_reference`
- Settings: four seconds, 1920×1080, 16:9, high bitrate, audio off
- Quote: 36 credits
- Live balance: 1204.55 credits; projected balance after one retry: 1168.55
- Preflight status at that point: not submitted; fresh user approval was still required

### Octapod five-view Half 01 retry generation and QA

The user explicitly approved the exact preflight. One Seedance 2.5 `omni_reference` job was submitted with A00 as `start_image`, A45/A90/A135 as ordered `image_references`, and A180 as `end_image`. No video/motion reference or style preset was used. The job cost 36 credits and moved the balance from 1204.55 to 1168.55.

- Job: `c062d182-b362-4125-b613-fed393eaf84f`
- Master: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-five-view-half-01-retry/output/octapod-geometry-v2-five-view-half-01-retry-1080p-4s.mp4`
- Browser review: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-five-view-half-01-retry/output/octapod-geometry-v2-five-view-half-01-retry-1080p-4s-h264-review.mp4`
- Record: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-five-view-half-01-retry/generation-record.md`
- Master SHA-256: `3d26c44ee5fa3ff81f9e0b3c797257f94a8e2a2cc3ad6335905bba11cf22152a`
- Verified: HEVC, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent

The source master was decoded locally to all 97 lossless PNG frames. All-frame, quarter-second, half-second, maximum-step, and reference-comparison sheets show materially improved semantic continuity: the same front glazing sector progressively self-occludes, the opaque right/rear cladding remains continuous in the sampled sequence, no duplicate front facade appears at the rear, and no hard cut is visually confirmed. Maximum adjacent-frame movement is 2.486× median at frame 35→36; direct inspection shows continuous rotation.

The timed-checkpoint and constant-speed instructions still fail. Per-second movement means are `3.4448`, `4.8360`, `2.8549`, and `0.6684`; the last half-second falls to `0.1879`. Seedance treats the intermediate images as identity/architecture guidance rather than literal timed keyframes, reaches the rear early, and nearly holds at the endpoint. The retry is preserved as a user-review candidate, not integrated. Half 02 requires explicit acceptance plus a fresh paid preflight.

### User rejection and standalone Half 02 preflight

User full-motion review rejected the five-view Half 01 because Seedance forces a facade panel to appear without a physical source. This semantic failure overrides the all-frame contact-sheet sampling and the sub-3× cut metric. Both Octapod Half 01 generations are rejected and neither may be used as a motion reference or production asset.

The user requested a second-half test. The clean Geometry V2 A180/A225/A270/A315/A360 sequence was inspected before preflight. Its critical event is the fixed front glazing sector first becoming visible as a narrow sliver at the far right near A270. Supplying all five references again risks another forced reconciliation event, so the selected recipe uses three constraints only: A180 rear start, A270 exact side midpoint, and the byte-closing A360/A00 front end. A225/A315 and both rejected motion clips are excluded.

- Preflight: Seedance 2.5 `omni_reference`
- References: clean A180 `start_image`, clean A270 `image_references`, byte-closing A360/A00 `end_image`
- Settings: four seconds, 1920×1080, 16:9, high bitrate, audio off, no style preset
- Quote: 36 credits
- Live balance: 1168.55 credits; projected balance after one test: 1132.55
- Preflight status at that point: Half 02 not submitted; fresh user approval was still required

This test cannot be guaranteed to behave like rigid 3D geometry. The reduced-anchor recipe is the best remaining Seedance compromise between endpoint-only drift and five-frame panel reconciliation. It must be reviewed as a standalone experiment and cannot be stitched unless a separate clean compatible Half 01 is later produced.

### Octapod three-anchor Half 02 generation and QA

The user approved the exact 36-credit preflight. One Seedance 2.5 `omni_reference` job was submitted with clean A180 as `start_image`, clean A270 as the only `image_references` midpoint, and byte-closing A360/A00 as `end_image`. A225/A315, both rejected Octapod clips, and style presets were excluded. Balance moved from 1168.55 to 1132.55.

- Job: `10768561-ac62-4920-b575-d3d2d646af04`
- Master: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-three-anchor-half-02/output/octapod-geometry-v2-three-anchor-half-02-1080p-4s.mp4`
- Browser review: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-three-anchor-half-02/output/octapod-geometry-v2-three-anchor-half-02-1080p-4s-h264-review.mp4`
- Record: `public/models/octapod/video-tests/seedance-2-5-geometry-v2-three-anchor-half-02/generation-record.md`
- Master SHA-256: `47f50ebc7bb272e25fbe01fd4c57bf3711138556a6196050bed5aa526eba71f2`
- Verified: HEVC, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent

The source was decoded to all 97 lossless frames. The glazing first enters progressively from the far-right corner across frames 30–42, while the opaque cladding remains contiguous as it rotates away. All-frame and quarter-second sheets show no sampled panel pop, duplicate front, or hard cut. The three largest transitions were compared directly and preserve continuous perspective movement. Maximum adjacent-frame change is 1.852× median, and cadence CV improves to 0.2983; per-second means are `2.0135`, `2.6341`, `3.7688`, and `3.7622`.

The midpoint contract still fails. Generated frame 48 at 2.0 seconds exposes substantially more front glazing than the clean A270 reference; the narrow A270-like side view occurs closer to 1.5 seconds. The result is preserved as the cleanest Octapod motion candidate so far, but only as a standalone user-review candidate. It cannot be stitched or integrated without a clean accepted Half 01 and explicit full-motion approval.

## 2026-08-23 — Octapod partial Signature integration

After full-motion review, the user accepted standalone Half 02 job `10768561-ac62-4920-b575-d3d2d646af04` as workable and approved website implementation. The accepted source remains A180 rear→A360 front. A separate delivery derivative reverses playback order so the Signature hero begins on the glazed front and scrolls through a truthful 180-degree path to the opaque rear. The page labels this as a 180-degree experience; it is not represented as a full orbit.

- Browser scrub media: `public/models/octapod/video/octapod-half-orbit-1080p-24fps-scrub.mp4`
- Delivery SHA-256: `eb7fc62aaa6023c3f0fcd7db6465a4d0f28a22fb477ae430811b4919e21f8310`
- Encoding: H.264 Baseline, 1920×1080, yuv420p, 24 fps, 97 frames, 4.041667 seconds, `faststart`, silent, keyframes every 0.125 seconds.
- Gallery: five 1440×810 exterior WebPs from approved Geometry V2 angles A00 through A180 in `public/models/octapod/gallery/`.
- Website: Octapod was added to the active Signature route, the single-mounted-video selector, model-specific copy and muted-aubergine ambient treatment, enquiry/configuration links, and Explore Details gallery.
- Scope guard: both Half 01 attempts remain rejected and were not stitched, referenced, or exposed by the website.

Validation passed targeted ESLint, all 16 Vitest tests, and the Next.js 16.3.1 production build. Live browser QA at the default desktop viewport and 390×844 mobile verified the active selector, responsive title/gallery, ready scrub media, monotonic forward and reverse seeking, opaque rear endpoint, and no console warnings or errors.

## 2026-08-23 — Octapod full-stitch website override

The user clarified that the first half should also be implemented and explicitly directed use of the latest five-view Half 01 retry together with the accepted Half 02. This overrides the earlier website exclusion but does not erase the known Half 01 failure: full-motion review previously found a facade panel appearing without a physical source.

The lossless decoded frame sequences were joined in A00→A180→A360 order with a 0.20-second dissolve across the near-static rear endpoints. Raw terminal/start normalized MAE is `0.0144429`; the largest adjacent normalized MAE within the inspected blended seam window is `0.0107842`.

- Half 01 job: `c062d182-b362-4125-b613-fed393eaf84f`
- Half 02 job: `10768561-ac62-4920-b575-d3d2d646af04`
- Active browser orbit: `public/models/octapod/video/octapod-360-scroll-1080p-24fps-scrub.mp4`
- SHA-256: `65bf1429901003dfcf49844a8e0884ff98152555fd890d8ff4024b153fb1246a`
- Encoding: H.264 High, 1920×1080, yuv420p, 24 fps, 189 frames, 7.875 seconds, `faststart`, no B-frames, 63 keyframes at 0.125-second intervals.
- Stitch record: `public/models/octapod/video-tests/stitch-five-view-half-01-three-anchor-half-02/generation-record.md`
- Rear-seam review: `public/models/octapod/video-tests/stitch-five-view-half-01-three-anchor-half-02/review/octapod-rear-seam-contact-sheet.jpg`

The Signature component now uses the full asset and restores Octapod's 360-degree accessibility label. The earlier Half 02-only delivery remains preserved but is no longer active. No generation credits were spent.

Final verification passed targeted ESLint, all 16 Vitest tests, and the Next.js 16.3.1 production build. Live browser QA loaded the correct 7.875-second media, showed front→rear→front progression, reversed through the join with decreasing media time, and reported no console warnings or errors.

## 2026-08-23 — Octapod details alignment and company-render gallery

The user supplied a desktop screenshot showing the OCTAPOD title clipped against the specification-card edge, a loosely proportioned details grid, and an exterior-only gallery. They explicitly requested interior images. The supplied company asset tree was audited and five real Octapod renders were selected; no new images were generated.

- Gallery: forest exterior, wide timber bedroom, bedroom feature-wall detail, woodland setting, and bedroom/bath cutaway.
- Delivery: five optimized 1440×810 WebPs in `public/models/octapod/gallery/`.
- Layout: the details grid now uses a bounded responsive height, balanced columns, a compact lower row, container-aware title sizing, and a bottom-anchored configuration action.
- Responsive behavior: desktop and mobile title widths remain inside their cards; mobile gallery tabs retain horizontal scrolling.
- Accessibility: every tab maps to a descriptive image label, and the gallery tablist is labelled as a view selector for the active model.

Targeted ESLint, all 16 Vitest tests, and the Next.js 16.3.1 production build passed. Live browser QA at 1536×848 and 390×844 exercised all five Octapod tabs, confirmed each selected state and matching image, measured the title without overflow, and reported no console warnings or errors.

## 2026-08-24 — Krov flat-deck/skylight V4 partial rebuild

The original Krov contact sheet was rejected because multiple labels repeated substantially similar front compositions instead of forming a trustworthy 45-degree orbit. A fresh built-in image-generation workflow was started without overwriting the original set. Early raised-substructure drafts and a flat-deck V3 branch were superseded locally after the user clarified the construction and opening schedule.

The active V4 still contract is:

- one thin single-level floating timber deck, with no raised platform, stone base, firewood store, posts, stairs, or railings;
- a shallow compound multi-plane roof rather than a simple triangular/gable extrusion;
- one fixed rectangular skylight above the bedroom;
- full-height glazing and the entrance on the front long elevation only;
- one long horizontal bedroom window on the right short elevation;
- one normal centered two-pane window on the rear long elevation;
- a completely solid left short elevation;
- no exterior washroom door—the door visible in company interior references is internal.

Current V4 source frames are A00, A45, A90, A180, and A270 at 1672×941. Matching 1920×1080 deliveries and `krov-v4-progress-contact-sheet.jpg` are stored beside them. A135, A225, A315, and A360 are intentionally absent pending review. No motion generation, website integration, or external credit spend occurred.

## 2026-08-24 — Signature release polish and commercial hierarchy

The Signature hero and Explore Details specification panel received a focused spacing and typography audit. Prices previously rendered at utility-label scale, so the price is now gold and heavier in the hero metadata and receives a restrained highlighted row with 19–23 px responsive type in the specification card. Other specification values increased to 13 px, supporting labels to 10 px, and row heights/gaps were normalized for desktop and mobile. Gallery tabs, detail-header controls, note-card labels, and supporting feature copy also received small legibility increases without changing the existing obsidian/antique-gold visual language.

Repository-wide release cleanup replaced the Journal raw home anchor with Next `Link`, used the existing About timeline identifier on its article, and replaced the Journal modal raw image with optimized Next `Image`. Repository-wide ESLint and all 16 Vitest tests pass. A Next.js 16.3.1 production build completes successfully, and live 1536×848 plus 390×844 screenshots confirm the commercial hierarchy and responsive spacing.

## 2026-08-24 — Bespoke route hierarchy and scroll-authored narrative

The user approved implementing the annotated Bespoke mock into the actual Models hierarchy. `/models/bespoke` now carries a dedicated black, ivory, and antique-gold experience, while the existing exterior product stage remains under `/models/signature`. The Models entry cards were relabelled `Signature Models` and `Bespoke` to make that hierarchy explicit; no Signature media or interaction behavior changed.

The opening metadata table was removed. A prominent Signature-versus-Bespoke split now answers “Why Bespoke, not a model?” near the top. The redundant Input/Design/Outcome rows were also removed. The centerpiece is a pinned four-stage sequence—Land, Brief, Architecture, Original home—in which a gold progress line and arrow follow document scroll, the active narrative changes by stage, and three project images crossfade behind it. The page then moves through the retained Bespoke difference statement, selected commissions, and a final gold `Share your land and brief` link to `/enquiry`.

The current Project N, Suite Luma, and Project K WebPs are optimized temporary layout images derived from existing assets and are explicitly not final approved renders. Live browser QA verified the scroll state at approximately 44 percent, where the arrow and `Interpret the brief` stage advanced together and the image had crossfaded. Desktop and 390×844 mobile layouts were checked; mobile had no horizontal overflow and reached the enquiry handoff cleanly. Repository-wide ESLint, TypeScript, all 16 Vitest tests, and the Next.js 16.3.1 production build pass.

## 2026-08-24 — Bespoke motion-performance pass

At the user's request for substantially smoother animation, the Bespoke journey's 50 ms document polling and per-scroll React state updates were removed. Motion's `useScroll` now feeds a tuned damped spring; image opacity and scale, the gold progress line, and the arrow position derive directly from that shared Motion value. The arrow travels through a measured transform distance rather than animating layout position. React state changes only when crossing one of the four narrative stages, and AnimatePresence eases the stage copy between those boundaries. Journey images load eagerly to avoid a first-crossfade hitch, reduced-motion preference remains respected, and the live announcement is separated from overlapping visual exit/enter layers.

Hydrated browser QA exercised Land, Brief, Architecture, and Original home at 1536×960, plus a 390×844 mobile midpoint. The arrow and line settled at the expected progress, image opacity changed continuously across overlaps, mobile remained free of horizontal overflow, and the console reported no warnings or errors. ESLint, TypeScript, all 16 Vitest tests, and the Next.js 16.3.1 production build pass.

## 2026-08-24 — Bespoke black-surface grain

The user requested a faint texture and noise treatment for the black background. A seamless warm monochrome fractal grain was embedded directly in the Bespoke CSS and applied to the true-black page surface plus the softer-black comparison section. After live review, the first treatment was judged too faint at normal viewing distance; its luminance variation, warmth, and grain density were increased to a visible but still restrained final level. The treatment adds no external asset request and is excluded from project imagery and the antique-gold enquiry panel. Live browser review confirmed that the stronger texture does not reduce headline or body-copy contrast and produced no console warnings.

## 2026-08-25 — Bespoke light architectural-paper palette

At the user's request, the Bespoke page moved from a black editorial surround to a warm light-paper system. The hero, navigation, difference section, commission gallery, and comparison surround now use dark ink on warm paper with a recalibrated brown mineral grain. Gold text was darkened for legibility on paper, while a separate brighter gold remains scoped to the image journey.

The comparison retains its black Signature card and antique-gold Bespoke card so the two paths remain unmistakable. The pinned journey remains dark and cinematic with ivory copy, and the final enquiry panel remains gold. Live browser QA confirmed the light hero, comparison contrast, dark journey copy/accent values, and zero console warnings.

## 2026-08-25 — Bespoke Radian-inspired vertical scrollytelling

At the user's direction, the Bespoke journey was changed from a horizontal arrow-and-stage rail to a vertical feature sequence inspired by the interaction cadence of Radian's product storytelling. This is an interaction reference only: the OKNO light-paper palette, typography, copy, project media, and page hierarchy remain original to the Bespoke route.

The four chapter titles now travel vertically through a fixed focus mark. The centered chapter becomes fully legible while neighboring chapters fade, a slim gold line records overall progress, and a contained architectural frame remains pinned beside the narrative while its photographic layers crossfade and settle. The active supporting copy and media caption transition only at chapter boundaries. All continuous movement is derived from the same damped Motion spring using transform and opacity; no document polling or per-frame React state was introduced. A compact image-first mobile layout is included.

Live desktop QA exercised the scroll sequence at the beginning, 34 percent, 67 percent, and 99 percent. The accessible stage announcement resolved respectively to Land, Brief, Architecture, and Original Home, and the expected image layer was visible at each checkpoint. Repository-wide ESLint and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Bespoke narrative and commission image-generation pass

The user rejected the temporary Bespoke project renders as visually flat and requested appropriate imagery for all four journey stages plus more tactile project images. Seven new 16:9 assets were produced with the built-in image-generation workflow and integrated without overwriting the prior files.

The journey is now an explicit visual progression: an untouched surveyed site for Land, a tactile tracing-paper and material table for Brief, a physical topographic study model for Architecture, and a buildable courtyard residence at blue hour for the Original Home. The shared art direction uses warm limestone, weathered bronze, dark umber, smoked olive, bone, natural shadow falloff, fine analog grain, and restrained architectural-editorial composition. No text or branding is baked into the imagery.

Project N, Suite Luma, and Project K received separate material-realism edits using their prior local WebPs as strict reference targets. The prompts preserved building massing, openings, roof silhouettes, camera positions, and main landscape compositions while replacing flat CGI surfaces with nuanced stone, timber, bronze, glass, vegetation, water, and controlled dusk lighting. These remain generated visual prototypes and are not construction evidence.

- Journey: `journey-land-v2.webp`, `journey-brief-v2.webp`, `journey-architecture-v2.webp`, `journey-original-v2.webp`
- Commissions: `project-n-v2.webp`, `suite-luma-v2.webp`, `project-k-v2.webp`
- Delivery: 1672×941 WebP, quality 88, stored under `public/models/bespoke/`
- Source handling: built-in generation masters remain under the Codex generated-image store; prior project WebPs remain preserved and are no longer active

Live browser review confirmed the Brief-stage crop inside the pinned media frame and the full-width Project N commission presentation. Repository-wide ESLint, TypeScript through the Next build, static route generation, and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Enquiry page editorial de-boxing

The user supplied a contact-form reference and rejected the existing three bordered enquiry cards as too boxy. The page was reorganized into an editorial composition: a large process photograph on the left, the active form on the right, and a restrained three-part enquiry index above. The index is implemented as an accessible tablist with one active gold rule rather than three cards.

The existing generated Bespoke brief image is reused as the process photograph. A live HTML caption overlays `Land → Brief → Proposition`, keeping all labels responsive and accessible rather than baking them into the image. The form fields now use open underline controls, the active enquiry receives its own typographic heading, and the submit action is the only solid control. The former decorative coordinate rails and animated blur were removed. The opening transition now uses transform and opacity only, and a reduced-motion fallback disables entrance choreography.

The unverified promise of a response within one working day was removed and replaced with neutral routing language. Live browser QA confirmed the full desktop composition, the process-step overlay, and the Home-to-Developer tab switch with the correct field set. Repository-wide ESLint, TypeScript through the Next build, static route generation, and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Enquiry selector proportion correction

The user clarified that the three enquiry choices should retain the boxed treatment and match the proportions of the supplied card screenshot. The prior thin editorial index was therefore replaced with three equal near-square cards at desktop. Each card uses a small gold number, a large serif title, generous upper spacing, and supporting copy in the lower half. Gaps and padding scale responsively; mobile cards release the square ratio and stack vertically.

The semantic tablist behavior and the image-led form beneath the selector remain unchanged. Live browser review at 1280×720 confirmed equal card width and height, consistent gaps, aligned content, and a gold active border without layout shift. Repository-wide ESLint and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Enquiry field box correction

The user explicitly rejected the underline-only form treatment and requested full boxes for every fillable entry. All enquiry inputs and selects now have complete rectangular borders, 58 px control height, visible interior padding, and a quiet white paper fill. Hover strengthens the border, while focus applies a full gold border and one-pixel outer focus ring. No underline-only entry treatment remains.

Live browser review confirmed all six Home enquiry fields render as complete rectangles beside the process image. Repository-wide ESLint, TypeScript through the Next build, static route generation, and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Enquiry compact pill refinement

The user rejected the large sharp-cornered form fields as visually cheap and requested smaller pill-shaped controls. Inputs and selects are now 48 px high with fully rounded ends, 18 px horizontal padding, a light paper fill, and the existing complete-border hover/focus treatment. Field spacing was reduced from 24 px to 18 px.

The same soft-corner language now extends to the three enquiry cards and process image through restrained 20–32 px responsive radii; the approved square card proportions remain unchanged. Live browser review confirmed all six compact pills and the rounded image treatment at desktop scale. Repository-wide ESLint, TypeScript through the Next build, static route generation, and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Enquiry selector compaction

The user reversed the oversized three-card selector after seeing its impact on page density. The square cards were removed and replaced with one compact wrapping row of three 42–44 px pill tabs containing only the enquiry number and title. Supporting copy remains once, beside the active form, instead of being repeated in the selector.

Opening padding, headline scale, header-to-selector spacing, and selector-to-form spacing were all reduced. At the 1280×720 review viewport, the full selector plus the beginning of both image and form are now visible without scrolling. The Home-to-Developer pill switch was re-tested and loads the correct accessible field set. Repository-wide ESLint, TypeScript through the Next build, static route generation, and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Enquiry directional panel slide

The three compact enquiry tabs now exchange the complete right-hand content set as one coordinated panel. Heading, supporting copy, fields, submit action, and routing note move together; later choices enter from the right and earlier choices enter from the left while the process image remains stationary. `AnimatePresence` uses `popLayout` so the outgoing and incoming states exchange without a blank layout pause, and the transition is limited to transform and opacity with a restrained 460 ms ease.

Reduced-motion preference removes the horizontal travel and shortens the exchange to a stationary 120 ms fade. Live browser QA confirmed settled Home and Press content after backward and forward switches, and captured both transitions in flight. Repository-wide ESLint, TypeScript through the Next build, static route generation, and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Enquiry slide correction and counter reduction

The user rejected the first directional transition because its 64 px travel was too subtle and the inherited page-entry `rise` keyframes made each newly mounted field begin a second delayed vertical animation. The complete field-level keyframe and delay system was deleted. Enquiry changes now use only one 780 ms horizontal transform: the incoming deck starts 115 percent beyond the form viewport while the outgoing deck travels 115 percent in the opposite direction. No opacity or child stagger participates, and reduced-motion preference switches the deck without travel.

The three unnumbered selector pills moved from the shared row above both columns into the right form column directly above the fields. The active-form heading, explanatory copy, `01 / 03` counter, and routing note were removed. The process caption keeps only `Land`, `Brief`, and `Proposition` without ordinal numbers.

Visible ordinal counters were also removed from the Bespoke comparison cards, four-stage journey rail, journey media caption, and commission captions. The redundant journey scroll instruction and final `Models / Bespoke / Enquire` breadcrumb were removed while the meaningful stage titles, descriptions, project names, comparison content, and CTA remain. Live browser QA captured the long form deck in flight, confirmed the correct Developer form after settling, and found no `01 / 04`-style counter patterns in the rendered Bespoke page. Repository-wide ESLint, TypeScript through the Next build, static route generation, and the Next.js 16.3.1 production build pass.

## 2026-08-25 — Warm glass material system

The user requested an Apple/macOS-like design language built from pill shapes, frosted glass, premium depth, and no sharp corners. The direction was translated into OKNO's existing warm paper, dark ink, and antique-gold palette rather than copying Apple branding or introducing cold blue glass.

The shared light-site header now uses a stronger 30 px translucent material, saturation, layered ambient shadow, inset highlights, pill navigation states, and a dimensional gold CTA. `/enquiry` adds one frosted form surface, glass selector pills, pill inputs with inset highlights, a glass process-step overlay, and softened 28–42 px process imagery. The existing long horizontal form-deck animation remains unchanged.

`/models/bespoke` now has a floating pill header, pill navigation and enquiry action, a glass scroll cue, independently rounded comparison cards, pill comparison links, a glass journey label, 26–40 px journey-media radii, a compact glass image caption, 28–44 px commission-image radii, and a rounded final handoff with a glass CTA. System UI fonts now support utility text while the existing Georgia serif remains the editorial architectural voice. Backdrop filtering is limited to compact or high-value surfaces; large imagery and editorial sections remain unboxed, and the separate dark Signature product stage is unchanged.

Live browser QA confirmed readable contrast and corner continuity on the frosted enquiry surface, Bespoke hero navigation, comparison card, and journey frame. Repository-wide ESLint, TypeScript through the Next build, static route generation, the Next.js 16.3.1 production build, and whitespace validation pass.
