# Architecture

React mounts App from src/main.tsx. App manages navigation, level and completion history. Session renders one lesson. Cap owns the editable practice vectors and the fixed GPT-2 panel. Shared controls and charts live in src/components/shared.tsx.

src/math/core.ts provides validated reusable operations. src/math/lessons.ts supplies worked rows, chart numbers and challenge predicates. src/math/failures.ts handles mistakes and gradient descent. src/steps.ts associates each row with a Python example and the previous result used in Picture. Python is displayed as text. The browser calculates with JavaScript.

src/progress.ts validates local storage. The word-map-v2 summary holds the current position, reading level and completed lesson names. Per-session keys store practice state. When no summary exists, valid word-map-v1 completions migrate without losing credit. Preserve lesson names or migrate the saved keys before renaming lessons. Browser data is local to a profile and origin. A new deployment domain starts with separate progress.

Vite outputs dist. offline.mjs also embeds the compiled CSS and JavaScript into dist/demo.html. Keep a single local bundle for this export.


## Number Systems chapter-by-chapter structure (design preview)

`chapters/01-number-systems/` contains chapter documentation and the expansion roadmap. `src/chapters/01-number-systems/content.ts` owns typed numbered session data and pure numerical helpers. `NumberSystemsChapter.tsx` owns the new interactive storyboards, navigation, quiz feedback and separate progress; `chapter.css` scopes its visual style. The default App route opens the new chapter. `#/legacy` retains the existing components, mathematical engine and Mini Transformer without discarding historical progress. The new chapter route is `#/chapter/01/1.1` through `#/chapter/01/1.9`.


### Intuition revision, current entry point

The app now defaults to `src/chapters/01-number-systems/IntuitionSession.tsx` at `#/chapter/01/module/01/session/01-intuition`. Six typed scenes and tested pure calculations live in `intuition.ts`; responsive scoped styling lives in `intuition.css`. Continuous animation is controlled by a shared 0–100 timeline. Scrubbing works in either direction and automatically pauses playback. Play, Pause, Replay and Next step are directly **below** the visual canvas. Historical nine-screen prototype `#/chapter/01/1.1` and full legacy course `#/legacy` are retained. Canonical curriculum docs follow `chapters/01-mathematical-foundations/01-number-systems/01-intuition`.
