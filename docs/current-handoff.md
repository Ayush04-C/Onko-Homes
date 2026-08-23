# OKNO Models — Current Handoff

Updated: 2026-08-24
Status: active Models build; ready to continue in a fresh chat

## Start here

This is the shortest authoritative context for a new chat. Read these next:

1. `AGENTS.md`
2. `docs/model-status.md`
3. `docs/signature-orbit-prompt-library.md`
4. `docs/signature-model-generation-playbook.md`
5. `docs/project-log.md` only when detailed provenance or a prior rejection is needed

Do not infer current status from the number of files under `public/models/`. Rejected tests, superseded frames, archive masters, and review derivatives are deliberately retained.

## Working locations

- Repository: `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Onko-Homes-models`
- Company assets: `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests`
- Obsidian project notes: `/home/CodeAcc2007/Documents/Ideaverse Lite 1.5/CodeAcc2007/Projects/Alphacode AI`
- Signature route: `/models/signature`
- Models entry route: `/models`
- Local development command: `npm run dev -- -p 3010`

The repository worktree contains intentional uncommitted work and large local media. Preserve it. Do not run Git cleanup, reset, branch, push, pull, commit, or PR operations unless the user explicitly requests that action.

## Product objective

Build a premium, exterior-first Signature Models experience inspired by Porsche's product focus and pacing while remaining unmistakably OKNO. The home is treated as the hero product. Downward scroll advances a deterministic video orbit and upward scroll reverses it. Model-specific narrative callouts appear beside the product. Explore Details opens a coordinated bento presentation containing live specifications and real company renders.

This page must not reuse the Process page's header, timeline, bottom rail, visual notation, or cream/gold construction language. The old HTML file is content reference only, not a visual template.

## Locked visual direction

- Near-black obsidian stage with antique-gold highlights and dark green undertones.
- Each model may use one extremely restrained, low-saturation glow identity.
- The exterior cabin is the product; interiors appear only inside Explore Details.
- Cabin and integral architectural elements float as one rigid object.
- Target visual gap: approximately 150–250 px at 1920×1080, previously described as the 55 cm treatment.
- Use a separated soft shadow and restrained reflection. No large base or pedestal.
- Keep only nearly invisible foliage/landscape silhouettes at the extreme edges.
- No mist, fog, smoke, ring, halo, neon, text, labels, people, vehicles, or decorative props inside orbit media.
- Natural approximately 50 mm perspective, eye-height camera, straight verticals, fixed exposure, and roughly 68–72% product width.
- All model names, specifications, prices, callouts, and buttons remain live HTML/CSS.

## Locked interaction and performance decisions

- Scroll controls video time; it is not an autoplay turntable.
- Switching models must reset document scroll, Motion progress, spring state, seek state, and incoming video time to zero.
- Keep only the active model video mounted. AnimatePresence may retain the outgoing element briefly; the callback ref must remain connected only to the incoming video.
- Quantize seeks to source frames, coalesce rapid wheel input, and let new targets replace stale seeks.
- Use H.264 High, yuv420p, `faststart`, frequent keyframes, and no audio for browser delivery.
- Prefer transform and opacity animation. Avoid animated blur, filter, backdrop-filter, gradient, or shadow.
- Explore Details cards emerge as one compact cluster from the measured Explore button position, then arrange into the bento grid. They must not spawn from unrelated directions.
- Chromium keeps the richer treatment. Firefox/Zen receives lighter shadows and a simpler overlay so motion remains smooth.
- Reduced-motion users receive posters and an assembled details layout without spatial choreography.

## Locked generation method

