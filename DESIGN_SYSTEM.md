# SENZA — 3D Spatial Sensory Design System

**Authority:** Google Stitch project SENZA, design system **3D Spatial Sensory — Design System**, and Stitch screen **3D — Design System Page** (1280 × 1792; screen ID node_8991355862492956121). This replaces earlier SENZA design-system documentation. Stitch is the visual authority; the tokens, components, layouts, and motion below are transcribed from its current design-system manifest and reference screen.

**Scope:** SENZA only. This document does not change the portfolio's shared visual identity or any existing website screen.

## Visual direction

A dark, precise spatial instrument for SENZA's neuro-sensory recording concept. The 3D sensory reconstruction is the primary object; a perimeter HUD supplies compact controls, workflow, state, and contextual detail. Use restrained glass surfaces and hairline borders to support the spatial view. Keep language factual, technical, and non-diagnostic.

The reference screen calls for the central geometry to occupy the visual field while HUD panels remain quiet. The layout guidance reserves a central 40–50% viewport region for the model; the specimen introduction says 80% of the viewport is available to the four sensory layers. Preserve both as guidance about canvas dominance and central clearance, rather than interpreting either as a fixed panel measurement.

## Color architecture

### Instrument surfaces and text

| Token | Hex | Use |
| --- | --- | --- |
| Obsidian Void / dark surface | #0B0D0E | Full-bleed canvas and primary background |
| HUD Low / surface-container-low | #121517 | Low-emphasis HUD panel |
| HUD Panel / surface-container | #181B1E | Panel and surface-bright |
| HUD High / surface-container-high | #22262A | Elevated surface |
| Hairline / outline-variant | #2A302E | 1 px dividers and panel borders |
| Muted Slate / on-surface-variant | #9BA19E | Secondary text and metadata |
| Bone Ink / on-surface | #F4F3EF | Primary text on dark surfaces |
| Surface-dim | #08090A | Deepened background surface |
| Surface-lowest | #060708 | Lowest dark surface |
| Outline | #5C6360 | Secondary outline |
| Muted Grey | #777B78 | Additional muted metadata token |

### Sensory-state colors

| Layer | Token / color name | Hex | Meaning |
| --- | --- | --- | --- |
| Vestibular Tilt | Vermilion / primary | #E84A27 | Subjective imbalance; primary active controls |
| Spatial Drift | Teal / accent / secondary | #86AFA7 | Perceived orientation shift; secondary HUD focus |
| Crowd Density | Amber / warning | #C69A5D | Environmental crowding and contextual telemetry |
| Train Flow | Silver | #E8ECEA | Kinematic train velocity and directional vectors |

### Additional exact manifest colors

| Token | Hex | Token | Hex |
| --- | --- | --- | --- |
| on-accent | #00201C | on-vermilion / on-primary | #0B0D0E |
| primary-container | #3B170F | on-primary-container | #FFB4A1 |
| on-secondary | #0B0D0E | on-silver | #0B0D0E |
| on-warning | #291800 | warning-container | #FFEEDC |
| on-warning-container | #291800 | error | #FF5449 |
| on-error | #0B0D0E |  |  |

The current system is dark-only. Do not add the previous light palette or blue/purple neon styling. The four semantic layer colors must remain distinguishable and map consistently to geometry and controls. Pair colored indicators with layer names or labels.

## Typography

The current design-system screen loads fonts from Google Fonts; no local font binaries are included in the Stitch export.

- **Instrument Sans** is for screen titles, inspector headings, and concise explanatory copy. The screen loads weights 400, 500, and 600.
- **Martian Mono** is for workflow stages, layer identifiers, coordinates, elapsed time (use tabular numerals), compact instrument controls, and uppercase HUD metadata. The screen loads weights 400 and 500.
- **Material Symbols Outlined** supplies interface icons. The screen requests variable weight 100–700 and fill 0–1.

