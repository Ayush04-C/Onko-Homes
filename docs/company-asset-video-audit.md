# Company Asset Audit for Models Video Production

Date: 2026-08-21
Audited source: `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/`

This was a read-only audit of the company asset folder. No source asset was moved, renamed, converted, or deleted.

## Executive conclusion

The folder can materially improve both visual fidelity and consistency, but it cannot by itself fix scroll-scrub stutter.

- **Best deterministic 360 sources:** the Tish, Tengo, and Kray GLB files. They can be rendered from a fixed camera, lighting rig, pivot, and angular speed, avoiding AI geometry drift.
- **Best immediate test:** Tish. Its GLB is only 1.65 MiB and has modest geometry, so it is suitable for an offline 360 render and is the only current model that is plausibly light enough for a direct Three.js prototype without major optimization.
- **Good offline-render sources after cleanup:** Tengo and Kray. Their raw GLBs are too large for production web delivery, but are usable as deterministic render sources.
- **Bespoke source:** the Suite GLB/SKP/DWG set can produce a deterministic orbit, but requires the most cleanup and is not a direct web asset.
- **Still-render-only models:** Forza, Gaze, Trib, Krov, Octapod, X2, and X3 have useful high-resolution reference and gallery images, but no source 3D model in this folder. Their images do not cover a controlled, complete 360 orbit.
- **Runtime smoothness:** fixing playback scheduling, frame seeking, encoding cadence, and preload is separate from asset quality. Replacing an image or GLB will not fix the previously observed 24 fps scroll-scrub scheduler behavior.

## Inventory summary

| Category | Count | Size / notes |
|---|---:|---|
| Total folder | 256 filesystem files | 1.8 GiB |
| Usable non-junk files | 180 | 173 images + 7 3D/CAD files |
| Images | 173 | 91 JPG, 2 JPEG, 80 PNG |
| GLB models | 4 | Three signature/unit models + one Suite model |
| SketchUp models | 2 | Suite only |
| DWG drawings | 1 | Suite only; AutoCAD 2018/2019/2020 format |
| Videos | 0 | No MP4, WebM, MOV, or MKV source video |
| Junk/metadata files | 76 | 70 AppleDouble `._*`, 5 `.DS_Store`, 1 `Thumbs.db`; never publish these |

Top-level storage:

| Folder | Size | Useful files |
|---|---:|---:|
| `Assests/3D Models` | 324 MiB | 3 GLB |
| `Assests/Unit Renders` | 673 MiB | 136 images |
| `Assests/Bespoke Collection` | 250 MiB | 37 images |
| `Assests/Okno_Suite room` | 563 MiB | 1 GLB, 2 SKP, 1 DWG |

## 3D model assessment

Geometry was safely probed with Assimp. None of the GLBs contains animation, cameras, or a production lighting rig, so a fixed turntable scene must be authored around each model.

### Tish — strongest immediate option

Path: `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/3D Models/TISH 2BHK_26-08-21.glb`

| Property | Value |
|---|---:|
| File size | 1,727,596 bytes / 1.65 MiB |
| Generator | THREE.GLTFExporter r184 |
| Nodes / meshes | 58 / 57 |
| Vertices / faces | 32,461 / 17,391 |
| Embedded textures / materials | 3 / 12 |
| Bounds | about 12.05 × 4.85 × 9.30 model units |

Verdict: **Yes, suitable for deterministic 360 rendering immediately.** This is also the only GLB that is close to direct-web size. It still needs a center/pivot check, material validation, shadow plane, consistent studio lighting, and a quick browser GPU test. The low file size may mean simpler materials than the marketing renders, so match the final look in the render/composite rather than assuming the raw GLB is presentation-ready.

### Tengo — excellent offline render source; texture-heavy for web

Path: `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/3D Models/TENGO 26-08-21.glb`

| Property | Value |
|---|---:|
| File size | 198,023,516 bytes / 188.85 MiB |
| Generator | THREE.GLTFExporter r184 |
| Nodes / meshes | 323 / 330 |
| Vertices / faces | 635,451 / 267,737 |
| Embedded textures / materials | 27 / 55 |
| Primitive types | lines + triangles |
| Bounds | about 16.35 × 4.57 × 12.23 model units |

Verdict: **Yes, strong source for a fixed 360 video.** Geometry is manageable for offline rendering; the 189 MiB payload indicates large embedded textures and/or inefficient packing. Before direct web use, remove line/helper geometry, discard hidden/interior/environment objects not visible in the exterior orbit, merge static meshes by material, resize textures to 1K/2K, convert them to KTX2/Basis, and apply Meshopt or Draco. Target under 10–20 MiB for a web GLB; for video production, keep the high-quality master offline.

### Kray — deterministic, but requires geometry cleanup

