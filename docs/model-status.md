# OKNO Signature Models — Authoritative Status

Updated: 2026-08-24
Authority: current source code and local assets, with `docs/project-log.md` as provenance

## Status vocabulary

- **Integrated** — active in `/models/signature` with browser media and Explore Details.
- **Frame-ready** — reviewed orbit inputs exist, but no accepted full browser orbit is integrated.
- **Deferred** — deliberately postponed by user direction.
- **Blocked** — source identity, geometry, commercial data, or approval is insufficient.
- **Prototype** — generative interpretation; not construction-accurate evidence.

## Active Signature implementation

| Model | Current state | Browser orbit | Poster / geometry authority | Explore Details | Next gate |
|---|---|---|---|---|---|
| Forza | Integrated; accepted visual benchmark | `public/models/forza/video/forza-360-scroll-1080p-48fps.mp4` | `public/models/forza/orbit-keyframes-invisible-glow-1080p/forza-invisible-a00.png` | Five optimized interior/exterior views | Preserve as motion and art-direction reference |
| Kray | Integrated; final user-approved deadline prototype | `public/models/kray/video/kray-360-scroll-1080p-24fps-scrub.mp4` | `public/models/kray/orbit-keyframes-midnight-teal-1080p/kray-a00.png` | Five real company-render views | No regeneration unless requested; known generative geometry caveat remains |
| Gaze | Integrated visual prototype | `public/models/gaze/video/gaze-360-scroll-1080p-24fps-scrub.mp4` | `public/models/gaze/orbit-keyframes-moonlit-cyan-1080p/gaze-a00.png` | Real render gallery wired in source | Commercial area/price require company confirmation |
| Tengo | Integrated; company-GLB-derived geometry and generated surface treatment | `public/models/tengo/video/tengo-360-scroll-1080p-48fps.mp4` | `public/models/tengo/blender-accurate/styled-imagen-final-1080p/tengo-a000-roof-final-1920x1080.png` | Five optimized company renders | Preserve current media; generated fine facade details remain prototype art direction |
| Trib | Integrated; clean-geometry V2 accepted | `public/models/trib/video/trib-360-scroll-1080p-48fps.mp4` | `public/models/trib/orbit-keyframes-smoked-amber-clean-geometry-v2-1080p/trib-a00.png` | Five real company renders | Preserve fixed three-tread stair, opaque roof planes, and clean prop-free rear |
| Octapod | Integrated 360-degree stitch at explicit user direction | `public/models/octapod/video/octapod-360-scroll-1080p-24fps-scrub.mp4` | `public/models/octapod/orbit-keyframes-muted-aubergine-geometry-v2-1080p/octapod-a00.png` | Five real company renders: exterior, two bedroom interiors, landscape, and cutaway | Latest five-view Half 01 retains a known forced-panel defect; preserve the superseded partial and full provenance |

## Next production candidates

| Model | Current state | Authoritative assets | Known issue or limitation | Required next action |
|---|---|---|---|---|
| Krov | Flat-deck/skylight V4 frame rebuild; five review angles only | `public/models/krov/orbit-keyframes-cedar-umber-flat-deck-skylight-v4/` and sibling `-1080p/`; prior complete prototype remains under `orbit-keyframes-cedar-umber/` | V4 has only A00, A45, A90, A180, and A270; generated unseen elevations are not construction evidence | Review current progress sheet, then generate A135/A225/A315 and copy A360 from approved A00; no motion or integration before full approval |
| X3 | Frame-only prototype | `public/models/x3/orbit-keyframes-muted-wine/` and sibling `-1080p/` | Working folder/model name is not confirmed as a public catalogue identity | Confirm mapping and review angle continuity before video generation |
| X2 | Frame-only prototype | `public/models/x2/orbit-keyframes-graphite-cobalt/` and sibling `-1080p/` | Working folder/model name is not confirmed as a public catalogue identity | Confirm mapping and review angle continuity before video generation |
| Tish | Deferred until last | `public/models/tish/orbit-keyframes-moss-jade-1080p/`, `public/models/tish/gallery/`, and `docs/tish-animation-setup.md` | Long massing made the nominal half-orbit read as only 90 degrees. Half 01 and Quarter 02 exist but are not accepted full-orbit inputs. Commercial prices need company confirmation. | Do not generate more until other models are complete and the user selects a revised Tish strategy |

## Preserved Tish tests

- Half 01 candidate: `public/models/tish/video-tests/seedance-2-5-four-anchor-half-01/output/tish-seedance25-four-anchor-fixed-speed-half-01-1080p-4s.mp4`
- Quarter 02 experiment: `public/models/tish/video-tests/seedance-2-5-quarter-orbit/q02/output/tish-quarter-02-1080p-4s.mp4`
- Neither is an accepted production full orbit.
- Do not generate Quarter 03/04 or stitch Tish without a new explicit decision.

## Catalogue and naming cautions

- `src/data/models.ts` is the canonical captured public catalogue used by the website.
- Gaze is a working prototype absent from that captured public catalogue; area and price remain “on request.”
- Krov, X3, and X2 are approved working asset names, not confirmed public catalogue names.
- Tish prices are explicitly marked `needs-company-confirmation`.
- Kioo, Orgo, Caddy, Kasten, and Bosca have catalogue records but no accepted Signature orbit integration.

## Company 3D assets

The external asset audit is `docs/company-asset-video-audit.md`.

- Tish GLB: light enough for experimentation, but current material identity does not match the approved premium stage and direct Three.js would introduce a separate implementation/performance path.
- Tengo GLB: used offline as geometry authority; too heavy for direct unoptimized web delivery.
- Kray GLB: deterministic geometry source but requires substantial offline cleanup.
- Suite GLB: bespoke source, not part of the current Signature orbit sequence.

The current decision is to keep deterministic 3D rendering as an offline source option and deliver lightweight scrub video to the website. Revisit direct Three.js only if the client supplies final web-ready materials and performance budget.

## Website source map

- Model catalogue and verification flags: `src/data/models.ts`
- Signature route model list: `src/app/models/signature/page.tsx`
- Model media, galleries, narrative features, scrub logic, transitions, and bento UI: `src/components/models/ForzaExperience.tsx`
- Motion helpers: `src/components/models/forzaMotion.ts`
- Main component tests: `src/components/models/ForzaExperience.test.tsx`
- Styling: `src/components/models/ForzaExperience.module.css`

## Approval and spend rules

- Report exact engine, model mode, duration, resolution, reference list, audio setting, and preflight credit price before asking for approval.
- One approval covers only the named generation. It does not authorize subsequent halves, retries, transfers, upscales, or integrations.
- A missing local file is not proof that a remote job failed. Check the external job state before retrying.
- Preserve masters, prompts, job IDs, costs, contact sheets, QA metrics, and rejection reason in a model-specific `generation-record.md`.
