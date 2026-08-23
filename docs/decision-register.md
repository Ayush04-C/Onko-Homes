# OKNO Models — Decision Register

Updated: 2026-08-24
Purpose: compact list of active decisions; chronological detail remains in `docs/project-log.md`
## Product and visual decisions

1. Models is a separate experience. Do not copy the Process page or the placeholder HTML visual language.
2. Porsche is the interaction/pacing reference: product focus, scroll-linked reveal, disciplined typography, and intentional control placement. OKNO keeps its own obsidian, antique-gold, deep-green architectural identity.
3. Signature media is exterior-first. Interiors belong in Explore Details, not in the hero orbit.
4. The cabin itself floats. There is no large rectangular platform, gold ring, mist, fog, smoke, or visible pedestal.
5. Maintain a clean levitation gap, soft separated shadow, restrained reflection, faint edge foliage, fixed 50 mm camera, and consistent product scale.
6. Every model shares the same stage grammar but receives a subtle distinct glow. Glow may never become neon or visibly move.
7. Text, specifications, pricing, callouts, controls, and annotations remain accessible live UI.

## Motion and UI decisions

1. Orbit media is scroll-scrubbed and reversible, not an autoplay loop.
2. Model switching cascades horizontally and resets the complete scrub state to frame zero.
3. The model name selector remains centered at the bottom; small labels must remain readable.
4. Explore Details expands from the actual Explore button position as one coordinated cluster, settles slowly and deliberately, and retracts along the same paths.
5. Chromium may use the richer backdrop. Firefox/Zen uses a lighter overlay and shadows to avoid jitter.
6. Prefer transform and opacity. Avoid expensive animated paint effects.
7. Only the active model video should decode. Gallery images load after the entrance animation rather than competing with it.

## Media-production decisions

1. Company renders and GLB geometry outrank generative inference.
2. AI-generated unseen elevations are visual prototypes, not measured or construction-accurate records.
3. Approve all eight distinct orbit angles before video generation. A360 is always a byte-identical A00 copy.
4. Generate two controlled four-second halves at 1080p rather than one unconstrained full orbit.
5. Keep one direction and constant nominal angular velocity; prohibit easing, speed ramps, pauses, zoom, dolly, tilt, roll, exposure drift, glow movement, and architecture mutation.
6. Half 02 requires separate approval after Half 01 review.
7. Retain paid source clips. Stitch only accepted halves and create a browser-standard H.264 scrub derivative with frequent keyframes.
8. A generation that changes roof, facade, openings, stairs, product scale, or camera direction is rejected even if it looks cinematic.

## Scope and workflow decisions

1. Follow YAGNI. Do not add Three.js merely for decoration; use it only when a verified web-ready 3D asset materially improves the approved experience.
2. Tish is deferred until last because its size and long massing make generative orbit continuity unreliable.
3. Never spend credits or perform Git/remote actions without explicit current-chat approval.
4. Preserve the dirty worktree and all rejected/provenance assets.
5. Keep repository documentation authoritative and Obsidian as a concise linked working dashboard.
