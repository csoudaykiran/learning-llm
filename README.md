# LLM for Math

**Working branch — `llm-for-math`** · [Start here](AGENTS.md) · [Current status](meta/status.json) · [Next milestone](ROADMAP.md)

**Review lesson 1.1** — after starting Vite, open [the local pilot](http://localhost:5173/#/atlas/) and press Play. If the port differs, append `#/atlas/` to the URL Vite prints. The root URL still serves the previous prototype.

Follow a weight of 0.73 from two switches to a four-bit repair. Try a prediction, drag the time slider back and open the Notebook to change the grid. Settings offers a restart, theme and links to the old routes. Narration uses the browser’s English voice, which varies by device. Captions and transcripts are available without audio. No service key is required.

For an offline review, run `npm run build`, open `dist/demo.html` and append `#/atlas/` to the file URL. The first review covers lesson 1.1 only.

## Resume in a new conversation

> Continue https://github.com/csoudaykiran/learning-llm on branch llm-for-math. Read AGENTS.md and meta/status.json first, then continue the next unfinished milestone.

Open the [branch](https://github.com/csoudaykiran/learning-llm/tree/llm-for-math) with repository access. A link by itself identifies the work. Include “continue” to request implementation, or “status” for a read-only update.

| Question | Authoritative record |
| --- | --- |
| What are we building? | [Project context](PROJECT_CONTEXT.md) · [Master prompt](MASTER_PROMPT.md) |
| What did we decide and why? | [Decisions](DECISIONS.md) · [Changes](CHANGELOG.md) |
| What should it look and feel like? | [Design system](DESIGN_SYSTEM.md) · [Teaching](LEARNING_METHODOLOGY.md) |
| What goes in the course? | [Curriculum](CURRICULUM.md) · [Storyboard](docs/atlas/04-storyboard.md) |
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

Open the local URL printed by Vite. The original course remains at `#/legacy`. [Inherited application notes](docs/baseline/README.md) describe the old version. Historical deployment instructions do not apply to this branch.
