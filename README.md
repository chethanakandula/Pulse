# Pulse — AI × Design, distilled weekly.

## Local development

```
npm install
npm run dev       # dev server with hot reload
npm run build     # production build → dist/
npm run preview   # serve the built dist/ locally
```

The pages are still hand-written HTML — Vite only bundles the Amplitude SDK and
serves the pages. Content edits work exactly as before.

## Deploy

1. Push this folder to a GitHub repo
2. Run `npm run build` and publish the generated `dist/` directory
3. GitHub Pages serves `dist/` directly — either commit it to a `gh-pages`
   branch or add a workflow that builds and publishes it on push to `main`
4. Optional: point a custom domain (e.g. `pulse.design`)

Note: there is now a build step (`npm run build`) — publishing the repo root
without building will ship pages whose analytics bundle is missing.

## File structure

```
pulse/
├── index.html              ← Latest issue (homepage)
├── info.html               ← Sources + how we find signal
├── archive.html            ← Archive listing
├── archive/
│   ├── index.html          ← Archive listing
│   ├── 14/index.html       ← Issue #14
│   └── 15/index.html       ← Issue #15
├── src/
│   ├── amplitude.js        ← Amplitude init (loaded by every page)
│   └── home.js             ← Homepage entry: init + Viewed Home Page
├── .env                    ← VITE_AMPLITUDE_API_KEY
├── vite.config.js          ← One entry per HTML page
├── CLAUDE_PROJECT_PROMPT.md ← Paste into Claude Project for weekly automation
└── README.md
```

## Analytics

Amplitude is initialized exactly once per page load in `src/amplitude.js` via
`initAll()` from `@amplitude/unified`, which enables autocapture and Session
Replay. The API key comes from `VITE_AMPLITUDE_API_KEY` in `.env` — a public
ingestion key, inlined into the client bundle at build time.

Adding a page? Register it in `vite.config.js` and include
`<script type="module" src="/src/amplitude.js"></script>` in its `<head>`.

## Weekly workflow

1. **Sunday**: Open your Claude Project, type "write issue 15"
2. **Monday morning**: Review, edit, paste HTML into a new `archive/15/index.html`
3. **Update** `index.html` with the new issue content
4. **Add** a line to `archive/index.html`
5. **Register** the new page in `vite.config.js` and give it the Amplitude
   module tag (see Analytics above)
6. **Push** to GitHub → builds and deploys

## Theme

- **Light mode** (default): Soft Signal — warm off-white, sage green accent
- **Dark mode**: Midnight Lime — near-black, lime green accent
- Toggle in the nav next to the Pulse logo