| Token | Family | Size / line height | Weight | Letter spacing |
| --- | --- | --- | --- | --- |
| display-lg | Instrument Sans | 40 / 44 px | 500 | -0.8 px |
| display-lg-mobile | Instrument Sans | 32 / 36 px | 500 | -0.6 px |
| headline-lg | Instrument Sans | 24 / 30 px | 600 | -0.4 px |
| headline-md | Instrument Sans | 20 / 26 px | 600 | -0.2 px |
| title-lg | Instrument Sans | 18 / 24 px | 500 | -0.1 px |
| title-md | Instrument Sans | 16 / 22 px | 500 | 0 px |
| body-lg | Instrument Sans | 16 / 24 px | 400 | 0 px |
| body-md | Instrument Sans | 14 / 20 px | 400 | 0 px |
| body-sm | Instrument Sans | 13 / 18 px | 400 | 0 px |
| label-lg | Instrument Sans | 14 / 20 px | 500 | 0.1 px |
| label-md | Instrument Sans | 12 / 16 px | 500 | 0.2 px |
| mono-lg | Martian Mono | 24 / 28 px | 500 | -0.4 px |
| mono-md | Martian Mono | 13 / 18 px | 400 | 0.2 px |
| mono-sm | Martian Mono | 12 / 16 px | 400 | 0.4 px |

## Layout, surfaces, and shapes

