# OKNO Signature Models — Image and Orbit Production Playbook

Status: **Core recipe preserved. Forza, Kray, Gaze, Tengo, and Trib are integrated; Octapod Geometry V2 is frame-ready; Krov, X3, and X2 remain frame-only; Tish is deferred. Use `docs/model-status.md` for the current gate before acting.**

This document is the repeatable source of truth for creating the remaining Signature-model stage images and their scroll-controlled orbit media. It exists so the approved Forza result can be repeated without rediscovering prompts or settings.

## Non-negotiable visual system

- The house is the product. It fills roughly 68–72% of the 16:9 frame at the closest angle.
- The complete cabin and its integral deck/steps float as one rigid object.
- A clean 150–250 px visual air gap is visible beneath the product at 1920×1080.
- A soft diffused shadow is separated from the cabin; any floor reflection is restrained and physically plausible.
- The stage is near-black obsidian with only a very faint real tropical/forest silhouette at the far edges.
- The approved Forza treatment uses a subtle diffuse deep-emerald glow behind and above the roof.
- Lighting is a soft overhead key plus a thin antique-gold rim along important roof, timber, and glazing edges.
- No mist, fog, smoke, vapor, gold ring, decorative platform, text, logo, people, vehicles, UI, or technical callouts are baked into the images or video.
- Camera elevation, focal length, horizon, product scale, exposure, lighting, and stage remain fixed across every angle.
- Web text and callouts remain live HTML/CSS overlays.

## Final Forza still-generation prompt

Use the original Forza renders as architecture references and the approved Forza `A00` as the style/composition reference. Replace only the requested azimuth token for each frame.

```text
Use case: product-mockup
Asset type: OKNO Signature Collection scroll-orbit keyframe

Create the exact same OKNO Forza compact modular home shown in the supplied references. Preserve its identity and proportions without redesign: one long rectangular volume; symmetrical pitched gable roof; white standing-seam metal roof and side cladding; two slim exposed timber accent ribs following the front gable; floor-to-ceiling glazed front elevation; one vertical warm-natural-timber facade panel in the glazed gable composition; slim white structural mullions; compact white raised plinth; narrow integral timber deck; small white steps; and the same side-window count, placement, door position, roof pitch, eaves, glazing divisions, materials, and colors in every frame.

Present the cabin as a luxury architectural product on a seamless near-black obsidian stage. The cabin, plinth, integral timber deck, and steps form one rigid floating object. Raise it visibly above the apparent ground plane with a clean 150–250 px air gap at 1920×1080 scale. Place a very soft diffused shadow clearly separated beneath it and a restrained physically plausible reflection on a dark mineral floor.

Keep an extremely faint real tropical-forest silhouette only at the far edges. Add an extremely subtle diffuse deep-emerald glow centered behind and above the roof, fading smoothly into black. Use a soft overhead studio key and thin restrained antique-gold rim light tracing the roofline, timber ribs, and glazing. Refined, quiet, premium architectural product photography.

Camera: 16:9 landscape; human-eye height near 1.6 m; fixed natural 50 mm full-frame perspective; zero tilt; straight verticals; fixed exposure and white balance. Center the house at the exact same scale, approximately 68–72% of frame width. Render only [AZIMUTH]; every other parameter remains identical to the approved A00.

No architecture redesign, morphing, footprint change, roof-pitch change, extra floor, dormer, balcony, chimney, solar panel, extra or missing door, extra or missing window, moving window, changing glazing grid, material change, furniture change, person, vehicle, sign, text, logo, gold ring, external pedestal, mist, fog, smoke, vapor, cloudy air gap, dust, construction motion, weather change, time-of-day change, flicker, camera shake, zoom, dolly, crane, lens change, perspective jump, warped straight line, fisheye, shallow-focus blur, heavy motion blur, or foliage crossing the house.
```

## Frame schedule for every model

Create eight generated viewpoints and one exact duplicate closing frame:

| ID | View | Rule |
|---|---|---|
| A00 | front-right three-quarter start | approved style/geometry master |
| A45 | front-biased side | rotate azimuth only |
| A90 | side | rotate azimuth only |
| A135 | rear three-quarter | rotate azimuth only |
| A180 | rear | midpoint and second-half start |
| A225 | opposite rear three-quarter | rotate azimuth only |
| A270 | opposite side | rotate azimuth only |
| A315 | opposite front three-quarter | rotate azimuth only |
| A360 | closing hero | byte-for-byte copy of A00; never regenerate |

Every frame must be reviewed for roof outline, wall length, door/window count and placement, glazing grid, deck/step geometry, materials, camera height, product center, scale, horizon, glow, shadow, and exposure.

## Final Forza two-half video prompt

