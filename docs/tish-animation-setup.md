# Tish Signature Animation Setup

Prepared: 2026-08-21
Status: **Deferred until last by user direction. Existing Half 01 and Quarter 02 tests are preserved but do not form an accepted production orbit. Do not continue without a new strategy decision and explicit approval.**

This document is the handoff for producing and integrating the Tish Signature scroll orbit. It records the available source material, the accepted still sequence, the safest deadline-driven video recipe learned from Forza and Kray, and the approval gates that must be cleared before any paid generation.

## 1. Readiness summary

- Original client-render folder: `../TishX_Renders/`
- Original renders: 13 JPEGs covering exterior context, interiors, and an axonometric floor plan
- Approved visual-prototype orbit: eight unique angles plus an exact A360 closure
- 1080p generation inputs: complete
- Website gallery derivatives: complete
- Existing Tish source video: **none found** in the client-render folder
- Generated motion tests: Half 01 A00→A180 and a separate Quarter 02 experiment, both preserved under `public/models/tish/video-tests/`
- Credits spent on the authorized Half 01 test: **36**
- Recommended website poster/default frame: `public/models/tish/orbit-keyframes-moss-jade-1080p/tish-a00.png`

The user judged the nominal Half 01 as visually reading like only a 90-degree movement because of Tish's unusually long massing, then paused the quarter-orbit experiment and deferred Tish. Neither preserved test authorizes Half 02, Quarter 03/04, stitching, or website integration. Tish is still not an architecture-exact 360-degree record.

## 2. Architecture and stage lock

Preserve the same Tish in every frame:

- long, low rectangular pavilion;
- thin dark parapet and planted green flat roof;
- charcoal vertical exterior cladding;
- broad black-framed principal glazing;
- warm timber interior and facade accents;
- the same door, window, deck, roof, and glazing placement;
- no duplicated glazed facade on the rear and no invented openings.

The shared Signature stage remains near-black obsidian with a restrained floor reflection, a visibly separated soft shadow, a clean levitation gap, warm architectural edge lighting, and only a very subtle dark moss-jade background glow. The glow must remain static. Do not add fog, mist, smoke, a luminous ring, a platform, scenery, labels, or UI text to the video.

## 3. Original source audit

| Source | Dimensions | Content | Production use |
|---|---:|---|---|
| `1_Tish.jpg` | 1000×1500 | Primary bathroom view | Packaged as Bathroom gallery view |
| `2_Tish.jpg` | 1000×1500 | Alternate bathroom angle | Reserve identity/detail reference |
| `3_Tish.jpg` | 1128×1400 | Kitchen approach and corridor | Reserve identity/detail reference |
| `4_Tish.jpg` | 1128×1400 | Kitchen/bar and principal glazing | Packaged as Kitchen gallery view |
| `5_Tish.jpg` | 1128×1400 | Living room and forest glazing | Packaged as Living gallery view |
| `6_Tish.jpg` | 1128×1400 | Bedroom front view | Reserve identity/detail reference |
| `7_Tish.jpg` | 1400×1128 | Bedroom with full-height glazing | Packaged as Bedroom gallery view |
| `8_Tish.jpg` | 1400×1128 | Alternate bedroom front view | Reserve identity/detail reference |
| `9_Tish.jpg` | 1612×2000 | Exterior pool/front three-quarter context | Packaged as Pool exterior view |
| `10_Tish.jpg` | 2000×1612 | Principal exterior in forest setting | Packaged as primary exterior view |
| `11_Tish.jpg` | 1612×2000 | Elevated exterior/deck context | Reserve exterior reference |
| `12_Tish.jpg` | 2000×1612 | Rear/service elevation and landscape approach | Packaged as rear exterior view |
| `13_Tish.jpg` | 1400×1128 | Furnished axonometric floor plan | Packaged as Plan gallery view |