- Use a 4 px / 8 px spacing rhythm: unit-1 4 px, unit-2 8 px, unit-3 12 px, unit-4 16 px, unit-5 20 px, unit-6 24 px, unit-8 32 px, and unit-10 40 px. page-x is 20 px.
- The 3D canvas occupies 100vw × 100vh at the back of the workspace. Keep HUD panels compact (guidance gives w-64 to w-80) and anchored around the perimeter.
- HUD glass uses dark surfaces at roughly 70–85% opacity with backdrop-blur-sm. Prefer surface contrast and in-canvas occlusion over drop shadows.
- Use 1 px Hairline borders. Active selection may use Teal (#86AFA7) or Vermilion (#E84A27) borders.
- HUD panels, pills, buttons, and dialogs use the 4 px sm radius. Status dots, layer indicators, and 3D hotspot rings may be fully round. Available manifest radii are 0, 4, 8, 12, and 9999 px; use the tight 4 px radius for the HUD.

## 3D sensory layers

The design-system screen includes four live canvas specimens. Their visual form is semantic, not decorative:

1. **Vestibular Tilt — Vermilion (#E84A27):** an inclined, dynamically deformed surface. The specimen draws a 9 × 9 projected line mesh with wave-like displacement.
2. **Spatial Drift — Teal (#86AFA7):** a warped spatial-coordinate grid. The specimen projects a 7 × 7 grid with a moving lateral warp.
3. **Crowd Density — Amber (#C69A5D):** clustered particles representing environmental density. The specimen projects 42 points with varied sizes and opacity.
4. **Train Flow — Silver (#E8ECEA):** directional trails representing carriage motion. The specimen draws seven moving projected paths, with a brighter central trail.

The canvas code also draws a subtle background perspective grid. Keep each layer's geometry, color, and name mapped together. Do not replace them with generic charts, decorative grids, or unlabelled color blobs.

## HUD and component library

The Stitch manifest provides four reusable component sheets. The design-system page adds workflow, layer-toggle, action/status, and contextual-inspector specimens. Reuse these patterns before inventing HUD components.

### Badge — Feedback

- **Numeric & Status:** compact stage/status treatment; the sheet shows “03 Reconstruct”, “Aligned”, and “Adjust Fit”.
- **Dot:** layer/status indicators paired with the four layer labels.

### Button — Actions

- **Primary:** includes Default (“Reconstruct”), Secondary (“Share”), Destructive (“Emergency Stop”), and Disabled (“Locked”) states.
- **Icon:** compact icon-only close control.
- **With Icon:** pause control with icon and label.
- The design-system specimen also shows **Isolate** and **Reset** controls.

### Card — Containment

- **Elevated (HUD Panel):** selected layer and concise interpretation, e.g. Vestibular Tilt and +14.2°.
- **Action:** sharing preview, visible-layer count, expiry, recipient, and confirmation action.
- **Interactive:** shared recording/location summary with date, place, and duration.

### Tabs — Navigation

- **Horizontal:** “Moments”, “Context”, and “Notes”; the specimen pairs Moments with timestamped entries.

### HUD specimens and 3D controls

- **Actions & Status:** Reconstruct, Isolate, Reset, Emergency Stop; telemetry badges for peak angle, sync lock, and crowd percentage.
- **Workflow:** compact stage strip. The specimen demonstrates Capture, Review, and Build; layout guidance also describes a connected DEV → CAL → 01 → 02 → 03 → 04 → 05 | ARCHIVE header.
- **Layer toggles:** labelled checkbox rows with each layer's matching color. The design-system specimen shows Vestibular Tilt and Spatial Drift; the reconstruction screen exposes all four.
- **Contextual Inspector:** appears when a 3D node or layer is selected so the canvas stays clear by default. It uses a right-side HUD panel, selected-layer heading, short description, More details / Hide details, Isolate, and close/deselect controls.
- **Canvas controls in the Reconstruction screen:** Explain, Focus, Reset camera, Emergency Stop, zoom in/out, temporal navigation, reconstruction intensity, layer checkboxes, and timeline/playback controls. Preserve descriptive accessible labels from the source screen.
- **Archive and review views:** experience filters/search, timestamped Moments, Context and Notes tabs, and note entry. These are screen patterns; the manifest has no separate List component sheet.

The current Stitch component manifest contains **Badge, Button, Card, and Tabs**. It does not contain a List sheet. Do not carry forward the previous manifest's List component or variants.

## Motion and feedback

| Motion | Duration | Timing |
| --- | --- | --- |
| State change | 220 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Surface enter | 240 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Surface exit | 180 ms | cubic-bezier(0.22, 1, 0.36, 1) |

- Spatial motion uses damped interpolation/lerping at a 0.14 per-frame factor for camera orbit, layer isolation, and timeline scrubbing. Avoid snapping or spring bounce.
- Motion is controlled and instrument-like, with no decorative looping or pulsing glows. The design-system specimen's four geometry canvases animate continuously as live projections; this is part of the specimen, not a mandate to add ambient animation to every screen.
- Observed feedback in the design-system screen: color swatches copy their hex value and show a COPIED toast for 1.4 s; the Pulse Damping control moves its demo bar between 33% and 88%; tabs change selected styling; the contextual inspector reveals/hides secondary details. Its workflow-link demo uses a 160 ms page-leave transition.

## Content and implementation rules

- Use calm, factual, technical, non-diagnostic language. Use “sensory recording”, “reconstruction”, “layers”, and “clinician”; do not make diagnostic claims.
- Clinical/review views include the reminder **“Illustrative representation — not a diagnostic scan”**.
- Use sentence case for titles and inspector descriptions. Reserve uppercase Martian Mono for stage badges, layer groups, and compact actions.
- Keep secondary information in the contextual inspector until requested. Preserve the unobstructed central model and clear perimeter controls.
- Keep each layer's geometry, state color, label, and visibility control consistent across views.
- Do not introduce blue/purple neon, ornamental sci-fi grids, pulsing glows, generic dashboard layouts, or long explanatory copy inside the HUD.
- Stitch HTML currently references external Google Fonts, Material Symbols, and Tailwind CDN resources; fonts are not bundled as local files in the export.

## Source and export notes

- Current Stitch project: SENZA (projects/11249724230755823384).
- Current design system: **3D Spatial Sensory — Design System** (assets/canvas_node_node_12727144050750035535).
- Design-system reference screen: **3D — Design System Page** (node_8991355862492956121).
- Original Stitch screen screenshot fields are empty; HTML source is available. Do not represent an HTML-derived rendering as an original Stitch screenshot.
- Existing product-screen HTML exports are preserved as returned by Stitch. Some still contain earlier light-mode token declarations in their embedded configuration. Those declarations are source-screen content and are not authoritative; use this document and the current Design System Page instead.