The reliable production direction is two short controlled halves, followed by local stitching. Do not ask a video model to invent a full 360-degree orbit from one still.

### Half 01 — A00 to A180

```text
Create one precise luxury architectural turntable shot using the supplied approved start and end frames. The exact same completed OKNO modular home remains a perfectly rigid, motionless object at the center while the camera performs one smooth clockwise horizontal orbit from the front-right three-quarter start to the exact rear midpoint. Constant angular velocity, fixed orbit radius, fixed camera height, fixed 50 mm lens, fixed horizon, fixed focus, zero zoom, zero dolly, zero roll, and zero vertical movement. Maintain identical building proportions, roof geometry, facade openings, deck and steps, materials, interior visibility, lighting, shadow, reflection, background glow, product scale, and centering for the entire shot. Land precisely on the supplied end frame.

No morphing, no geometry invention, no roof deformation, no window or door movement, no material drift, no added structure, no disappearing detail, no pulsing reflection, no moving foliage, no mist, no flicker, no exposure shift, no camera shake, no speed ramp, no easing at the endpoints, no text, no logo, no audio.
```

### Half 02 — A180 to A360

```text
Continue the exact same clockwise luxury architectural turntable shot from the supplied rear midpoint to the supplied front-right three-quarter closing frame. Treat the house as a locked rigid product, not a generative redesign. Use constant angular velocity and the identical orbit radius, camera height, 50 mm lens, horizon, focus, exposure, lighting, shadow, reflection, background, product scale, and center position used in the first half. Preserve every roof edge, facade opening, glazing division, deck edge, step, material, and proportion. Land precisely on the supplied closing frame, which is identical to the original A00.

Do not reverse direction. No morphing, geometry invention, roof deformation, window or door movement, facade swapping, material drift, added or disappearing objects, moving water pattern, pulsing shadow, foliage movement, mist, flicker, exposure shift, zoom, dolly, crane, vertical camera travel, camera shake, speed ramp, endpoint easing, text, logo, or audio.
```

Working target for each half: 4 seconds, 1920×1080, highest stable quality, audio off. Stitch only after both halves pass the continuity review. The currently accepted Forza web scrub delivery is:

`public/models/forza/video/forza-360-scroll-1080p-48fps.mp4`

## Seedance transfer experiment — completed test

Goal: determine whether Seedance can use the accepted Forza motion clip as a motion reference and a new model's approved stills as identity/architecture references.

This test was explicitly approved at 1080p, four seconds, and 36 credits. It used Kray A00 as the start frame, A90 as an identity checkpoint, A180 as the end frame, and the first four seconds of the accepted Forza orbit as a motion reference only.

Test record:

