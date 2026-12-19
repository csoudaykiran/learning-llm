# Architecture

## Existing application

[src/main.tsx](src/main.tsx) mounts [App](src/App.tsx). The default Intuition view lives under src/chapters/01-number-systems. The older numbered route and `#/legacy` remain present. Existing [package scripts](package.json) use React, TypeScript, Vite and Playwright. [offline.mjs](offline.mjs) expects a single bundle. Existing behavior is inherited and distinct from the proposed design.

## Target architecture

Use the [detailed module and event contract](docs/atlas/03-architecture.md). Start with an opt-in route under `#/atlas/` in the working branch. Proposed source location is `src/atlas/`. A route may be promoted after review.

| Boundary | Responsibility |
| --- | --- |
| Content | Versioned lessons, stable IDs, actors, ordered cues, original narration and explanations. |
| Math | Pure validated calculations with exact intermediate data and display formatting kept separate. |
| Controller | One media clock, fallback time, navigation, speed, gates, play and pause. |
| Frame evaluator | Reconstruct a complete view from scene, time and inputs. No previous frame required. |
| Components | Course shell, stage, transport, study rail, Notebook and assessments consume shared state. |
| Persistence | Versioned local checkpoints with recovery from invalid data. Keep legacy keys isolated. |

The [sample model](docs/atlas/model.mjs) is a Node reference using file reads. Do not import it directly into a browser bundle. Port its pure logic and validate parity against the fixture. Verify offline behavior before changing bundling. Keep accounts, analytics and hosting outside the initial milestone.

## Pilot implementation

The opt-in `#/atlas/` route renders [Atlas](src/atlas/Atlas.tsx). A trailing scene ID such as `#/atlas/spacing` opens a particular scene. The generic route resumes a local checkpoint. [Content](src/atlas/content.ts) defines section-specific cues independently of the research fixture. [Math](src/atlas/math.ts) provides three normalized rulers and nearest-mark calculations. [Player](src/atlas/usePlayer.ts) drives [SVG](src/atlas/Stage.tsx), [study and checks](src/atlas/Study.tsx) and [Notebook](src/atlas/Notebook.tsx). Progress uses `llm-for-math:atlas:v2`. Notebook experiments remain in memory while the pilot is mounted.
