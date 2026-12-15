# LLM Math Lab

Module 1 introduces the mathematics of large language models (LLMs) through 12 interactive lessons. Start with pricing a coffee order and finish by tracing how a change travels through two functions.

## Run locally

Extract the ZIP and open index.html in a modern browser. The animated SVG player runs offline without installing packages, configuring API keys or downloading a model.

For a reviewer demo with consistent browser storage, open a terminal in the folder containing index.html and run one command.

- Windows — `py -m http.server 8000 --bind 127.0.0.1`
- macOS or Linux — `python3 -m http.server 8000 --bind 127.0.0.1`

Visit http://127.0.0.1:8000/ in Chrome, Edge, Firefox or Safari. Stop with Ctrl+C. Use the same browser and address to resume. Direct file storage varies by browser.

## Two-minute walkthrough

1. Select Numbers and variables from Lessons. Press Play. Each step uses the same clock for the graphic and reading panel. Click a timeline segment to jump or use Prev and Next.
2. Set Cups to 4. The total becomes $12. Moving a slider pauses playback so you can inspect the result.
3. Jump to Inside an LLM (fifth segment). Four example messages now use 12 tokens. These are teaching examples with simplified values.
4. Answer the final check. Refresh to see the saved step and passed count. Restart resets the current input and step while keeping passed checks.
5. Try Conditional probability or Chain rule. On narrow screens the explanation appears below the animation.

## Development

Read meta/status.json first. lessons/basic.js holds examples and formulas. src/player.js coordinates rendering, timing and local storage. src/style.css controls layout. No data is sent to a server. The player is silent and renders live graphics.

Run `node tests/check.js` from the project root for calculation checks. For UI checks run `python -m pip install playwright`, `python -m playwright install chromium`, then `python tests/browser.py`. The workflow in .github/workflows/check.yml runs both suites on pushes and pull requests.
