# DevToolbox

A browser-based developer utility app built with Next.js (App Router), React 19 and TypeScript.

## Included tools
1. **HTML Color Codes** – browse popular named colors, preview and copy HEX values
2. **Online Diff Tool** – LCS-based line diff with added/removed highlighting
3. **HEX to RGB Converter** – RGB, HEX and HSL output with live preview
4. **Online Image Editor** – brightness, contrast, rotate and PNG download
5. **RGB & HEX Color Explorer** – sliders and HEX input with live preview

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Requires Node.js 18.18 or newer.

## Notes
- Everything runs client-side; no backend and no data leaves the browser.
- Styles live in `app/globals.css` (imported by `app/layout.tsx`) and follow the system light/dark theme.
