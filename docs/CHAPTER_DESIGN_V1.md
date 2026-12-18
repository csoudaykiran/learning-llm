# Reusable lesson design · review stage

## Correct curriculum nesting

**Chapter → Module → Session → Concept scene**.

Chapter 01 Mathematical Foundations contains Module 01 Number Systems. We are developing only **Session 01 Intuition**, whose six scenes are labeled 1.1–1.6 within that session. The former nine-screen prototype is preserved for comparison, not an approved curriculum.

## Session template

1. Start with an authentic, short question.
2. Explain why the operation matters to a real LLM.
3. Use original animated visuals to move data, not merely fade elements.
4. Explain the numerical input and result in plain language.
5. Put **Play / Pause / Replay / Next step below the animation**.
6. Put a **bidirectional drag-to-scrub timeline below the animation**. Scrubbing pauses playback and updates the rendered scene immediately.
7. Expose only controls that change the displayed mathematics.
8. Add one misconception-oriented reasoning question and a progressively revealed session map.
9. Preserve accessible keyboard focus, reduced-motion preferences, real dimensions and responsive layout.

The current review implementation is documented in [Session Intuition](../chapters/01-mathematical-foundations/01-number-systems/01-intuition/README.md).

## Constraints

The visuals and explanatory writing are original. Reference websites inform scope and desired motion clarity, not copied implementations, branding, artwork or paragraphs. Preserve the preexisting reference license file. Do not treat speculative throughput multipliers as universal hardware benchmarks.

## Quality gate

Do not port remaining sessions until the user reviews Intuition and its animation quality. Before approval, verify production build, browser scrubbing backward and forward, pause/play/replay, small-screen overflow, numerical correctness and controls.
