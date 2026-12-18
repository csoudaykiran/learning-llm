# Session 01 · Intuition

**Chapter:** Mathematical Foundations  
**Module:** Number Systems  
**Session:** 1. Intuition

[Open the interactive session](https://learning-llm-five.vercel.app/#/chapter/01/module/01/session/01-intuition)

## Six concept scenes

| Scene | User question | Animation |
|---|---|---|
| 1.1 What are number systems? | How many patterns fit in four bits? | Values flowing into a finite set of points |
| 1.2 Why formats matter for AI | How much memory do model weights occupy? | One million weights moving into sized storage bars |
| 1.3 Precision-efficiency | Can the stored weight change? | Target 0.73 moves to the nearest representable point |
| 1.4 Different formats in an LLM | Why do different operations need different precision? | Storage → compute → accumulation → update |
| 1.5 Historical development | How did compact AI formats emerge? | Scrubbable milestones |
| 1.6 Hardware's role | Why isn't a smaller format automatically faster? | Native arithmetic and conversion workflow |

## Review criteria

- Playback controls appear **under** the animated display.
- A bidirectional timeline scrubber can advance or reverse any frame without starting playback.
- Buttons Play, Pause, Replay and Next step work alongside the scrubber.
- The learner knows why an operation matters before moving a control.
- Only this Intuition session is active in the redesigned chapter hierarchy.
- The calculation displays clear numerical inputs, outputs and assumptions.
- No borrowed source illustrations, copied prose or copied branding.
- Tests and mobile review must pass; gather user feedback before publishing Session 02.

Math facts: four bits hold 16 patterns, FP32 weights-only storage of one million values is 4 MB, INT8 weights-only is 1 MB; rounding 0.73 onto a grid with 2^b evenly spaced endpoints is a separate *illustrative* encoding, not the actual FP32/BF16 format.
