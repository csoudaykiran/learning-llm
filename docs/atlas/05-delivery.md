# 5 · Build sequence and review gates

[Guide](../../README.md) · [Lesson](04-storyboard.md)

## Baseline

Check out this branch and branch again for actual implementation. The inherited site remains the Intuition prototype. Files here are design documentation and an executable specification. No Atlas-style UI, narration asset or service is bundled.

```sh
git fetch origin
git switch reverseenginnerd-atlas
node --test docs/atlas/check.test.mjs
```

Use the existing root instructions to run the old prototype. For a quick example from this specification, run the following from the repository root.

```sh
node --input-type=module -e "import {frame} from './docs/atlas/model.mjs'; console.log(frame('round',10300),frame('repair',16000))"
```

Expect a marker halfway between 0.73 and two thirds, followed by a separate read-back result with code 1011. Time values are scene-local milliseconds.

## Build order

1. **Freeze the comparison.** Preserve the existing app and tests. Add an opt-in route. Capture baseline legacy navigation, progress reload and offline demo behavior. Avoid global selectors and shared storage keys.
2. **Start silent.** Use fixture data, validation, a fake clock and the controller. Add scene navigation and narrated text as captions. Prove that a backward seek removes all future answers.
3. **Draw a complete write/read cycle.** Render the target, switches, code table and ruler. Build the rounding gate and repair. Test the arithmetic and the displayed geometry independently.
4. **Record an original voice track.** Align each phrase to its visible effect, then adjust timing at normal and reduced speeds. Do not ship a fixed timer per scene. Empty audio must never prevent navigation.
5. **Add the study rail and Notebook.** Use the same inputs and exact arithmetic. Keep exercises reversible. Finish with a fresh assessment and useful feedback.
6. **Review only 1.1 first.** After review, expand to 1.2 memory budgets, 1.3 rounding sensitivity, 1.4 mixed precision, 1.5 historical pressures and 1.6 compute versus memory bottlenecks. New storytelling needs should determine scene count.

### Existing code touchpoints for a future branch

| Existing location | Future integration decision |
| --- | --- |
| src/App.tsx | Register the opt-in route without editing LegacyApp. |
| src/intuition/IntuitionSession.tsx | Previous fixed-duration implementation to compare against. Avoid letting its timer drive the new route. |
| src/intuition/Figure.tsx and lessons.ts | Compare existing diagrams and calculations. Extract only behavior covered by independent tests. |
| offline.mjs | Currently expects a single JS bundle. Validate any new chunk or audio handling. A caption-only offline fallback must work with networking disabled. |
| tests/check.cjs and tests/ui.mjs | Keep baseline coverage. Add separate clock, browser and geometry tests before changing defaults. |

## Acceptance tests for the future app

| Test | Passing observation |
| --- | --- |
| Clock | At 10,300 ms in round, the moving copy is halfway to 2/3. Pause holds all layers. Resume continues from the same point. |
| Navigation | Jump from repair to patterns. No stale marker, captions, queued audio or revealed answer survives. Restart clears the run, not earned credit. |
| Prediction | Guided mode stops before answer. Incorrect choice compares distances, skip stays ungraded and correct retry earns a single credit. |
| Synchronization | At 0.75×, 1× and 1.5×, cue text, highlights and audio agree. Target less than 150 ms of cue drift under normal playback. |
| Failure | Reject or interrupt audio, switch tabs and return. No doubled voice, runaway timer or blocked navigation. |
| Responsive | Review 375 × 800, 768 × 1024, 1366 × 768 and 1672 × 941. No overlap, horizontal page scrolling or cropped labels. Repeat at 200% zoom. |
| Access | Keyboard-only operation, meaningful focus, accessible number table, reduced motion, captions, high contrast and non-color indicators. |
| Persistence | Reload a paused scene. Handle corrupt storage and a removed scene ID safely. Legacy progress remains byte-for-byte unchanged. |
| Build | Run npm test, npm run build and npm run test:ui after browser setup. Open the offline HTML separately without network. |

### Beginner observation protocol

With permission, ask someone unfamiliar with binary to watch the first run without coaching. Before the reveal ask where the copy should land. Afterward ask them to draw all two-bit patterns, explain why four marks have three gaps and predict what happens to 0.60. Record where they first hesitate, what they thought each symbol meant and whether the feedback helped. Revise the earliest misunderstanding before adding more features.

Only the Node specification tests exist for the new material at this stage. The remaining checks are future acceptance criteria.
