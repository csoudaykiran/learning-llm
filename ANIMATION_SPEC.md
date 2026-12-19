# Animation specification

Use the [scene walkthrough](docs/atlas/02-player.md), [controller transitions](docs/atlas/03-architecture.md), [active scene map](CURRICULUM.md) and [timing example for research only](docs/atlas/lesson.json). The example's durations are provisional. Let the narration determine cue timing. Do not force a fixed number of scenes or a single timer interval.

- Keep actor identities stable. Reveal one operation at a time. Highlight its input, action and output. Show intermediate values and preserve the original for comparison.
- Use one playhead for narration, captions, geometry, counters, timeline, calculations and explanation. With audio use media time. Without it use anchored monotonic time. Never apply playback rate twice.
- Play, pause, resume, restart lesson, replay scene, previous, next, direct scene selection and bidirectional seeking must reconstruct the same state. Freeze on pause. Cancel old media and callbacks on jumps. Do not leak a future answer when seeking backward.
- Support guided and manual progression, captions, voice toggle, fullscreen, keyboard controls and speeds 0.75×, 0.9×, 1×, 1.15×, 1.3× and 1.5×. Offer reset, pan, rotate and zoom for spatial scenes where relevant.
- Provide original spoken explanations in simple English. Read equations naturally. Include complete text alternatives and a silent mode. Allow interaction to enable audio. Pause before prediction reveals.
- Preserve visible controls under the animation, a meaningful static reduced-motion rendering and nonvisual equivalents for values and transformations. Keep clicks and keyboard focus usable at narrow widths.

## Pilot timing limits

The pilot uses browser speech synthesis with phrase-level cues and a monotonic fallback clock. The player waits for a long phrase within a bounded timeout. Pause cancels speech and resume can repeat the current phrase. A seek cannot address individual phonemes. There is no bundled recording. The 6,000 ms prediction in scene four holds before the reveal. A backward seek clears the answer. Manual mode holds at scene boundaries. Reduced motion uses discrete states.
