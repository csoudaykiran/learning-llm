# 2 · What the learner experiences

[Evidence](01-evidence.md) · [Guide](../../README.md) · [Architecture](03-architecture.md)

## Desktop anatomy

Observed reference A. Approximate measurements from one viewport, not vendor CSS constants.

| Area | Observed placement | Responsibility |
| --- | --- | --- |
| Global header | Across the top, about 64 px | Identity, site navigation, appearance and sign-in. |
| Course rail | x ≈ 20–270 | Overall progress, search, collapsible modules, active lesson, durations. |
| Lesson workspace | x ≈ 286–985 | Breadcrumbs and lesson title, scene type and number, metrics, diagram, captions, color key and controls. |
| Study rail | x ≈ 1004–1340 | Explain and Scenes tabs. Current explanation or a selectable scene outline. Previous and next actions also appear here. |
| Diagram | Center of the workspace | Pale background, outlined isometric shapes with shaded faces, short names and secondary labels, small moving badges on angular connectors. |
| Timeline | Below diagram, above transport | Numbered scene stops with type icons and labels. Current stop uses a saturated blue accent. Progress through scenes is distinct from course completion. |

On initial access, a consent banner and promotional overlay could obscure parts of the screen. A prompt requested user interaction for narration. Our player should keep the first example unobstructed and make audio opt-in explicit.

## Eight scene observations

The running example is a question about a cat. The following summarizes observed behavior in original language. Metrics are the values displayed by the tutorial, not a benchmark. They appeared at scene boundaries, sometimes before the diagram finished revealing. They do not prove that real inference was running.

| Scene and role | Visual change | What the learner should infer | In / out tokens · latency · cost |
| --- | --- | --- | --- |
| 1 · Setup | Person and model occupy opposite sides. A text badge advances along a path. The study rail previews destinations. | The learner has sent text, but the model needs numbers. | 0 / 0 · 0 ms · $0.000 |
| 2 · Concept | A yellow tokenizer joins the path. A small table ties pieces to IDs and a pink group of IDs heads toward the model. | The input changes representation. The two sides of the converter carry different data. | 8 / 0 · 2 ms · $0.000 |
| 3 · Concept | The user leaves focus. Purple, blue and orange blocks appear in sequence for embedding, attention and a feed-forward operation. | Processing occurs before an answer appears. This is a conceptual expansion, not an exact network graph. | 8 / 0 · 120 ms · $0.000 |
| 4 · Concept | A probability panel emerges near the model and a pink sampler appears. Candidate bars have unequal lengths. | The distribution and the selected token are separate things. | 8 / 1 · 240 ms · $0.000 |
| 5 · Flow | The selected token is associated with a return path and a growing fragment. | The previous selection changes the context for the next prediction. The animation compresses multiple iterations. | 8 / 64 · 1.9 s · $0.001 |
| 6 · Trade-off | Focus tightens to the model and sampler. Two small distributions compare temperatures 0.2 and 1.2. | A more concentrated distribution gives fewer alternatives a substantial chance. | 8 / 64 · 1.9 s · $0.001 |
| 7 · Flow | The user returns. A decoder and return path complete the journey. A selected piece travels back. | A person can see partial text as generation proceeds. | Same as scene 6 |
| 8 · Problem | Red marks indicate inaccessible data and actions. The study panel summarizes missing capabilities and leads into context. | A standalone model needs additional systems to use current data or perform actions. | Same as scene 6 |

### Reading the visual language

- Prior components retain their shape, label and color even when the camera reframes. New ones emerge gradually. This makes a before-and-after comparison possible.
- A path is different from a message. The path expresses a possible connection, while a moving badge shows an event. A feedback path makes repeated computation visible.
- A table appears close to the operation it explains. The high-level counters stay in the same header region. The legend changes with the data types present.
- The study rail gives short paragraphs, highlighted terms, an emphasized insight or tip and sometimes a compact summary of additions, changes or missing capabilities. Opening the scene index displays navigation and checkmarks.
- A learner can read ahead in the study rail while captions present a smaller piece of the explanation. The caption is not a substitute for the full explanation.
- The first and last scenes have distinct jobs. One supplies goals. The other summarizes and makes the next topic necessary.

## Control audit

| Evidence | Behavior |
| --- | --- |
| Exercised | Clicking a named stop changed the diagram, scene heading, explanatory text and counters. Jumping from a paused scene to another started playback in the observed run. |
| Exercised | Pause changed the transport to Play and overlaid a pause indicator. Restart returned to the first scene. |
| Exercised | The speed menu offered 0.75, 0.9, 1, 1.15, 1.3 and 1.5×. The walkthrough changed to 1.5× and back to 1×. |
| Exercised | Guided mode was toggled and restored. The interface describes automatic narrated advancement. Manual navigation remained possible. |
| Exercised | Switching between Explain and Scenes exposed a summary list in the same rail. |
| Visible or advertised only | Voice, captions, fullscreen, keyboard shortcuts, rail collapse, search, rotation, modified drag for pan, wheel zoom and double-click reset. Cross-device progress was advertised behind sign-in. |
| Not established | Exact easing, scene length, precise audio drift, completion rules, screen reader output, touch gestures and responsive breakpoints. |

## Pitfalls to improve

The token table and displayed totals in the sampled scene were not easy to reconcile. A cropped or partial example should explicitly say how many items are omitted. The visible probability bars likewise need a residual category when showing only part of a distribution. A few transient labels overlapped blocks. In our player, reserve annotation space and make the number shown in every counter reproducible from the visible inputs. Keep the learner's original question visible through the final comparison.
