# TreeHouse

TreeHouse helps someone reach a goal. It asks a few short questions, finds the real bottleneck, forms a council of top experts for that goal, offers a few big-picture options, turns the chosen one into a realistic plan, and lays it out on a calendar.

## Files

- **Instructions come from the protocol engine** ([AeonChiron/protocol-engine](https://github.com/AeonChiron/protocol-engine)). At start the app reads `stages/CONTEXT.md`, each stage's contract, and only the prompts and rules each contract names, live from the engine's `main` branch. `engine-copy.js` is a saved copy used only if GitHub can't be reached; rebuild it with `python3 -I tools/engine_copy.py ../protocol-engine` after engine changes.
- `record.js`: the person's record as engine-style files (`clients/<goal>/CONTEXT.md`, answers, council, plan, `calendar/steps.json`, `log.md`), kept on their device. "My files" downloads or loads them as a .zip.

- `index.html`, `app.js`, `library.js`, `config.js`: the app (plain HTML and JavaScript, no build step). `library.js` holds the built-in expert library.
- `server/`: a small Node server for running the app on its own website. It serves the app and sends AI requests to Claude, ChatGPT or Gemini, so API keys stay on the server.

## Run it on your own computer

Needs Node 20 or newer.

```
cd server
npm install
ANTHROPIC_API_KEY=your-key npm start
```

Then open http://localhost:8787. OpenAI and Gemini are optional: set `OPENAI_API_KEY` or `GEMINI_API_KEY` to turn them on.

Never put API keys in these files or commit them.

## Live site (GitHub Pages)

The repo serves the app as a plain website through GitHub Pages (Settings, Pages, Branch: main, folder: root). A plain website can't keep a secret key, so each visitor connects their own AI key the first time. The key stays in their browser and is sent only to that AI company; they pay for their own use.

- **Connect your own key:** tap Connect and paste a Claude, ChatGPT, Gemini or OpenRouter API key (OpenRouter is one key for many other AIs, such as DeepSeek, Mistral or Llama). It is saved only in your browser.
- **Update button:** it checks this repo's main branch for a newer version, so it only works while the repo is public.

## Put it online with your own key (Render)

`render.yaml` sets up a free Render web service. On Render choose New, then Blueprint, pick this repo, and fill in `ANTHROPIC_API_KEY` and `SITE_PASSWORD`. The password stops strangers from using the site and spending your AI credit. The free plan sleeps after 15 idle minutes, so the first visit after that takes about a minute to wake.