1. Audit company renders and any company GLB before generating an unseen elevation.
2. Build and approve A00, A45, A90, A135, A180, A225, A270, and A315.
3. Copy A00 byte-for-byte to A360; never generate A360 independently.
4. Review a labeled 3×3 contact sheet for angle order, roof, facade, openings, steps, scale, glow, levitation, and exposure.
5. Generate Half 01 A00→A180 at 1920×1080, four seconds, silent, one direction, constant nominal 45 degrees/second, no easing or speed ramp.
6. Only after explicit user acceptance, generate Half 02 A180→A360 using the exact Half 01 terminal as the start when possible and the accepted Half 01 only as same-model direction/cadence reference.
7. Reject material architecture mutation or a visually confirmed hard jump rather than hiding it with interpolation.
8. Stitch only accepted halves. Preserve paid source clips and generation records.
9. Produce a browser scrub derivative with dense/frequent keyframes and verify forward/reverse seeking before integration.

Every paid generation requires fresh approval after reporting the engine, references, duration, resolution, and quoted credit cost. The last documented Higgsfield balance is not guaranteed current; preflight again before any spend.

## Current implementation snapshot

The Signature selector currently contains six integrated models:

- Forza
- Kray
- Gaze
- Tengo
- Trib
- Octapod

All six have model-specific scrub media, posters, callouts, commercial content, and Explore Details galleries wired in `src/components/models/ForzaExperience.tsx`. The route assembles the active model list in `src/app/models/signature/page.tsx`.

Octapod now uses a full A00→A180→A360 website stitch. At the user's explicit direction, the latest five-view Half 01 retry job `c062d182-b362-4125-b613-fed393eaf84f` was combined with accepted Half 02 job `10768561-ac62-4920-b575-d3d2d646af04`. A 0.20-second rear dissolve reduces the join mismatch. Half 01 still contains the previously documented forced-panel semantic defect; stitching does not repair it, and its deployment override is preserved in the generation records.

The Octapod Explore Details page now uses five optimized real company renders instead of the Geometry V2 exterior frames: one forest exterior, two bedroom interiors, one landscape setting, and one cutaway showing the bedroom/bath arrangement. Its desktop grid was compacted and rebalanced, the OCTAPOD heading no longer clips, the lower cards align with the gallery, and the mobile layout keeps the title and scrollable gallery tabs within the viewport.

Krov is now in a separate flat-deck/skylight V4 frame rebuild. The current review set contains A00, A45, A90, A180, and A270 only. It locks a thin flat deck, a compound multi-plane roof, one bedroom skylight, front-only full-height glazing, a long bedroom window on the right short side, one normal two-pane rear window, a solid left short side, and no exterior washroom door. A135, A225, A315, and the byte-closing A360 copy do not exist yet; V4 is not approved, video-ready, or integrated. Tish is intentionally deferred until last. X3 and X2 remain frame-only prototypes. See `docs/model-status.md` for exact asset paths and gates.

## Exact next action

Show the user the five-frame Krov V4 progress sheet and confirm the flat deck, compound roof/skylight, side bedroom window, rear two-pane window, and lack of exterior side/rear doors. Only after approval should A135, A225, and A315 be generated and A360 copied byte-for-byte from A00. Do not run motion generation or integrate Krov while the still set is incomplete.

## Fresh-chat prompt

Copy this into the next chat:

> Work in `/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Onko-Homes-models`. Read `AGENTS.md`, `docs/current-handoff.md`, and `docs/model-status.md`. Six models are active in `/models/signature`; the responsive commercial-hierarchy polish was completed on 2026-08-24. Krov V4 is a separate incomplete five-frame still review under `public/models/krov/orbit-keyframes-cedar-umber-flat-deck-skylight-v4/`; do not treat it as video-ready or integrated. Review its progress contact sheet before generating the missing three diagonal frames, and copy A360 from A00 only after approval. Preserve all prior candidates and provenance. Do not spend credits, delete assets, or change remote branches without explicit approval.

## Verification baseline

The 2026-08-24 release polish passes repository-wide ESLint, all 16 Vitest tests, and the Next.js 16.3.1 production build. Live screenshots at 1536×848 and 390×844 confirm the larger gold price treatment, clearer metadata, stable padding, and no horizontal visual overflow. The prior interactive details QA remains valid for the unchanged gallery behavior; rerun the full suite after new changes.
