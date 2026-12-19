# Project context

Build **LLM for Math**, a beginner-first course that lets learners follow a number through a computation, explain why it changed and try a different input. The user will review locally. The lesson follows [the notes section by section](CURRICULUM.md). The redesigned lesson 1.1 pilot is available at `#/atlas/` for review. Keep future work on 1.1 until the user approves expansion.

## Starting points

- Base [main at 9b4f467](https://github.com/csoudaykiran/learning-llm/commit/9b4f4676e8fc22263c88adccb6932d2f7eecc206). Existing React app with Intuition, a numbered prototype and the original course.
- [Research at 62f2e7c](https://github.com/csoudaykiran/learning-llm/commit/62f2e7c8e98abf6151a13c8cabccbeaeda07efc6) supplied the [local Atlas study](docs/atlas/README.md). Its diagrams, scripts and tests describe a proposed implementation. No footage, proprietary artwork or vendor code is included.
- Earlier `review/number-systems-intuition` explored the visual direction. It is not the working branch. The user found its animated charts difficult for beginners to follow.
- The [public reference](https://aiatlas.codefirsttech.ai/#/llm-basics/1) informed the storytelling. The target is functional similarity through independent implementation. Exact vendor technologies remain unknown.
- User-supplied screenshot direction is recorded in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). The original image is not embedded in this repository.

## How to interpret the records

The [status file](meta/status.json) tracks work in progress and points to the next action. Git records file changes, authors and the current commit. A design proposal becomes an approved decision only through explicit user direction. If documentation and code diverge, verify observed behavior and record the discrepancy before continuing. Keep the master prompt stable across ordinary implementation updates.
