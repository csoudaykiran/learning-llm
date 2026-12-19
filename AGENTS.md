# LLM for Math — start here

Repository `csoudaykiran/learning-llm`. Work on `llm-for-math`. Use the latest explicit user direction together with this record. No past conversation is required.

## At the beginning of a task

1. Confirm the repository and branch. Read the latest remote head, check local changes and compare recent commits with [status](meta/status.json). Preserve unrelated edits. Never assume the default branch is the working branch.
2. Read [project context](PROJECT_CONTEXT.md), [master prompt](MASTER_PROMPT.md), [decisions](DECISIONS.md), [roadmap](ROADMAP.md) and the newest [changelog](CHANGELOG.md) entries. Follow the status reading list for design, teaching, curriculum, architecture, animation and testing.
3. For lesson changes follow the [source workflow](README.md) and read the requested source section first. For player work read the local [Atlas guide](docs/atlas/README.md), including the example and tests. Inspect the actual source before editing. Distinguish historical prototypes, research fixtures and implemented application behavior.
4. If asked to continue, start with the current unfinished milestone and its acceptance criteria. If asked only for information, answer without changing code. Reconcile discrepancies with the Git history and tests. Do not infer approval from a passing build.
5. State the current milestone and the planned change briefly. Keep approved work intact. Ask only about material unresolved choices.

## Boundaries

- Use this branch for changes. No direct writes to main, research or old review branches. No merges, deployments, paid services or changes to the legacy experience without explicit authorization.
- Keep `vercel.json` Git deployments disabled. Respect the 1.1 review gate. No expansion beyond Intuition without user approval.
- Treat files in docs/baseline, old chapter folders and pre-existing docs as historical context. Root project records and the latest user instructions govern current work.

## At the end of a task that changes the project

1. Run relevant checks from [TESTING.md](TESTING.md). Use actual results. Record failures, unavailable checks, limitations and exact reproduction steps.
2. Update `meta/status.json`, `ROADMAP.md` and `CHANGELOG.md` alongside the change. Update affected specifications and append consequential decisions with their rationale. Record explicit approval, its scope and date when it occurs.
3. Leave one precise next action and a stopping condition. Keep history in Git. Read HEAD from Git instead of inserting a self-referential commit ID into the status file.
4. Run `node tools/check-memory.mjs`. Review the diff, commit and push authorized changes to this branch. Verify the remote SHA, check CI where available and report remaining gaps. Do not store credentials or personal chat transcripts.
