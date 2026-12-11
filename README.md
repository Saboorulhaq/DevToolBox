# DevToolbox

A fast, minimal collection of browser-based utilities for developers and designers. Every tool runs entirely on the client: no accounts, no backend, and nothing is ever uploaded.

## Features

- **Private by design**: all processing happens in your browser, so your text and files never leave your device.
- **No sign-up, no backend**: just open the app and use it.
- **Clean, responsive UI**: works on desktop and mobile, with automatic light and dark themes that follow your system setting.
- **Collapsible sidebar navigation**: tools are grouped by category and switch instantly without a page reload.
- **One-click copy**: results can be copied to the clipboard, with a fallback for non-secure (HTTP) contexts.
- **Easy to extend**: adding a new tool takes a few lines (see [Adding a tool](#adding-a-tool)).

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- Plain CSS (no UI framework)

## Getting started

### Prerequisites

- Node.js **18.18** or newer
- npm (bundled with Node.js)

### Installation

```bash
git clone https://github.com/<your-username>/devtoolbox.git
cd devtoolbox
npm install
```

### Run in development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the development server         |
| `npm run build` | Create an optimized production build |
| `npm start`     | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

## Project structure

```
app/
├── about/              About page
├── components/
│   └── tools/          One component per tool
├── lib/
│   ├── tools.ts        Tool registry (drives the sidebar and panel header)
│   ├── types.ts        Shared TypeScript types
│   └── color-utils.ts  Shared color helpers
├── globals.css         All styles
├── layout.tsx          Root layout and site metadata
└── page.tsx            Home page (sidebar + active tool panel)
```

## How it works

`app/page.tsx` keeps track of the active tool and renders it in the main panel. The sidebar is generated from the registry in `app/lib/tools.ts`. Each tool is a self-contained client component that receives small callbacks (such as `onCopy`) from the page, so tools stay independent of each other.

## Adding a tool

1. Add the tool's id to the `ToolId` type in `app/lib/types.ts`.
2. Add an entry (id, name, description, icon) to the registry in `app/lib/tools.ts`.
3. Create the component in `app/components/tools/` (a `"use client"` component).
4. Import it in `app/page.tsx` and render it when its id is active.
5. Add any styles to `app/globals.css`.

The sidebar picks up the new entry automatically.

## Deployment

The app is fully static-friendly and deploys anywhere Next.js is supported. The simplest option is [Vercel](https://vercel.com/): import the repository and deploy with the default settings.

## Contributing

Issues and pull requests are welcome. Please run `npm run lint` and `npm run build` before submitting changes.

## License

Distributed under the MIT License. See `LICENSE` for details.
