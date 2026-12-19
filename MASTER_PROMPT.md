# Master development prompt

Continue **LLM for Math** in csoudaykiran/learning-llm on `llm-for-math`. Begin with [AGENTS.md](AGENTS.md) and [meta/status.json](meta/status.json). Use repository history and verified source as project memory. Do not require the user to repeat earlier conversations.

## Mission

Teach the mathematics behind language models from first principles. Combine the approved light mathematical dashboard direction, the progressive storytelling in the [Atlas walkthrough](docs/atlas/02-player.md) and the concepts in [Number Systems](CURRICULUM.md). Write original explanations, examples, illustrations and narration. Preserve required license notices. Keep third-party branding and promotional credits out of the learning interface.

## Product requirements

- Build a reusable player, interactive Notebook, learning path and assessments. Start with **one complete 1.1 lesson**. Read the exact math notes section before writing. Follow the [source-to-scene map](CURRICULUM.md) and [roadmap](ROADMAP.md). Keep 1.2–1.6 upcoming in the new interface until review.
- Teach through one continuous example. Introduce the problem, demonstrate a failed attempt, construct the solution, show the calculation, compare the outcome and connect it to LLMs. Explain every unfamiliar symbol. Keep exact, approximate, illustrative and measured values clearly distinct.
- Use [design](DESIGN_SYSTEM.md), [teaching](LEARNING_METHODOLOGY.md) and [animation](ANIMATION_SPEC.md) as the detailed requirements. Preserve the user's ability to learn by watching, listening, reading, manipulating values and reasoning independently.
- Give the player one synchronized timeline. Support meaningful animation, original voice guidance, captions, reversible navigation, scene-specific explanations, prediction and repair. Make the Notebook understandable independently of playback.
- Prefer the existing React, TypeScript and Vite stack. Use SVG for precise math. Consider KaTeX, Three.js, React Three Fiber, GSAP or a store only when justified. Free narration first. Do not introduce a paid API or assume a particular vendor stack.
- Keep math, content, time, rendering, interaction, assessment and persistence separate. Follow [architecture](ARCHITECTURE.md). Prevent stale callbacks and inaccessible controls. Preserve local and offline functionality.
- Review inherited prototype code for eventual retirement only after replacement coverage and route checks. Preserve legacy behavior and data. Never deploy, merge, or modify protected project branches as a side effect.

## Delivery

Inspect before editing. Implement the requested scope, test, visually review when applicable, repair defects and record evidence. Update the project records in the same change and verify the GitHub branch. Return the commit, checks, limitations, local commands and next review point. Stop at the agreed review gate. Never report a planned feature as shipped.
