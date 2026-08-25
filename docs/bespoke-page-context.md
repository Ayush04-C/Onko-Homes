# OKNO Bespoke — Page Context and Design Brief

Status: **planning and handoff document**
Target route: `/models/bespoke`
Related routes: `/models`, `/models/signature`, `/process`, `/projects`, `/enquiry`

## 1. Purpose of this file

This file consolidates the decisions, content, available assets, design language, risks, and implementation direction for the OKNO Bespoke page. It is intended to let a fresh task continue without replaying the full Models conversation.

The client-supplied `References/okno-modhomes.html` is a content lead only. Its UI, layout, components, styling, animations, diagrams, wording, technical decoration, and composition must not be copied. The implemented Next.js Models experience, supplied project renders, verified public information, and explicit user decisions are the design authority.

## 2. Executive direction

Bespoke should feel like the second half of the same premium Models world, but it should not behave like the Signature catalogue.

- **Signature** presents resolved homes as designed objects: select a model, understand its specifications, and enquire or configure.
- **Bespoke** presents a one-of-one architectural commission: begin with land, establish a brief, see relevant work, understand the available design freedom, and start a serious conversation.

The page must feel focused, luxurious, calm, architectural, and image-led. It should use the same restraint, negative space, controlled lighting, typography discipline, and deliberate motion as the Models and Signature experiences.

It must not become:

- a duplicate of the Process page;
- a generic architecture-agency portfolio;
- a standard card grid;
- an overlong marketing page;
- a fake configurator;
- a wall of claims, diagrams, or decorative technical data;
- a copy of the supplied HTML or another luxury brand.

## 3. What Bespoke means

The working product definition is:

> A one-of-one modular home shaped by the client's land, intended life, and architectural brief, then engineered and manufactured through OKNO's controlled building system.

This is more than changing finishes on a Signature model.

### Signature versus Bespoke

| Signature | Bespoke |
|---|---|
| Begins with an existing OKNO model | Begins with the land and client brief |
| Architecture is already resolved | Architecture is developed for the commission |
| Known model, area, spaces, and verified price | Area, programme, price, and timeline depend on the project |
| Select finishes and approved additions | Shape layout, scale, orientation, openings, facade, and material direction |
| Product-led experience | Studio-led experience |
| Primary action: configure or enquire | Primary action: share the land and brief |

The Bespoke page should make this distinction understandable within the first screen and first meaningful scroll.

## 4. Relationship to the Process page

Bespoke and Process overlap, but they have different jobs.

### Process owns

- the common operational journey from first contact to delivery;
- surveys, approvals, engineering, factory production, transport, installation, handover, and aftercare;
- timings and operational proof, once verified;
- detailed answers about how an OKNO project is delivered.

### Bespoke owns

- why someone would choose a one-of-one commission;
- what makes it different from adapting a Signature model;
- what can be designed;
- how the land affects the home;
- selected Bespoke work and architectural evidence;
- what the client should bring to the first conversation;
- a qualified Bespoke enquiry.

The Bespoke page may use one compact three-part collaboration summary—**land, brief, proposition**—and then link to `/process`. It should not reproduce the full factory-to-handover timeline.

## 5. Design language inherited from Models

The existing Models direction treats each home as a designed object rather than an ecommerce item. Bespoke should inherit the following principles.

### Product and image hierarchy

- One architectural image or composition dominates each major moment.
- The architecture carries the emotion; UI remains quiet.
- Large imagery, controlled crops, and negative space create luxury.
- Use exterior-led imagery by default. Interiors may appear as supporting evidence inside a case study, not as the main property-tour experience.
- Avoid dense mosaics. Each image must earn its place.

### Typography

- Continue the refined sans-serif-led system used by Models.
- Use large, low-weight display typography with disciplined line length.
- Use small uppercase labels only where they communicate real hierarchy.
- Monospaced type may label verified project facts, but must not create fake technical theatre.
- Avoid ornamental luxury typography and decorative serif overload.

### Colour and atmosphere

- Preserve the OKNO family of ink, obsidian, bone, alabaster, subdued green-black, and restrained antique gold.
- Bespoke can lean warmer and more tactile than Signature: dark umber, smoked olive, weathered bronze, limestone, and warm bone are appropriate.
- Gold remains an accent for active states, rules, and small moments. It must not become a metallic wash.
- Background changes should be subtle and tied to project imagery, not arbitrary themed sections.

### Surfaces and controls

- Keep controls compact and purposeful.
- Use thin borders, quiet pills, precise alignment, and limited translucency.
- Avoid excessive glass cards, glowing borders, boxed dashboards, decorative grids, floating metrics, or unexplained coordinates.
- Do not stack many equal cards. Establish a clear visual hierarchy.

### Motion

