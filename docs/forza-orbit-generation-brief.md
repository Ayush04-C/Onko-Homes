# Forza Orbit — Generation and Web-Scrub Brief

Status: **Ready for the first keyframe pass. Do not generate the final orbit until the keyframe contact sheet is approved.**

## Outcome

Create an OKNO architectural product film that uses the motion grammar of the supplied automotive reference without copying its branding or UI:

1. near-black silhouette;
2. controlled rim-light reveal;
3. one centered, constant-speed clockwise orbit;
4. stable product scale and horizon;
5. clean frames that can stop anywhere during scroll;
6. web callouts added later as HTML, never baked into the video.

The first proof uses **Forza Studio — 376 sq ft**. The current official site lists it at **₹18.50 lakh**, with one bed, one bath, one kitchenette, and smart-home provision. The **Forza 1 BHK — 502 sq ft** is a separate variant listed at **₹25.10 lakh**.

## Reality check

The supplied Forza folder contains excellent front, front-three-quarter, interior, and axonometric renders, but not a same-camera 360° turntable. An AI orbit will invent unseen rear and side details. It is acceptable as a visual demo, but it must not be described as a technically exact representation.

The production-accurate replacement is a turntable exported from the original 3D model. Until that exists, keep technical measurements and material callouts in the web interface, not inside the generated footage.

## Source assets

Use these files from `Forza_Renders`:

- `5_Forza.jpg` — primary exterior identity and front-three-quarter geometry reference.
- `4_Forza.jpg` — right-side window-position reference only. Its alternate timber-clad facade, roof treatment, furniture, camera, and environment must not be copied into the orbit set.
- `2_Forza.jpg` — wider environmental and lighting reference.
- `11_Forza.jpg` and `12_Forza.jpg` — internal layout/footprint references only; never copy their cutaway presentation into the orbit.

Do not use interior renders as exterior geometry references.

## Visual stage

The stage is not a literal Porsche-red studio and not another tropical-beach render. It is an OKNO product environment:

- seamless obsidian-to-deep-tropical-green cyclorama;
- faint botanical shadow texture only at the far edges;
- dark, slightly reflective mineral floor;
- soft overhead key light;
- restrained warm antique-gold rim light;
- subtle low haze behind the roofline;
- no visible sun, sky, text, people, cars, furniture, birds, water motion, or moving foliage.

Keeping the background abstract is intentional: it reduces AI geometry drift and makes reverse scroll believable.

## Locked architecture description

Paste this exact block into every still and video generation prompt:

> The subject is the exact same OKNO Forza compact modular home shown in the uploaded references. Preserve its identity and proportions without redesign: one long rectangular volume; symmetrical pitched gable roof; white standing-seam metal roof and side cladding; two slim exposed timber accent ribs following the front gable; floor-to-ceiling glazed front elevation; one vertical warm-natural-timber facade panel in the glazed gable composition; slim white structural mullions; compact white raised plinth; narrow timber deck; small white steps; the same side-window count, placement, door position, roof pitch, eaves, glazing divisions, materials and colors in every frame. The building is motionless, complete, clean and unoccupied.

## Negative prompt

Paste this into every generation:

> No architecture redesign, no morphing, no changing footprint, no changing roof pitch, no extra storey, no dormers, no balcony, no chimney, no solar panels, no extra doors, no missing windows, no moving windows, no opening doors, no furniture changes, no people, no vehicles, no signage, no text, no logo, no floating objects, no construction animation, no weather change, no time-of-day change, no flickering light, no handheld shake, no zoom, no dolly, no crane, no lens change, no perspective jump, no warped straight lines, no fisheye, no rolling shutter, no shallow-focus blur, no heavy motion blur, no foliage crossing the house, no camera collision.

## Step 1 — Build the angle set before video

Use **Higgsfield Angles**, starting from `5_Forza.jpg`.

1. Select a horizontal 16:9 canvas.
2. Keep camera elevation near human eye height, not aerial.
3. Keep vertical rotation at zero and zoom fixed.
4. Generate the complete angle set.
5. Retain nine frames at these azimuths:
   - `A00` — front-left three-quarter, starting composition;
   - `A45` — front-biased left view;
   - `A90` — left side;
   - `A135` — rear-left three-quarter;
   - `A180` — rear;
   - `A225` — rear-right three-quarter;
   - `A270` — right side;
   - `A315` — front-right three-quarter;
   - `A360` — exact duplicate of `A00`, not a regeneration.

Reject any frame where a window, door, roof seam, timber rib, deck edge, step, wall length, material, lighting direction, camera height, horizon, or building scale jumps. Do not proceed because individual frames look beautiful; they must look like the same physical object on one turntable.

### Still-generation prompt

Use the locked architecture block followed by:

> Premium architectural product photography on a seamless obsidian and deep tropical-green studio cyclorama, dark reflective mineral floor, soft overhead area light, controlled antique-gold rim light tracing the roof and glazing, restrained atmospheric haze behind the roofline, precise straight verticals, clean physically plausible reflections, refined minimal luxury, no visual clutter. Camera at 1.6 metre height, fixed 50 mm full-frame lens, zero tilt, fixed exposure and white balance. The home stays centered at the exact same scale and occupies 62 percent of the frame width. Render the requested orbit azimuth only; all other camera, lighting, environment and architecture parameters remain identical to the approved A00 frame.