Path: `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/3D Models/Kray qn.glb`

| Property | Value |
|---|---:|
| File size | 139,659,452 bytes / 133.19 MiB |
| Generator | THREE.GLTFExporter r184 |
| Nodes / meshes | 1,843 / 1,841 |
| Vertices / faces | 2,294,108 / 1,470,656 |
| Embedded textures / materials | 12 / 40 |
| Bounds | about 29.22 × 5.48 × 24.80 model units |

Verdict: **Yes for offline deterministic rendering, no for direct web delivery in its current state.** The 1.47 million faces and 1,841 meshes create excessive draw calls and memory pressure. Center the cabin, remove surrounding site geometry and invisible interiors where the exterior-only camera does not need them, join meshes by material, decimate secondary geometry, and create a render master. A production web derivative should target roughly 100–300k triangles, fewer than 100 draw calls where practical, and compressed 1K/2K textures.

### Suite — usable bespoke source, highest cleanup cost

Paths:

- `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/Okno_Suite room/Exterior 01_26-07-17.glb`
- `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/Okno_Suite room/exterior 01.skp`
- `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/Okno_Suite room/SUITE-EXTERIOR.skp`
- `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/Okno_Suite room/SUITEROOM_ALPHACODE.dwg`

| Property | GLB value |
|---|---:|
| File size | 248,165,136 bytes / 236.67 MiB |
| Generator | SimLab GLTF |
| Nodes / meshes | 16,581 / 562 |
| Vertices / faces | 1,391,627 / 1,113,158 |
| Embedded textures / materials | 109 / 153 |
| Bounds | about 63,751 × 60,300 × 51,772 model units |

Verdict: **Yes for a deterministic bespoke video after substantial scene cleanup.** The huge coordinates, 16.5k nodes, 109 embedded textures, Enscape light/object names, and older `KHR_materials_pbrSpecularGlossiness` workflow make this unsuitable for direct web delivery. Normalize units and origin, isolate the exterior building, remove Enscape helpers/lights, convert materials to metallic-roughness PBR, deduplicate materials/textures, and create a clean render scene. The two SKP files (about 256 MiB and 66.5 MiB) and DWG (about 3.6 MiB) are valuable source backups if the GLB materials or geometry are incomplete.

## Render-image assessment by model

These are strong references and detail-gallery assets, but they are not a controlled turntable sequence. Camera height, lens, environment, lighting, object placement, and sometimes the number of cabins change between images.

| Model/folder | Images | Resolution profile | Useful for | 360 verdict |
|---|---:|---|---|---|
| `Unit Renders/Forza_Renders` | 13 | 1800–2500 px JPEG | 5 exterior views, 2 axonometric plans, interior/detail cards | No complete rear/side orbit; reference/gallery only |
| `Unit Renders/Kray_renders` | 5 | 2800×2100 PNG/JPEG | 3 exterior hero views, 2 interiors; material/lighting reference for GLB | Use Kray GLB, not these images, for rotation |
| `Unit Renders/Tengo_Renders` | 16 | roughly 1900–2500 px JPEG | 8 exterior views, 2 axonometric plans, 6 interiors; GLB look matching | Use Tengo GLB for rotation |
| `Unit Renders/TishX_Renders` | 13 | 1000–2000 px JPEG | 4 exterior views, 1 axonometric plan, 8 interiors; GLB look matching | Use Tish GLB for rotation |
| `Unit Renders/Trib_Renders` | 18 | mostly 1000×1500 JPEG | 10 exterior views, 1 axonometric, 7 interiors; good AI/style reference | No source geometry; cannot guarantee faithful 360 |
| `Unit Renders/GAZE` | 30 | 27 at 3000², 3 at 1920×1080 | 20 exterior, 9 interior, 1 bird view; strong detail/gallery set | Many scenes show multiple cabins; not an isolated orbit |
| `Unit Renders/OCTAPOD` | 21 | 1024×768 through 4K | Extensive exterior, aerial, isolated and interior references | Better reference coverage than most, but not a consistent orbit |
| `Unit Renders/KROV` | 6 | 1080² PNG | 3 exterior + 3 interior social/detail images | Too few angles and low relative resolution for 360 |
| `Unit Renders/X2 2 BHK` | 7 | 2500² PNG | 5 exterior, 1 bird view, 1 interior | No controlled rear orbit |
| `Unit Renders/X3` | 7 | 3000² PNG | 2 exterior + 5 interior/detail images | No controlled orbit |

Bespoke image sets:

| Folder | Images | Resolution profile | Use |
|---|---:|---|---|
| `Bespoke Collection/Project K` | 8 | 2000² to 4K PNG | Bespoke editorial/gallery imagery |
| `Bespoke Collection/Project N` | 18 | 1536×1024 JPEG and 1920×1080/2800×2000 PNG | Bespoke case-study sequence |
| `Bespoke Collection/Suite Luma` | 11 | 2800×2000 and 4K PNG | High-quality bespoke hero/detail imagery |