- Large transitions: approximately 700–1,000 ms, smooth and deliberate.
- Small UI state changes: approximately 220–360 ms.
- Prefer opacity, masks, restrained scale, and transform-based movement.
- No bounce, exaggerated parallax, scroll hijacking, or decorative motion without meaning.
- Support `prefers-reduced-motion` with direct state changes and static imagery.

## 6. Recommended page concept

Working concept: **The Studio — A commission shaped by place**.

The page should feel like moving through an architectural proposition, not completing a product wizard. The visual rhythm should alternate between one dominant project image and concise, highly edited information.

### Section 1 — Hero: define the path

Purpose: immediately explain that Bespoke begins with land and results in a one-of-one OKNO home.

Required content:

- label: `The Studio · Bespoke`;
- one short, distinctive headline;
- one sentence differentiating Bespoke from Signature;
- primary action: `Share your land and brief` or an equivalent clear enquiry action;
- secondary text link: `Explore selected commissions`;
- one dominant exterior image from Project N or Suite Luma.

The hero should inherit the premium scale and stillness of the Signature stage, but it should not imitate the orbit interface or model dock.

### Section 2 — The distinction

Purpose: answer “Is Bespoke just a customised Signature model?”

Use one focused comparison between the two routes. This can be a split editorial statement or a small comparison matrix. It should not become a feature-table dashboard.

Core message:

- Signature starts with a resolved model.
- Bespoke starts with site conditions, intended use, spatial needs, and architectural ambition.
- Both use the OKNO manufacturing system, subject to verified engineering claims.

Include a link back to `/models/signature` for visitors who need a resolved product rather than a commission.

### Section 3 — What can be authored

Purpose: make the design freedom tangible without presenting an impossible “anything is possible” promise.

Potential categories:

- programme and room relationships;
- overall scale and number of modules;
- orientation toward light, views, privacy, and weather;
- facade and roof expression;
- window and opening strategy;
- indoor-outdoor relationship, decks, courtyards, and thresholds;
- material and finish direction;
- site response and landscape integration;
- private residence, retreat, guest suite, or other verified use cases.

Phrase these as areas explored with the studio, not consumer options in a configurator.

Also clarify what remains disciplined:

- buildability;
- structural and modular coordination;
- manufacturing constraints;
- transport and installation feasibility;
- budget alignment.

Only publish company-specific technical standards after verification.

### Section 4 — Selected commissions

Purpose: prove Bespoke through actual architectural work.

Use three project chapters rather than a generic gallery:

1. **Project K**
2. **Project N**
3. **Suite Luma**

Each chapter should contain:

- project name or approved public title;
- location, status, year, scale, programme, and scope only when confirmed;
- one short explanation of the design problem;
- one short explanation of the architectural response;
- one dominant exterior image;
- up to two supporting details or interiors where they materially explain the response;
- optional link to a full `/projects/...` case study if that route exists.

Do not invent a narrative from filenames alone. Until project facts are supplied, use imagery with neutral labels such as `Selected commission 01` rather than publishing invented locations, clients, or completion status.

### Section 5 — How a commission begins

Purpose: give enough confidence to start without duplicating `/process`.

Keep this to three concise moments:

1. **Land** — understand location, access, orientation, constraints, and opportunities.
2. **Brief** — define use, spaces, scale, ambition, budget band, and timeframe.
3. **Proposition** — develop the initial architectural and commercial direction.

End with a link such as `See how OKNO builds and delivers` pointing to `/process`.

### Section 6 — Commercial expectation

Purpose: qualify enquiries and avoid an empty “contact us” ending.

Possible information:

- whether a starting price per square foot is available;
- whether design fees are separate or included;
- expected project scale or minimum engagement;
- which site, foundation, transport, approvals, and fit-out items are separate;
- when an initial estimate becomes a fixed proposal;
- expected design and delivery timeframe.

None of this should be published until confirmed. The reference HTML proposes `₹5,400 per sq ft`, but this is currently an unverified lead, not approved website copy.

### Section 7 — Qualified enquiry

Purpose: collect the minimum information the studio needs for a useful first response.

Recommended fields:

- name;
- email and phone;
- land location;
- land status: owned, acquiring, or still looking;
- intended use;
- approximate built area or room requirements;
- budget band;
- desired start timeframe;
- short project description;
- optional site plan, survey, photographs, or inspiration upload, only if the backend can safely support it.

Primary action should feel direct and human: `Share your brief`, `Speak with the studio`, or `Begin a bespoke home`.

Do not promise a response time until the client confirms the operational commitment.

## 7. Content extracted from the reference HTML

The reference contains the following content ideas. They have been paraphrased here; its wording and UI are not reusable.

