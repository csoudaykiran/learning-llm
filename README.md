# LLM for Math

**Working branch — `llm-for-math`** · [Start here](AGENTS.md) · [Current status](meta/status.json) · [Next milestone](ROADMAP.md)

**Review lesson 1.1** — after starting Vite, open [the local pilot](http://localhost:5173/#/atlas/) and press Play. If the port differs, append `#/atlas/` to the URL Vite prints. The root URL still serves the previous prototype.

The lesson asks how a finite set of symbols can represent a continuous number line. Predict the four-bit pattern count, compare three ways to place 16 dots, then test 0.10 and 0.87 in the Notebook. Use `#/atlas/symbols` to start at the beginning or `#/atlas/spacing` to jump to the rulers.

## How to build and revise lessons

1. Read the exact requested section of the math notes, stopping at the next heading of the same level. For this pilot use [Number Systems §1.1](https://github.com/RiazML/math-for-llms/blob/master/01-Mathematical-Foundations/01-Number-Systems/notes.md#11-what-are-number-systems). The Atlas walkthrough informs pacing, controls and interactions. The notes determine what to teach.
2. Map each definition, question, calculation, diagram and application to a visible action in [CURRICULUM.md](CURRICULUM.md). Preserve the argument and numerical examples. Label any added illustrations. Do not substitute a different lesson from the research prototype.
3. Turn each step into original narration, synchronized visuals, a readable Notebook explanation and a way to check understanding. Keep the prediction before the reveal. Check mathematical assumptions and distinguish simplified diagrams from actual formats.
4. Compare the implementation against that map, run [verification](TESTING.md), and update status, roadmap and changelog. Wait for user approval before moving beyond 1.1.

### Reviewing the player

 Settings offers a restart, theme and links to the old routes. Narration uses the browser’s English voice, which varies by device. Captions and transcripts are available without audio. No service key is required.

For an offline review, run `npm run build`, open `dist/demo.html` and append `#/atlas/` to the file URL. The first review covers lesson 1.1 only.

## Resume in a new conversation

> Continue https://github.com/csoudaykiran/learning-llm on branch llm-for-math. Read AGENTS.md and meta/status.json first, then continue the next unfinished milestone.

Open the [branch](https://github.com/csoudaykiran/learning-llm/tree/llm-for-math) with repository access. A link by itself identifies the work. Include “continue” to request implementation, or “status” for a read-only update.

| Question | Authoritative record |
| --- | --- |
| What are we building? | [Project context](PROJECT_CONTEXT.md) · [Master prompt](MASTER_PROMPT.md) |
| What did we decide and why? | [Decisions](DECISIONS.md) · [Changes](CHANGELOG.md) |
| What should it look and feel like? | [Design system](DESIGN_SYSTEM.md) · [Teaching](LEARNING_METHODOLOGY.md) |
| What goes in the course? | [Curriculum](CURRICULUM.md) · [Current scene script](src/atlas/content.ts) |
| How should it work? | [Architecture](ARCHITECTURE.md) · [Animation](ANIMATION_SPEC.md) |
| How do we verify it? | [Testing](TESTING.md) · [Progress](meta/status.json) |
| What did we observe in AI Atlas? | [Evidence](docs/atlas/01-evidence.md) · [Walkthrough](docs/atlas/02-player.md) |

## Run the pilot locally

Use Node 22.12+ with npm in the repository root.

```sh
git fetch origin
git switch llm-for-math
git pull --ff-only origin llm-for-math
npm ci
npm run dev
```

Append `#/atlas/` to the local URL printed by Vite. The original course remains at `#/legacy`. [Inherited application notes](docs/baseline/README.md) describe the old version. Historical deployment instructions do not apply to this branch.