Generate `A00` first. Once approved, use it and the original Forza images as references for every later angle. If available, use Nano Banana Pro or Flux Kontext for reference-based correction rather than regenerating a failed angle from text alone.

## Step 2 — Create the silhouette and light-reveal frames

Create two copies of the approved `A00` composition:

- `L00`: almost-black silhouette; only a thin gold-green rim around the roof and front glazing; architecture still legible.
- `L01`: fully lit `A00`; identical pixels in composition, geometry, lens, horizon and scale, with only illumination changed.

Use image editing/relighting, not a new camera generation. The light-reveal animation will interpolate `L00 → L01`.

## Step 3 — Generate the motion clips

Preferred engine: **Kling 3.0 Start/End Frame** in Higgsfield. It gives each short segment a defined landing frame. Use Cinema Studio controls if available.

Generate nine clips:

1. `00_reveal`: `L00 → L01`.
2. `01_orbit`: `A00 → A45`.
3. `02_orbit`: `A45 → A90`.
4. `03_orbit`: `A90 → A135`.
5. `04_orbit`: `A135 → A180`.
6. `05_orbit`: `A180 → A225`.
7. `06_orbit`: `A225 → A270`.
8. `07_orbit`: `A270 → A315`.
9. `08_orbit`: `A315 → A360`.

Use 5 seconds per generated segment if that is the model's cleanest setting; we will retime and stitch after approval. Short 45° segments are deliberate. A single text-to-video request for a complete 360° orbit will almost certainly morph the house.

### Reveal motion prompt

> The architecture and camera remain completely motionless. Over the shot, a controlled studio key light rises smoothly from near-black silhouette to the approved fully lit reference. The warm rim light traces the roof, timber ribs and glazing first, then the white cladding resolves gradually. Constant exposure transition, no flicker, no pulsing, no camera motion, no object motion, no environmental motion. Finish on the exact end-frame composition.

### Orbit motion prompt

Paste the locked architecture block, then:

> One precise premium architectural turntable shot. The house remains completely motionless at the center while the camera performs a smooth clockwise orbital move from the exact start-frame azimuth to the exact end-frame azimuth. Constant angular velocity; fixed orbit radius; camera height 1.6 metres; fixed 50 mm full-frame lens; fixed horizon; fixed focus; zero zoom; zero dolly; zero roll; zero vertical movement. The house remains centered and the same size throughout. Studio background, lighting intensity, haze, floor reflection and all architectural details remain temporally stable. Crisp frames suitable for stopping at any moment and playing backward. Land exactly on the supplied end frame.

Settings:

- aspect ratio: `16:9`;
- output: highest available 1080p or higher;
- duration: `5 s` per segment;
- prompt enhancement: off if it rewrites the camera constraints;
- camera preset: orbit only, low/medium intensity;
- motion: low;
- stabilization: high;
- seed: keep fixed when the interface permits;
- audio: off.

## Step 4 — Review gate

Before stitching, make a contact sheet containing every start frame, midpoint and end frame. Reject a clip if any of these changes:

- roof pitch, ridge length or white seam count;
- timber-rib position;
- glazing grid or door/window placement;
- deck/step geometry;
- wall length or building height;
- background gradient or floor horizon;
- house center, scale or camera height;
- exposure, material color or shadow direction.

The first and last orbit frames must be pixel-identical because `A360` is a copy of `A00`.

## Step 5 — Stitch for the website

Send the accepted source clips back without adding text, logos, transitions, music, fades or UI. They will be:

1. trimmed to remove duplicated endpoint frames;
2. stabilized and color matched;
3. retimed to roughly 12–14 seconds total;
4. exported as a clean 4K/1080p master;
5. encoded to a scroll-seekable H.264 MP4 with frequent keyframes and `faststart`;
6. given separate desktop and mobile derivatives.

For scroll scrubbing, normal streaming compression is not enough. The first web test should use a keyframe interval of six frames at 30 fps. If seeking still feels delayed, test an all-intra derivative and compare quality against file size.

## Web timing map

The generated media supplies only the house movement. The site overlays are timed separately:

- `0–8%`: silhouette resolves into the fully lit Forza.
- `8–25%`: front-left to side; model statement appears.
- `25–48%`: side to rear; `376 sq ft · studio` appears.
- `48–72%`: rear to opposite side; verified price/delivery content appears.
- `72–92%`: return to front; material callouts appear only if verified.
- `92–100%`: exact hero angle; Specs and Configure become available.

Scroll down advances the video; scroll up reverses it. No generated motion should depend on forward-only effects such as falling leaves, people walking, doors opening or smoke drifting.

## First action

Generate only `A00`, `A45`, `A90`, `A135`, `A180`, `A225`, `A270`, and `A315` plus the duplicate `A360`. Send the nine-frame contact sheet for architectural review before spending credits on video.