The originals use mixed portrait and landscape framing, changing contexts, and non-matching cameras. They are strong identity and editorial references, but they are not consecutive turntable frames.

## 4. Prepared Explore Details assets

The selected originals were converted to stripped sRGB WebP with aspect ratio preserved, no enlargement beyond the source, a maximum dimension of 1800 px, and quality 86.

| Original | Website delivery | Verified dimensions |
|---|---|---:|
| `1_Tish.jpg` | `public/models/tish/gallery/tish-bathroom.webp` | 1000×1500 |
| `4_Tish.jpg` | `public/models/tish/gallery/tish-kitchen.webp` | 1128×1400 |
| `5_Tish.jpg` | `public/models/tish/gallery/tish-living.webp` | 1128×1400 |
| `7_Tish.jpg` | `public/models/tish/gallery/tish-bedroom.webp` | 1400×1128 |
| `9_Tish.jpg` | `public/models/tish/gallery/tish-exterior-pool.webp` | 1451×1800 |
| `10_Tish.jpg` | `public/models/tish/gallery/tish-exterior-front.webp` | 1800×1451 |
| `12_Tish.jpg` | `public/models/tish/gallery/tish-exterior-rear.webp` | 1800×1451 |
| `13_Tish.jpg` | `public/models/tish/gallery/tish-floor-plan.webp` | 1400×1128 |

Recommended five-tab live gallery order:

1. Living — `tish-living.webp` (open this first)
2. Kitchen — `tish-kitchen.webp`
3. Bedroom — `tish-bedroom.webp`
4. Exterior — `tish-exterior-front.webp`
5. Plan — `tish-floor-plan.webp`

Bathroom, Pool, and Rear may be retained for expanded technical/editorial views without crowding the first bento presentation.

## 5. Orbit-frame audit

Full-resolution prototype frames live in:

`public/models/tish/orbit-keyframes-moss-jade/`

Website/video-input frames live in:

`public/models/tish/orbit-keyframes-moss-jade-1080p/`

The source set contains nine 1672×941 PNGs. The delivery set contains nine 1920×1080 PNGs. The labeled review sheet is:

`public/models/tish/orbit-keyframes-moss-jade/tish-orbit-contact-sheet.jpg`

A first A225 attempt turned toward the principal facade too early. It is correctly excluded from production and preserved at:

`public/models/tish/orbit-keyframes-moss-jade/rejected/tish-a225-rejected-front-drift.png`

The production A225 is rear-dominant. A360 is an exact byte-for-byte copy of A00 at both resolutions:

- source A00/A360 SHA-256: `d234783ab70b4d62225bbe7f571754472eda7e1e0da42cf0e261f604634c4323`
- 1080p A00/A360 SHA-256: `0c6ab0a864bd62bbdd96db909365bed1935278d437f03ef8f706348fa694e3b6`

### Recommended eight-angle sequence

| Step | Frame | Role |
|---:|---|---|
| 1 | `tish-a00.png` | Opening hero and poster |
| 2 | `tish-a45.png` | First clockwise intermediate |
| 3 | `tish-a90.png` | First quarter anchor |
| 4 | `tish-a135.png` | Approach to rear midpoint |
| 5 | `tish-a180.png` | Rear midpoint and half-two start |
| 6 | `tish-a225.png` | Corrected rear-half intermediate |
| 7 | `tish-a270.png` | Third-quarter anchor |
| 8 | `tish-a315.png` | Closing intermediate |
| Closure | `tish-a360.png` | Exact A00 duplicate and loop seam |

### Default-frame decision

Use A00, not an original landscape render, as the Signature selector poster and initial video frame. It already matches the shared obsidian stage, shows the planted roof and principal glazing clearly, keeps the whole product visible at the intended scale, and guarantees a byte-identical final loop frame.

## 6. Recommended two-half generation recipe

Do not request a full 360-degree clip in one generation. Use the Kray deadline workflow only as a **visual-prototype** method: approve the first half, then use that accepted Tish half as the temporal reference for the second half.

