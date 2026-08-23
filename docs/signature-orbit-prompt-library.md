# OKNO Signature Orbit — Prompt Library
Date locked: 2026-08-20

This file records the reusable prompting method used to create the current Signature-model orbit frames. The exact generated PNGs remain the visual source of truth; this library exists for repair frames, future models, and controlled regeneration.

## Stage contract

- 16:9 photorealistic architectural product render.
- Natural 50 mm full-frame perspective at approximately 1.6 m eye height; straight verticals and no camera tilt.
- Product fills approximately 68–72% of the frame and remains fully visible.
- Complete cabin floats as one rigid object 150–250 px above a nearly black satin ground plane.
- Soft diffused shadow is visibly separated from the product; floor reflection is quiet and restrained.
- Background is deep obsidian with only a broad, low-saturation model-specific glow and almost-imperceptible foliage at the extreme edges.
- Warm-neutral key light and restrained warm rim light reveal roof, timber, glazing, and cladding edges.
- No mist, fog, smoke, vapor, halo, ring, pedestal, terrain, people, cars, props, text, logo, annotations, crop, fisheye, or dramatic depth of field.

## Model identity locks

| Model | Source folder | Architecture lock | Glow identity | Production directory |
|---|---|---|---|---|
| Tish | `../TishX_Renders/` | Long low rectangle, planted flat roof, thin dark parapet, charcoal vertical cladding, broad black-framed living glazing, warm timber accents | dark moss jade | `public/models/tish/orbit-keyframes-moss-jade/` |
| Trib | `../Trib_Renders/` | Compact A-frame, very steep dark roof/cladding planes, triangular front glazing, warm timber interior, small deck and steps | smoked amber/copper | `public/models/trib/orbit-keyframes-smoked-amber/` |
| Tengo | `../Tengo_Renders/` | Long shallow-gable rectangle, pale shell wrapping roof/sides, recessed timber front gable, dark side cladding | indigo slate | `public/models/tengo/orbit-keyframes-indigo-slate/` |
| Octapod | `../OCTAPOD/` | Eight straight facets, low flat roof and dark fascia, alternating timber and full-height glazing, octagonal plinth | muted aubergine/violet-grey | `public/models/octapod/orbit-keyframes-muted-aubergine/` |
| Gaze | `../GAZE/` | Compact narrow gable cabin, timber sides, dark standing-seam roof, front-only full-height glazed gable | moonlit cyan | `public/models/gaze/orbit-keyframes-moonlit-cyan/` |
| Krov | `../KROV/` | Broad low rectangle, shallow symmetrical gable, pale weathered shell, broad dark-framed front opening, simple deck | cedar umber | `public/models/krov/orbit-keyframes-cedar-umber/` |
| X3 | `../X3/` | Elongated monolithic rectangle, nearly flat/slightly mono-pitched thin roof, pale concrete/plaster panels, sparse picture window | muted wine/oxblood | `public/models/x3/orbit-keyframes-muted-wine/` |
| X2 | `../X2 2 BHK/` | Long single-storey pavilion, thin low-slope roof and broad eaves, pale jointed shell, principal glass corner, solid bedroom/service elevations | graphite cobalt | `public/models/x2/orbit-keyframes-graphite-cobalt/` |

## A00 master template

Use an approved collection master only as the first reference for stage, scale, camera, float, shadow, reflection, and lighting. Use the remaining references exclusively for the new model's architecture.

```text
Create the locked A00 hero keyframe for the OKNO [MODEL] modular home for a later 360-degree orbit sequence. Use the first reference ONLY for the premium obsidian studio, product scale, 50 mm eye-level camera, framing, levitation gap, separated soft shadow, restrained reflection, and lighting quality. The remaining references exclusively define [MODEL] architecture.

Preserve precisely: [ARCHITECTURE LOCK]. Do not borrow architecture from the stage reference.

Render a front-right three-quarter view, 16:9, fully visible at 68–72% frame width. Float the complete cabin 150–250 px above a near-black satin ground plane. Add a soft shadow separated below and only a restrained reflection. Use a deep obsidian background with an extremely subtle broad low-saturation [GLOW] glow and almost invisible foliage silhouettes at the extreme edges.

No mist, fog, smoke, ring, halo, pedestal, terrain, people, cars, props, text, logo, annotations, extra wings, invented openings, geometry changes, crop, or exaggerated perspective. This is the immutable architecture and composition anchor.
```

## Cardinal-anchor template

Generate A90, A180, and A270 from A00 plus the strongest available original exterior references.

```text
Create [ANGLE] as the next clockwise orbit anchor of the exact stationary OKNO [MODEL] home. Camera position: [RIGHT SIDE / OPPOSITE REAR / LEFT SIDE]. Change camera azimuth only.

Keep immutable: [ARCHITECTURE LOCK], scale, 50 mm focal length, camera elevation, verticals, levitation height, air gap, separated shadow, restrained reflection, lighting direction, [GLOW] near-black glow, horizon, exposure, and obsidian stage. Keep the complete product fully visible.

Do not morph or mirror architecture, duplicate the principal facade on the rear, invent windows or doors, alter the roof, change scale/exposure, add atmosphere or objects, crop, or zoom.
```

For A180, explicitly state that the real rear must be shown and the principal glazed facade must not be duplicated.

## Intermediate-angle template

Generate A45, A135, A225, and A315 from their two neighboring approved anchors only.

```text
Generate [ANGLE] as the exact camera-azimuth midpoint between the two supplied adjacent OKNO [MODEL] orbit anchors. Treat both supplied frames as immutable anchors in one clockwise camera orbit around a stationary building. Interpolate camera azimuth only.

Preserve exactly: [ARCHITECTURE LOCK], product size, camera, elevation, levitation gap, separated shadow, restrained reflection, lighting, [GLOW] glow, horizon, exposure, foliage silhouettes, and obsidian stage. Keep the complete product fully visible.

Do not morph/mirror architecture, duplicate glazing, invent openings, alter the roof, add mist/fog/ring/platform/terrain/people/text, crop, zoom, or shift exposure.
```

## Rear-half correction rule

If A225 reveals the principal front facade too early, reject it and regenerate from A180 and A270 with this addition:

```text
The camera must remain on the rear half of the orbit. The real rear and opposite side dominate. The principal full glazed/front facade must NOT be visible yet. No front drift.
```

This correction was required for Tish, Gaze, and Krov. Rejected frames are archived within each full-resolution folder under `rejected/`.

## Seam and export rules

- Never generate A360. Copy A00 byte-for-byte.
- Source frame names: `[model]-a00.png` through `[model]-a360.png`.
- 1080p copies use the same filenames inside the sibling `-1080p` directory.
- Convert with high-quality Lanczos resize, center crop/extent to exactly 1920×1080, then copy the converted A00 over A360 to retain an exact delivery seam.
- Validate source and 1080p A00/A360 pairs with SHA-256.
- Build a labeled 3×3 contact sheet in angle order before accepting the set.

## Scope limitation

These frames are visual-prototype art-direction assets inferred from the available render set. They are not measured drawings or construction evidence. A production 3D source model is still required for architecturally exact unseen elevations and perfectly rigid temporal rotation.