## Recommended production pipeline

### For Tish, Tengo, and Kray

1. Keep the company GLB as an untouched master outside `public/`.
2. Import into Blender or an equivalent DCC/render tool. Blender was not installed or visible in the current shell during this audit, so a renderer must be installed/configured before automated batch rendering.
3. Isolate the exterior cabin and the minimal deck/platform that belongs to the architecture. Remove the environment and non-visible detail where possible.
4. Normalize scale, put the pivot at the cabin center, and lock one camera radius, camera height, focal length, horizon, background, lighting rig, shadow gap, and exposure.
5. Render a deterministic 360-degree sequence at constant angular velocity. For an 8-second 48 fps master, render 384 unique frames; for half-clips, use 192 frames per 180 degrees with identical camera and scene state at the seam.
6. Render to a lossless PNG/EXR sequence first, then encode the website derivative. This preserves the option to correct a seam without regenerating the complete orbit.
7. Produce a scroll-scrub MP4 at 1920×1080, 48 fps, H.264 High Profile, `yuv420p`, `faststart`, and fixed cadence. Use short, regular GOPs (for example, a keyframe every 6–12 frames) and disable scene-cut keyframes so browser seeks are predictable.
8. Keep text, dimensions, callouts, and buttons in HTML/CSS above the video. Do not bake UI into the video.

### For models without a GLB

Use the existing renders as geometry/material references and gallery assets, but do not treat them as a true 360 sequence. Forza, Gaze, Trib, Krov, Octapod, X2, and X3 need one of:

1. a company export of the source SketchUp/Revit/Enscape model;
2. a properly reconstructed 3D model; or
3. a controlled AI keyframe workflow with explicit acknowledgment that hidden/rear geometry may drift.

The cheapest reliable request to the company is a GLB/FBX/OBJ export with embedded textures, exterior geometry, and one documented scale. Marketing stills alone cannot reveal unseen rear geometry.

## Web-delivery recommendations for existing stills

Do not publish the 12–31 MiB source PNGs directly. Preserve masters in `Assests/` and create derived web copies elsewhere:

- hero images: 1600 and 2400 px AVIF/WebP variants;
- detail cards: 800 and 1200 px AVIF/WebP variants;
- strip metadata from published derivatives;
- use responsive `srcset`/Next Image;
- keep original PNG only where alpha or lossless line work is necessary;
- do not copy AppleDouble, `.DS_Store`, or `Thumbs.db` files into `public/`.

## What will and will not fix the current website stutter

### Source-quality improvements

- GLB-based rendering eliminates AI geometry, lighting, scale, and orbit drift.
- Fixed 48 fps output gives more discrete frames to map to scroll than a 24 fps clip.
- Short regular GOPs reduce decode distance during random seeking.
- Consistent scene/camera state removes visible seams between 180-degree halves.

### Runtime scroll-scrub improvements

- The website must request the latest target frame on each animation frame and coalesce seeks while the media element is already seeking.
- It should avoid an independent 24 fps timer/seek throttle that effectively updates only about 20 times per second on a 60 Hz display.
- All models need the same spring/progress mapping, preload behavior, model-switch reset, and video-ready handling.
- A native 24 fps file can look smooth during ordinary playback yet still stutter when its `currentTime` is driven by an under-sampled scroll scheduler.

Therefore, the assets improve correctness and presentation, while the code-level seek-scheduling correction is what should make Kray and Gaze feel as responsive as Forza once browser-tested.

## Rights and provenance notes

- No README, license, copyright, or usage-rights document was found in `Assests/`.
- Kray, Tengo, and Tish GLBs identify `THREE.GLTFExporter r184` as their generator.
- The Suite GLB identifies `SimLab GLTF`, contains Enscape-related node/light names, and uses the older specular-glossiness material extension.
- The Suite SketchUp data contains embedded metadata from third-party photographic/stock assets. That does not prove infringement, but it means raw models and embedded textures should not be redistributed publicly until the company confirms ownership or usage rights.
- Render filenames and Enscape metadata establish likely production provenance, not legal permission. Treat company approval as required before public release.

## Priority order

1. **Tish:** render a deterministic 48 fps turntable first; fastest proof of the new pipeline.
2. **Tengo:** optimize textures and render from GLB; strongest next candidate.
3. **Kray:** render offline after geometry/site cleanup; do not ship raw GLB.
4. **Suite:** reserve for bespoke flow after origin/material cleanup.
5. **Remaining models:** use renders for gallery/reference and request source 3D exports before promising a faithful 360.
