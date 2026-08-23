# OKNO Signature Orbit — Asset Manifest

Generated and verified: 2026-08-20
Current-state note: this manifest describes the original eight-model frame pass. Several models were subsequently repaired, generated, stitched, or integrated. Use `docs/model-status.md` for authoritative current status and `docs/project-log.md` for provenance.

## Delivery summary

- Models completed in this production pass: 8
- Full-resolution PNG frames per model: 9
- 1920×1080 PNG frames per model: 9
- Total production PNGs in this pass: 144
- Labeled full-resolution contact sheets: 8
- Collection overview: `public/models/signature-orbit-overview.jpg`
- A360 policy: exact copy of A00 in both resolutions
- Video-generation credits spent in this pass: 0

## Folder manifest

| Model | Generated source frames | 1080p delivery frames | Review sheet |
|---|---|---|---|
| Tish | `public/models/tish/orbit-keyframes-moss-jade/` | `public/models/tish/orbit-keyframes-moss-jade-1080p/` | `tish-orbit-contact-sheet.jpg` |
| Trib | `public/models/trib/orbit-keyframes-smoked-amber/` | `public/models/trib/orbit-keyframes-smoked-amber-1080p/` | `trib-orbit-contact-sheet.jpg` |
| Tengo | `public/models/tengo/orbit-keyframes-indigo-slate/` | `public/models/tengo/orbit-keyframes-indigo-slate-1080p/` | `tengo-orbit-contact-sheet.jpg` |
| Octapod | `public/models/octapod/orbit-keyframes-muted-aubergine/` | `public/models/octapod/orbit-keyframes-muted-aubergine-1080p/` | `octapod-orbit-contact-sheet.jpg` |
| Gaze | `public/models/gaze/orbit-keyframes-moonlit-cyan/` | `public/models/gaze/orbit-keyframes-moonlit-cyan-1080p/` | `gaze-orbit-contact-sheet.jpg` |
| Krov | `public/models/krov/orbit-keyframes-cedar-umber/` | `public/models/krov/orbit-keyframes-cedar-umber-1080p/` | `krov-orbit-contact-sheet.jpg` |
| X3 | `public/models/x3/orbit-keyframes-muted-wine/` | `public/models/x3/orbit-keyframes-muted-wine-1080p/` | `x3-orbit-contact-sheet.jpg` |
| X2 | `public/models/x2/orbit-keyframes-graphite-cobalt/` | `public/models/x2/orbit-keyframes-graphite-cobalt-1080p/` | `x2-orbit-contact-sheet.jpg` |

Each source folder contains A00, A45, A90, A135, A180, A225, A270, A315, A360, and its contact sheet. Tish, Gaze, and Krov also contain a `rejected/` folder with the superseded A225 front-drift frame.

## QA results

All eight source sets contain nine 1672×941 PNG frames. All eight delivery sets contain nine 1920×1080 PNG frames. SHA checks confirm A00 and A360 resolve to one unique hash in every source and delivery set.

Visual review was performed from the labeled contact sheets. Three rear-half midpoint frames were corrected before finalization:

- Tish A225
- Gaze A225
- Krov A225

## Usage

- Use `-1080p` folders for image-to-video inputs and website prototypes.
- Use source folders for future regeneration, print review, or higher-resolution processing.
- Keep all website callouts, specifications, pricing, buttons, and model names as live UI. Do not bake them into orbit media.
- Do not claim that generated rear/side details are construction-accurate.

## Pending approval gate

No Seedance transfer test was run. Before spending credits, confirm the engine, references, duration, resolution, cost, and whether the first test should use motion transfer from the accepted Forza clip or a controlled A00→A180 start/end pair.