### Half 01 — A00 to A180

Inputs, in this order:

1. `tish-a00.png` — exact start
2. `tish-a45.png` — early identity/orbit checkpoint
3. `tish-a135.png` — late identity/orbit checkpoint
4. `tish-a180.png` — exact end

Target settings:

- Seedance 2.5 or the currently approved equivalent;
- 1920×1080;
- 4 seconds;
- audio off;
- constant 45 degrees per second;
- no easing, acceleration, deceleration, opening hold, reference-frame pause, or end hold;
- one continuous clockwise direction defined by A00 → A45 → A135 → A180.

Prompt core:

> Generate the first half of one continuous premium architectural product orbit using only the supplied Tish anchors. The exact same completed Tish modular home is one perfectly rigid, stationary object; only the camera rotates horizontally clockwise from A00 to A180. Begin moving on frame one and maintain exactly constant angular velocity for the entire four seconds. Preserve the long low rectangle, planted green roof, thin dark parapet, charcoal vertical cladding, black-framed principal glazing, warm timber details, every opening, the product scale, camera height, 50 mm perspective, levitation gap, separated shadow, restrained reflection, moss-jade glow, lighting, exposure, and centering. Do not reverse, hesitate, ease, accelerate, decelerate, snap to references, morph, mirror, breathe, bend, add or remove openings, change the roof, pulse the glow, move the background, zoom, dolly, tilt, roll, add fog, or introduce any object or text. Land precisely on A180.

### Half 02 — A180 to A360

Generate this only if Half 01 passes visual and cadence review.

Inputs:

1. the accepted Tish Half 01 clip — motion/cadence reference only;
2. `tish-a180.png` — exact start;
3. `tish-a360.png` — exact end.

Do not add A225/A270/A315 to the first retry unless testing proves they do not cause a checkpoint snap. Kray's most continuous second half came from using its accepted first-half motion reference with endpoints only.

Prompt core:

> Continue the same Tish orbit from A180 to A360 in the identical clockwise screen direction, camera radius, height, 50 mm perspective, scale, and constant angular cadence shown by the supplied accepted Tish first-half motion reference. The motion reference controls timing and direction only. Preserve Tish architecture and the two endpoint images; never transfer another model's geometry. Begin moving on frame one with no hold and end exactly on A360 with no slowdown. Keep the home rigid and the stage, moss-jade glow, reflection, shadow, lighting, exposure, and background completely stable. No reversal, easing, speed ramp, snap, pause, morph, roof drift, opening drift, glow movement, zoom, tilt, roll, fog, objects, or text.

## 7. Acceptance gates before stitching

Review each half independently at 0.5-second intervals and inspect the raw frame sequence around its largest frame-difference event.

Required pass conditions:

- camera angle progresses monotonically in one direction;
- no direction reversal or one-frame camera jump;
- no visible reference-frame pause or speed ramp;
- no roof, parapet, glazing, window, door, deck, or cladding mutation;
- no moving or pulsing moss-jade glow;
- no crop, scale change, vertical camera movement, or exposure flicker;
- Half 01 lands close to A180;
- Half 02 begins close to A180 and lands close to byte-identical A360/A00;
- the largest frame-difference event should remain below approximately 3× the clip median and must pass direct visual inspection;
- the A180 join must not exceed normal neighboring orbit motion.

If geometry changes materially, reject the clip rather than hiding it with interpolation. A real 3D model remains the only reliable architecture-exact solution.

## 8. Stitch, web delivery, and integration contract

After both halves are explicitly approved:

1. Keep both paid source clips untouched in `public/models/tish/video-tests/` with their job IDs, inputs, prompt, cost, and verdict recorded.
2. Join Half 01 then Half 02 without changing their direction.
3. Retain a high-quality archive master at `public/models/tish/video/tish-360-scroll-1080p-24fps.mp4`.
4. Produce the browser file at `public/models/tish/video/tish-360-scroll-1080p-24fps-scrub.mp4` as H.264 High, yuv420p, `+faststart`, CRF 16, and fixed three-frame keyframe spacing (`keyint=3:min-keyint=3:scenecut=0`).
5. Verify 1920×1080, approximately eight seconds, no audio, frequent keyframes, first/last continuity, and forward/reverse random seeking.
6. Add Tish to the Signature model record only after the browser media passes.
7. Use A00 as the poster and reduced-motion fallback.
8. Reset shared page scroll and both Motion progress values to zero when Tish is selected, matching the corrected Forza/Kray switch behavior.
9. Open Explore Details on `tish-living.webp`; keep all labels, specs, prices, and buttons as live HTML rather than baking them into the video.
10. Test model switching at scroll 0%, 50%, and 100%; forward/reverse scrubbing; modal opening/closing; gallery tabs; reduced motion; mobile layout; media errors; and production build.

## 9. Known content gaps

- No production 3D model or measured rear/side elevations are available.
- The orbit stills are visual-prototype interpretations, not construction documentation.
- Tish Half 01 has been generated but is not yet user-approved; Half 02 and a full orbit do not exist.
- Exact dimensions, material schedule, inclusions, and technical callouts still require company confirmation.
- `src/data/models.ts` records 2 BHK / 1018 sq ft / ₹50.90 lakh and 3 BHK / 1339 sq ft / ₹66.95 lakh, with both prices marked `needs-company-confirmation`. An older planning note says “from ₹68 lakh.” Do not publish a definitive price until the client resolves this conflict.
- Any further paid generation requires fresh user approval naming the engine, 1080p/4-second settings, references, and quoted credit cost.

## 11. Quarter-orbit experiment paused — 2026-08-21

The user judged Half 01 as visually reading like only a 90-degree movement because of Tish's unusually long rectangular massing and approved a sequential quarter-orbit experiment. A direct Seedance video-extension attempt failed before rendering and charged no credits. An `omni_reference` Quarter 02 job was then generated for 36 credits:

- Job: `303a7102-aed7-4a49-a8be-88b6ba7fb637`
- Preserved output: `public/models/tish/video-tests/seedance-2-5-quarter-orbit/q02/output/tish-quarter-02-1080p-4s.mp4`
- Status: **unreviewed and paused by user**

Do not generate Quarter 03 or Quarter 04, stitch, integrate, or treat Quarter 02 as accepted. The user explicitly deferred Tish after identifying the model as problematic.


## 10. Half 01 generation result — 2026-08-21

The user explicitly authorized the first paid Tish test. Seedance 2.5 preflight returned exactly 36 credits for `omni_reference`, 1080p, four seconds, high bitrate, 16:9, and silent output, matching the approved ceiling. One job was submitted with A00/A45/A135/A180 in the prescribed roles.

- Job: `67fe9aee-96b9-4c72-afb8-0c6690cf8d02`
- Preserved output: `public/models/tish/video-tests/seedance-2-5-four-anchor-half-01/output/tish-seedance25-four-anchor-fixed-speed-half-01-1080p-4s.mp4`
- Generation record: `public/models/tish/video-tests/seedance-2-5-four-anchor-half-01/generation-record.md`
- Review sheets: `public/models/tish/video-tests/seedance-2-5-four-anchor-half-01/review/`
- Verified media: HEVC, 1920×1080, 24 fps, 97 frames, 4.041667 seconds, silent
- Cost: 36 credits; remaining balance: 1708.55 credits

The orbit direction is monotonic and the inspected architecture is coherent. The largest frame-difference event is only 1.666× median and is not a cut. Cadence is not perfectly constant: average frame movement declines from 1.683 in the first second to 1.096 in the fourth second, with periodic larger steps near frames 12, 36, and 60. Treat this as a user-review candidate, not an accepted production half. Half 02 remains blocked on explicit approval.