1. Seedance 2.0 rejected the submission before generation with `not_enough_boost_credits`; no credits were deducted for that attempt. Support request ID: `d0d7758b-ed15-4329-be78-b98acae44cc3`.
2. Seedance 2.5 omni-reference accepted the identical references and settings for the identical 36-credit cost.
3. Completed job: `4cbda2ae-12fd-4f6e-9ad4-244f867ef9ee`.
4. Local master: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-motion-transfer-1080p-4s.mp4`.
5. Review sheet: `public/models/kray/video-tests/seedance-motion-transfer/review/kray-seedance25-checkpoints.jpg`.
6. Delivered media: HEVC, 1920×1080, 24 fps, 4.0417 seconds, silent, approximately 9.06 Mbps.
7. Account balance moved from 1924.55 to 1888.55 credits: exactly 36 credits spent.

Verdict: the method proves that the references can drive a coherent half-orbit, but it is **not acceptable for production scroll scrubbing**. The black center cladding and window/opening layout drift around the midpoint instead of remaining rigid. Frame-difference analysis also found a repeating high-difference event every fourth frame through the central motion, producing a cadence/hitch risk at 24 fps. Do not batch this workflow across the catalogue. Keep the two-half start/end method as the next generative comparison, or use real 3D for architecture-exact rotation.

### Four-image fixed-speed follow-up

A second explicitly approved 36-credit test removed the Forza motion reference and used four total anchors: A00, A45, A135, and A180. Its prompt required exactly 45 degrees per second with no easing, acceleration, deceleration, or reference-frame pause.

- Job: `4d0d670a-6c04-4055-a237-b7e21eb1b7c5`
- Output: `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-four-anchor-fixed-speed-1080p-4s.mp4`
- Review: `public/models/kray/video-tests/seedance-motion-transfer/review/kray-seedance25-four-anchor-fixed-speed-checkpoints.jpg`
- Balance after generation: 1852.55 credits

The image-only version improved timing uniformity and kept the glow more stable, but it failed more severely around A90: roof planes separated/changed and façade/deck details mutated. Therefore adding intermediate still references does not make Seedance a reliable substitute for a rigid architectural model. Do not spend further credits batch-generating the catalogue with either tested recipe.

The explicitly approved matching A180→A360 half used A180/A225/A315/A360 and cost another 36 credits. Job `5a2d35ea-88c1-45c1-b78a-eb81dc2efdc0` produced smoother cadence and a stable closing glow, but roof/glazing/opening geometry still drifted around A270. The file is preserved at `public/models/kray/video-tests/seedance-motion-transfer/output/kray-seedance25-four-anchor-fixed-speed-half-02-1080p-4s.mp4`. Do not stitch it into a production master without explicit user direction; both halves remain rejected architecture prototypes.

## Remaining catalogue and asset readiness

| Model | Confirmed local source folder | Current readiness |
|---|---|---|
| Kray | `../Kray_renders/` | Ready; three exterior references and one interior |
| Tish | `../TishX_Renders/` | Ready; exterior, interior, and plan references |
| Trib | `../Trib_Renders/` | Ready; multiple exterior, interior, and plan references |
| Tengo | `../Tengo_Renders/` | Ready; multiple exterior, interior, and plan references |
| Octapod | `../OCTAPOD/` | Ready; multiple exterior and plan references |
| Gaze | `../GAZE/` | Complete visual-prototype orbit set |
| Krov | `../KROV/` | Complete visual-prototype orbit set |
| X3 | `../X3/` | Complete visual-prototype orbit set |
| X2 | `../X2 2 BHK/` | Complete visual-prototype orbit set |
| Kioo | not confirmed | Blocked pending source assets/folder mapping |
| Orgo | not confirmed | Blocked pending source assets/folder mapping |
| Caddy | not confirmed | Blocked pending source assets/folder mapping |
| Kasten | not confirmed | Blocked pending source assets/folder mapping |
| Bosca | not confirmed | Blocked pending source assets/folder mapping |

The user explicitly requested production under the working names Gaze, Krov, X3, and X2 on 2026-08-20, so those folder-to-working-name mappings are now confirmed for prototype asset organization. They are not asserted to be final public-catalogue names without client confirmation.

## Collection glow identities

Every model shares the same near-black obsidian studio, restrained floor reflection, separated soft shadow, levitation gap, camera scale, and warm architectural edge lighting. Only the extremely subtle low-saturation background glow changes:

- Forza — deep emerald
- Kray — midnight petrol teal
- Tish — dark moss jade
- Trib — smoked amber/copper
- Tengo — indigo slate
- Octapod — muted aubergine/violet-grey
- Gaze — moonlit cyan
- Krov — cedar umber
- X3 — muted wine/oxblood
- X2 — graphite cobalt

The glow is atmospheric identification only. It must never become neon, a visible halo, a ring, mist, fog, or a substitute for the black background.

## Completed 2026-08-20 orbit production

The following models now have A00, A45, A90, A135, A180, A225, A270, A315, and an exact A360 copy of A00 in both generated-source resolution and 1920×1080 delivery resolution:

- Tish
- Trib
- Tengo
- Octapod
- Gaze
- Krov
- X3
- X2

Each full-resolution folder contains a labeled nine-frame contact sheet. The collection overview is `public/models/signature-orbit-overview.jpg`. These are art-direction assets inferred from available renders; unseen elevations remain visual-prototype interpretations rather than construction documentation.

During review, Tish A225, Gaze A225, and Krov A225 were regenerated because their first versions rotated toward the principal facade too early. Rejected originals are kept inside the relevant `rejected/` subfolder. Production A225 files remain on the rear half of the orbit.

## Current Kray approval samples

The Kray stage comparison is stored in:

`public/models/kray/stage-samples/`

- `kray-glow-a-emerald.png` — approved Forza collection continuity.
- `kray-glow-b-midnight-teal-controlled.png` — cooler petrol-teal differentiation, derived from the locked emerald composition.
- `kray-glow-c-bronze-olive-controlled.png` — warmer bronze/olive treatment, derived from the locked emerald composition.
- `kray-glow-comparison-controlled.jpg` — final geometry-controlled three-up review sheet.

The earlier independently generated B/C experiments remain in the folder as rejected exploration because they changed deck geometry. Do not use them as orbit masters.

### Approved Kray stage

The user approved the original midnight-teal sample for its size, complete product coverage, lighting, float gap, and framing:

`public/models/kray/orbit-keyframes-midnight-teal/kray-a00.png`

This exact image is the locked A00 master. All Kray angles must preserve its product scale, camera elevation, floor horizon, air gap, reflection, antique-gold rim light, and desaturated petrol-teal glow. The Seedance experiment remains a separate approval gate after the still set is reviewed.
