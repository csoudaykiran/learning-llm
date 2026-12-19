# LLM for Math changes

## 2026-12-19 · M2 source-based revision

The first review identified that the pilot had followed an illustrative storyboard in place of the requested section. Rebuilt the script, animation, Notebook and assessment using [the 1.1 source map](CURRICULUM.md). The README and startup instructions now require section mapping for future work. Old pilot progress stays separate from the new lesson.

Run the [local steps](README.md) and start at `#/atlas/symbols`. Memory, fixture, numerical and build checks passed locally. [Browser tests](https://github.com/csoudaykiran/learning-llm/actions/runs/50483319786) passed including offline playback entry. Reviewed the spacing scene on desktop and phone. The zoom highlight received a final geometry correction. Device voice, assistive technology and learner feedback remain open. Keep later lessons gated.

## 2026-12-19 · M1

Added the isolated 1.1 pilot at `#/atlas/`. Follow a weight of 0.73 through six scenes, predict its stored value, compare memory costs and experiment in the Notebook. The quick check uses a new value. Legacy routes remain unchanged.

Local checks covered the project records, fixture, math and build. [Browser checks](https://github.com/csoudaykiran/learning-llm/actions/runs/50481796269) passed on the initial pilot. Reviewed desktop and mobile opening screenshots. Follow-up edits add a gated transcript and clarify the switch animation. Speech uses device voices and still needs a listening check. M2 awaits learner feedback before any additional lesson work.

## 2026-12-19 · M0

Created llm-for-math from main. Added the startup procedure, master brief, decision log, design, curriculum, technical and testing specifications, machine-readable status and consistency check. Included the Atlas research snapshot and executable example. Kept old project records in docs/baseline. Disabled automatic Vercel Git deployments on this branch. Application code and legacy data remain unchanged.

[Inherited changelog](docs/baseline/CHANGELOG.md)

Local verification passed for the memory checker, six research tests, existing application tests and production build. Browser checks run separately in GitHub Actions.