- Bespoke is presented as a one-of-one home designed by the studio and manufactured by the same organisation.
- It begins with the client's land and a conversation.
- The site is evaluated for sun, slope, wind, trees, views, and access.
- The design phase considers concepts, plans, elevations, materials, engineering, and evolving cost.
- The approved home is manufactured as panels in a factory.
- Site assembly is framed as shorter and less disruptive than a long conventional build.
- The journey ends with a scheduled handover and a period of aftercare.
- The reference suggests a starting price of `₹5,400 per sq ft`, with the final scope governed by the land and brief.
- Its enquiry path requests contact details, land location and status, budget band, and intended timing.

This information is useful for understanding the service, but much of the operational detail belongs on `/process`, not on `/models/bespoke`.

## 8. Claims requiring client verification

Do not publish the following until the client confirms the exact wording and current applicability:

- `₹5,400 per sq ft` starting rate;
- any minimum project value or minimum area;
- 90-day delivery for Bespoke projects;
- design-stage duration;
- factory location and visitor access;
- manufacturing tolerances;
- panel count or structural system details;
- monthly factory capacity;
- transport distance included in price;
- installation duration;
- foundation systems;
- responsibility for local permissions and sanctions;
- finance or bank-loan eligibility;
- one-year comprehensive care;
- structural warranty duration;
- certifications and sustainability claims;
- project names, locations, completion status, dates, client identities, and performance outcomes.

When a fact is unverified, omit it or label it internally as `TBC`; do not replace it with polished invented copy.

## 9. Available Bespoke assets

Source asset root:

`/home/CodeAcc2007/Coding/Alphacode AI/OKNO Homes Website/Assests/`

### Image collections

- `Bespoke Collection/Project K` — 8 images, approximately 2000 px square to 4K PNG.
- `Bespoke Collection/Project N` — 18 images, including 1536 × 1024 JPEG and 1920 × 1080 / 2800 × 2000 PNG.
- `Bespoke Collection/Suite Luma` — 11 images, including 2800 × 2000 and 4K PNG.

These are suitable for a hero, editorial project chapters, and detail imagery. They must be visually reviewed and shortlisted before implementation. Filenames alone do not establish project facts or public usage permission.

### Three-dimensional and CAD source

`Assests/Okno_Suite room/` contains:

- `Exterior 01_26-07-17.glb`;
- `exterior 01.skp`;
- `SUITE-EXTERIOR.skp`;
- `SUITEROOM_ALPHACODE.dwg`.

The GLB can support a deterministic Bespoke exterior sequence after significant cleanup, but it is not a direct web asset. It currently has very large coordinates, approximately 16.5k nodes, more than one hundred embedded textures, Enscape helper content, and an older material workflow.

Required cleanup before motion or browser use:

- normalize units and origin;
- isolate the architectural exterior;
- remove helpers, unnecessary lights, hidden geometry, and irrelevant environment content;
- repair and consolidate materials;
- deduplicate and resize textures;
- establish a fixed camera, pivot, lighting rig, and background;
- render a deterministic sequence or create an aggressively optimized derivative.

For the first Bespoke page version, use optimized still images. Treat 3D/video as a later enhancement after the static editorial page is accepted.

## 10. Asset production rules

- Preserve all source masters in `Assests/`; do not publish them directly.
- Create derived AVIF or WebP assets under an appropriate `public/models/bespoke/` structure.
- Suggested hero widths: 1600 px and 2400 px.
- Suggested supporting-image widths: 800 px and 1200 px.
- Use responsive `srcset` or Next Image.
- Strip metadata from published derivatives.
- Do not copy AppleDouble files, `.DS_Store`, `Thumbs.db`, raw CAD files, or raw 3D source into `public/`.
- Confirm usage rights before public release. The source folders do not currently contain a licence or rights statement.

## 11. Performance direction

The page must remain light enough for ordinary laptops and should not repeat the Signature route's large motion-asset load.

Version one should use:

- responsive still images;
- progressive loading;
- only the first hero image with high loading priority;
- lazy loading for all later project imagery;
- CSS and Motion transforms rather than canvas or WebGL;
- no auto-playing background video;
- no raw GLB loading;
- no pinned scroll section hundreds of viewport-heights long;
- no more imagery than required to explain the three projects.

Suggested budgets for the initial route:

- hero derivative ideally under 500–700 KB at the common desktop breakpoint;
- supporting images ideally under 250–400 KB each;
- load only the first image from each off-screen project until that chapter nears the viewport;
- keep client-side JavaScript focused on transitions, project switching, and the enquiry interaction;
- preserve a usable static page if motion is reduced or JavaScript fails.

## 12. Interaction concept

Recommended interaction system:

- The Models-to-Bespoke route transition should continue from the warm Bespoke portal surface.
- The hero arrives as a restrained image reveal, not a dramatic 3D spectacle.
- Selected commissions can be experienced as large editorial chapters or a controlled project switcher.
- Changing projects may crossfade the dominant image and accompanying architectural statement.
- Project navigation must remain keyboard accessible and obvious without hover.
- On mobile, use natural vertical reading and avoid sticky interactions that reduce the usable viewport.
- The final enquiry may open as a focused full-screen layer or continue to `/enquiry`; choose one system and avoid duplicate forms.

Do not reuse Signature's model dock literally. A commission is not another model SKU. If a compact control is used, it should switch between selected commissions and be labelled accordingly.

## 13. Suggested content tone

The voice should be precise, quiet, architectural, and confident.

Prefer:

- concrete language about land, light, rooms, materials, engineering, and constraints;
- short sentences;
- claims supported by real work;
- direct invitations to share a brief.

Avoid:

- vague “dream home” language;
- excessive use of “luxury,” “timeless,” “revolutionary,” or “infinite possibilities”;
- generic sustainability claims;
- claiming every design is possible;
- fake project facts;
- repeated factory/process explanations;
- copying phrases from the reference HTML or public website.

### Working message territories, not final copy

- A home shaped by its place.
- Begin with the land.
- One site. One brief. One OKNO.
- The studio for homes without a model number.
- Designed for this place, and no other.

These are directional prompts only. Final copy should be reviewed for originality and factual accuracy.

## 14. Decisions already made

- The route remains `/models/bespoke`.
- It belongs beside Signature under the main Models choice.
- Its working collection label is `The Studio`.
- It must use the same premium, focused OKNO design family as the completed Models experience.
- It should be exterior-led, with interiors used only when they explain a commission.
- It must not copy the reference HTML's UI or wording.
- It must not duplicate the full Process page.
- It should use Project K, Project N, and Suite Luma as the initial evidence set.
- The first version should prioritize optimized stills over heavy video or 3D.
- Unverified prices, timings, warranties, project facts, and technical claims must remain unpublished.

## 15. Open decisions

The following choices remain to be made before implementation:

1. Which project supplies the hero: Project N or Suite Luma?
2. Are Project K, Project N, and Suite Luma approved public names?
3. Are the projects completed, under construction, or conceptual?
4. Which project facts can be published?
5. Does OKNO want a minimum Bespoke area, price, or budget band shown?
6. Is `₹5,400 per sq ft` current and applicable?
7. Should the final CTA open an inline Bespoke intake or route to `/enquiry`?
8. Can visitors upload land documents and images safely?
9. Should selected commissions link to individual Project routes?
10. Which claims about factory, timeline, warranty, approvals, and aftercare are approved?

## 16. Recommended implementation sequence

### Phase 1 — Evidence review

- Create contact sheets for Project K, Project N, and Suite Luma.
- Select one hero and a maximum of three supporting images per project.
- Classify each image as exterior hero, contextual exterior, interior evidence, detail, plan, or unsuitable.
- Confirm project names, status, facts, and usage rights.

### Phase 2 — Static editorial build

- Replace the placeholder route.
- Build the hero, distinction, authorship scope, three project chapters, compact collaboration summary, and CTA.
- Use optimized responsive stills.
- Keep the existing OKNO header and route-transition behaviour consistent.
- Add semantic structure, keyboard states, reduced motion, and responsive layouts from the start.

### Phase 3 — Enquiry integration

- Add or route to the Bespoke-specific intake.
- Validate required fields and error states.
- Connect the real submission destination only when approved.

### Phase 4 — Motion refinement

- Add restrained masks, crossfades, and project transitions.
- Test on a mid-range laptop and mobile device.
- Confirm that animations do not cause layout shifts or excessive GPU use.

### Phase 5 — Optional Suite motion asset

- Clean the Suite 3D source.
- Render a deterministic exterior sequence.
- Add it only if it materially improves the page and meets the performance budget.

## 17. Acceptance criteria

The Bespoke page is successful when:

- a visitor understands the difference between Signature and Bespoke without opening another page;
- the experience feels part of the same premium Models family;
- actual Bespoke work is the primary evidence;
- the page does not repeat the Process timeline;
- no unsupported claim or invented project fact appears;
- the primary action clearly begins a qualified Bespoke enquiry;
- the page is usable with keyboard navigation and reduced motion;
- the route remains smooth on an ordinary laptop;
- mobile users receive a natural, focused vertical experience;
- the page does not visually or verbally copy `References/okno-modhomes.html`.

## 18. Immediate next action

Before writing the page, visually audit the 37 Bespoke images and create a compact contact sheet for each project. Choose the visual lead and chapter sequence from real evidence. Then implement the static editorial route using this document as the content and design boundary.
