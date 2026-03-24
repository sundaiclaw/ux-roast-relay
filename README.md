# UX Roast Relay

Paste a landing page URL and get an AI-generated teardown with sharp copy, conversion fixes, and weirdly good ideas.

## What it does
UX Roast Relay turns vague "our site feels off" anxiety into a structured, funny, actionable report. The app sends the target URL plus founder context to an OpenRouter free model and renders the markdown response in a clean UI.

## How to Run (from zero)
1. Prerequisites: Node.js 20+, npm, and an OpenRouter API key.
2. `git clone <repo-url>`
3. `cd ux-roast-relay`
4. `npm install`
5. Set env vars:
   - `OPENROUTER_API_KEY=...`
   - `OPENROUTER_BASE_URL=https://openrouter.ai/api/v1`
   - `OPENROUTER_MODEL=<free model>`
6. `npm run dev`
7. Open `http://localhost:8080`

## Limitations / known gaps
- It roasts based on the supplied URL and founder notes, not live screenshot understanding.
- No history or saved reports yet.
- Depends on OpenRouter availability and model quality.
