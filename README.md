# TreeHouse

TreeHouse helps someone reach a goal. It asks a few short questions, finds the real bottleneck, forms a council of top experts for that goal, offers a few big-picture options, turns the chosen one into a realistic plan, and lays it out on a calendar.

## Files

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
