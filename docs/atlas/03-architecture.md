# 3 · Proposed architecture for an original player

[Walkthrough](02-player.md) · [Guide](../../README.md) · [First lesson](04-storyboard.md)

These are design decisions for LLM Math Lab. They do not describe verified AI Atlas internals.

## One source for every view

```mermaid
flowchart TD
  A["Lesson files"] --> B["Validate IDs and cue order"]
  B --> C["Index scenes by ID"]
  D["Learner input"] --> E["Playback controller"]
  C --> E
  F["Audio or fallback clock"] --> E
  E --> G["Evaluate frame from time and inputs"]
  H["Pure math functions"] --> G
  G --> I["Diagram and measurements"]
  G --> J["Captions and study rail"]
  G --> K["Timeline and controls"]
  E --> L["Progress checkpoints"]
```

### Proposed module boundaries

| Future module | Owns | Must avoid |
| --- | --- | --- |
| CourseShell | Outline, lesson title, search, route and focus return | Starting media independently |
| LessonLoader | Version, stable IDs, defaults, cue validation, next lesson | Rendering arbitrary scripts from content |
| PlayerController | Play, pause, seek, speed, guide choice, audio readiness and scene end | Multiple intervals competing for time |
| MathModel | Available codes, stored values, comparison and distances | Positioning graphics or silently rounding intermediates |
| FrameEvaluator | Scene-local time → current cue, interpolated positions, labels, highlighted actors | Depending on the previous frame |
| Stage | SVG paths, numbers, annotations and highlights | Recalculating answers in DOM callbacks |
| StudyRail | Explanation, changes, scene index and linked terms | A separate copy of the playback position |
| Notebook | Worked example, experiment and learner scratch state | Automatically mutating the guided run |
| ProgressStore | Local versioned checkpoints, preferences and passed checks | Reading or writing legacy keys |

Use `src/atlas/` for future implementation. Start with an explicit opt-in route such as `#/atlas/number-systems/representation/problem`. Keep the existing default route and `#/legacy` intact during review. Invalid or removed scene IDs should open the first valid scene with a short notice. A deep link must reconstruct a complete scene without replaying its predecessors.

## Authoring contract

[lesson.json](lesson.json) is an executable example, not a full production schema. Each scene has a stable ID, teaching role, question, bit count, one explanation, a change summary and ordered cues. Cues use local milliseconds, speech text and named operations. End time is exclusive except that the final frame remains visible. The current fixture supplies provisional durations and no audio.

For production, add localized narration assets with duration and cue timestamps, glossary IDs, actor definitions, labeled routes, optional prediction gates, alternative descriptions and evidence for numerical claims. Require a text fallback. Version the content separately from student progress. Avoid arbitrary expression strings. Register typed operations such as buildGrid, showTarget or snapToNearest with a fixed implementation.

## State transitions

| Event | Required behavior |
| --- | --- |
| OPEN | Validate content, render the first meaningful frame and offer Play. Restore an explicit resume option. |
| PLAY | Start exactly one media source or fallback clock. On blocked audio, offer a deliberate start or silent captions. |
| PAUSE | Freeze audio and logical time. Keep the current frame, text and focus available. |
| SEEK or JUMP | Cancel pending callbacks, increment a run ID, select the destination, reconstruct the frame and align audio. Preserve paused state in our implementation. |
| SPEED | Capture current logical time before changing rate. Apply the rate once. |
| GUIDE OFF | Finish the current scene then hold. Next remains user-controlled. |
| PREDICTION | Stop before revealing the outcome. Wait for a choice or explicit skip. Never label a skip as mastery. |
| END | Hold the final frame. Advance only when guided and no question is waiting. Last scene offers recap instead of wrapping. |
| RESTART | Return to the initial example and cancel outstanding media. Retain earned progress. |
| HIDE or UNMOUNT | Save the checkpoint, pause, stop the frame loop, remove listeners and revoke transient resources. |

## Synchronization

1. Take the current media time in seconds × 1000 as the local playhead when a recording is active. Do not multiply that result by playback rate again.
2. With no recording, use a monotonic anchor. Logical time equals anchor scene time plus elapsed real time multiplied by speed. Re-anchor on play, seek and changes of speed.
3. On each requestAnimationFrame, find the last cue whose start is at or before the playhead. Derive progress within that cue and clamp it to 0–1. Render position, caption and highlights together.
4. On buffering freeze against the media clock. On audio error offer silent continuation from the same point. Reject late callbacks tagged with a previous run ID.
5. Use React state for discrete transitions. Keep high-frequency geometry updates local to the stage. Update screen reader status only at meaningful milestones.

## Motion and drawing

- Use an SVG viewBox and numeric geometry. For a line spanning [a,b], position value x at left + width × (x − a)/(b − a). Guard against b ≤ a. Label off-scale values rather than silently clamping them.
- For a connector, calculate travelled distance as progress × total path length. Place its badge at that distance. Keep the badge upright. Show a receiving highlight only at arrival.
- Preserve actor IDs between scenes. Fade irrelevant elements, reveal newly relevant ones, then show a single moving event. Use stable layer order for grid, paths, actors, badges and annotations.
- For rounding, keep a hollow original marker and a filled stored marker. Space and error must refer to the same axis. Magnify small gaps with a labeled inset instead of exaggerating the distance.
- For dense grids, render a bounded number of sample marks and state the true count separately. At 32 bits never allocate billions of marks.
- If 3D is justified, isolate it behind the same frame interface. Provide reset, keyboard alternatives and an accessible flat equivalent. Don't hijack page scrolling.

## Notebook, progress and accessibility

Use a learner-controlled experiment separate from the guided defaults. A deliberate “Use this example” action copies values. Returning to the guided view restores the exact paused cue. Show the original quantity, available codes, arithmetic and both absolute and relative consequences where meaningful.

Save only on transitions and bounded checkpoints, under a key such as `llm-math-lab:atlas:v1`. Store schema version, lesson ID, scene ID, elapsed time, visited IDs, passed checks and preferences. Validate and clamp when loading. Ignore invalid records, fall back to memory if storage is unavailable, and never overwrite legacy progress. Keep visited, finished viewing and mastered distinct.

Provide button names, focus outlines, visible captions, a transcript, a text table for chart values and a reduced-motion path with discrete snapshots. Ignore global shortcuts while typing or operating sliders. At narrow widths move the course rail into a drawer and study material beneath the stage. Keep transport reachable, preserve reading order and avoid tiny scaled desktop diagrams.

## Content publishing later

Use the same lesson IDs to generate a static index and readable transcripts if publishing becomes desirable. Account sync, analytics, email sign-in, paid tools and hosting are independent future decisions. No network service is needed for the first lesson.
