# 1 · Evidence and technology choices

[Guide](../../README.md) · [Next — player](02-player.md)

## Scope and sources

This is a behavioral reconstruction of the public beginner player. It covers the course shell, lesson flow and controls. It does not establish the source architecture of the vendor's other products, private services or accounts.

| ID | Source | What it establishes |
| --- | --- | --- |
| A | [Interactive lesson](https://aiatlas.codefirsttech.ai/#/llm-basics/1) | Earlier desktop walkthrough in this project, about 1365 × 936. All eight scenes were visited. Screens, caption changes, buttons and numeric values were observed. |
| B | [Public catalog](https://aiatlas.codefirsttech.ai/) | Describes moving information on narrated diagrams. Text crawl exposes a Google Tag Manager domain iframe and a course outline. This alone does not establish tracking behavior. |
| C | [Publisher's course index](https://aiatlas.codefirsttech.ai/llms.txt) | Hierarchy, individual /learn/ URLs, short descriptions and an advertised full-text export. The index listed 354 lessons during this review. Counts differ across crawls. |
| D | [Lesson text route](https://aiatlas.codefirsttech.ai/learn/llm-basics/) · [full export](https://aiatlas.codefirsttech.ai/llms-full.txt) | Listed in C. Their bodies could not be retrieved in the follow-up review. Do not assume a particular generation strategy. |
| E | [Our manifest](../../package.json) · [our app](../../src/App.tsx) · [our offline bundler](../../offline.mjs) | Direct evidence for the existing LLM Math Lab stack and integration constraints only. |

The connected browser was unavailable for a second live inspection. This record combines the earlier scene walkthrough with a subsequent public documentation check. There was no signed-in test, mobile capture of Atlas, source access, audio-quality evaluation or frame-accurate measurement. The timings in our fixture are authoring proposals.

## Stack assessment

| Layer | Evidence about Atlas | Confidence boundary | Choice for our player |
| --- | --- | --- | --- |
| Navigation | A uses a URL fragment and scene controls. C lists readable URLs. | A fragment is visible. Its suffix meaning and routing library are unverified. | Keep existing hash router. Define explicit lesson and scene IDs ourselves. |
| UI | Coordinated diagram, sidebar, tabs and keyboard controls. | Component-like behavior cannot identify React, Vue, CSS framework or bundler. | Existing React 19, TypeScript, Vite 7 and scoped CSS. |
| Drawing | Isometric blocks, labels, paths, occlusion, gradual reveals. Rotation, pan and zoom instructions are visible. | No reliable identification of WebGL, Canvas, SVG, Three.js or a particular animation library. | SVG with HTML controls for math. Add a rotatable renderer only where depth communicates a relationship. |
| Motion | Timed reveals, moving labels, reversible navigation by scene and playback rates. | A synchronized timeline is a useful model. The underlying scheduler is unknown. | Pure time-to-frame functions driven by requestAnimationFrame. |
| Voice | Voice switch, captions, guided mode and speed menu. | Audio format, synthesis vs recordings, provider and alignment algorithm unknown. | Original recorded audio plus timed cues. Text-first fallback. |
| Content | Catalog, paths, structured scenes and text export. | Shared content schema is plausible. No CMS, file format or database was identified. | Versioned local lesson data with validated references. Generate reading pages from the same content later. |
| Accounts | UI offers email codes and cross-device saving. Consent UI describes device-local progress and theme. | Auth provider, database, endpoints and persistence method unknown. | Guest-first local progress. Defer account sync. |
| Infrastructure | Public website is served over HTTPS. | Hosting, CDN, API language and cloud vendor unknown. Teaching Azure does not establish Azure hosting. | Local Vite and offline build. No deployment required. |

### What would change the assessment?

Accept first-party engineering disclosures, public attribution or license notices, or authorized source from the publisher. Record a link, date, precise claim and evidence for each new finding. Similar appearance, Wappalyzer-style guesses and framework popularity are insufficient evidence of exact implementation. A new review can check keyboard behavior, narrow-screen layout, audio at different speeds and progress after refresh using normal learner controls.

## Why the proposed stack fits

Our published manifest already includes React, React DOM, TypeScript, Vite and Playwright. No backend is needed for a deterministic number-line simulation. SVG allows crisp geometry, selectable labels and exact positions. A 2D isometric illustration can use three polygons per block and a fixed projection. Actual free rotation would justify an optional Three.js camera, mesh, depth sorting and separate projected HTML labels. Avoid introducing that cost before a teaching use case requires it.

Keep the math in pure functions and render from a shared frame. This lets us independently change narration, diagram technology or CSS without rewriting the lesson. Preserve original assets and wording. The reference's brand, artwork, voice and lesson scripts are outside this reconstruction.
