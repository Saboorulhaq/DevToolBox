
# DevToolbox

A fast, minimal collection of browser-based utilities for developers and designers. Most tools run entirely in the browser, with no accounts. The one exception is the Website Speed Test, which sends the URL you enter to the server so it can fetch the page.

## Features

- **Private by design**: most tools process your text and files on your device and never upload them. The Website Speed Test is the exception: the URL you enter is sent to the server so it can fetch the page.
- **No sign-up**: open the app and start using it.
- **Clean, responsive UI**: works on desktop and mobile, with light and dark themes that follow your system setting.
- **Collapsible sidebar**: tools are grouped by category and switch instantly, without a page reload.
- **One-click copy**: results can be copied to the clipboard, with a fallback for non-secure (HTTP) pages.
- **Easy to extend**: adding a new tool only takes a few steps (see [Adding a tool](#adding-a-tool)).

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- Plain CSS, no UI framework

## Getting started

### Prerequisites

- Node.js **18.18** or newer
- npm (included with Node.js)

### Installation

The app lives in the `devtoolbox` folder of this repository.

```bash
git clone https://github.com/Saboorulhaq/DevToolBox.git
cd DevToolBox/devtoolbox
npm install
```

### Run in development

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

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
DevToolBox/
├── README.md
└── devtoolbox/
    ├── app/
    │   ├── about/              About page
    │   ├── components/
    │   │   └── tools/          One component per tool
    │   ├── lib/
    │   │   ├── tools.ts        Tool registry (drives the sidebar and panel header)
    │   │   ├── types.ts        Shared TypeScript types
    │   │   └── color-utils.ts  Shared color helpers
    │   ├── globals.css         All styles
    │   ├── layout.tsx          Root layout and site metadata
    │   └── page.tsx            Home page (sidebar + active tool panel)
    ├── package.json
    └── next.config.ts
```

## How it works

`app/page.tsx` keeps track of the active tool and renders it in the main panel. The sidebar is generated from the registry in `app/lib/tools.ts`. Each tool is a self-contained client component that receives small callbacks (such as `onCopy`) from the page, so tools stay independent of each other.

## Adding a tool

1. Add the tool's id to the `ToolId` type in `app/lib/types.ts`.
2. Add an entry (id, name, description, icon) to the registry in `app/lib/tools.ts`.
3. Create the component in `app/components/tools/` as a `"use client"` component.
4. Import it in `app/page.tsx` and render it when its id is active.
5. Add any styles to `app/globals.css`.

The sidebar picks up the new entry automatically.

## Deployment

The simplest option is [Vercel](https://vercel.com/). Import the repository, and because the app is inside a subfolder, set **Root Directory** to `devtoolbox` before deploying. Everything else can stay at the defaults.

## Contributing

Issues and pull requests are welcome. Please run `npm run lint` and `npm run build` before submitting changes.

## Site URL (SEO)

Canonical URLs, the sitemap and social tags are built from `NEXT_PUBLIC_SITE_URL`.
Set it to your real domain before deploying, e.g. `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`
(otherwise a placeholder is used, see `app/lib/site.ts`).

## Adding a tool

1. Add the component in `app/components/tools/` and render it in `app/components/ToolRunner.tsx`.
2. Add an entry (with `slug` and `group`) in `app/lib/tools.ts` and its id in `app/lib/types.ts`.
3. Add its how-to guide in `app/lib/guides.ts`.

The page `/tools/webdev/<slug>`, the hover menu, sitemap and search pick it up automatically.

## Privacy Policy and Contact details (dummy values!)

The Privacy Policy and Contact page currently show DUMMY details from
`app/lib/site.ts`: "Jane Example", "Exampleland", `contact@example.com` and
`+1 555 010 0100`. Replace them before going live, either by editing that file or
by setting these in your hosting environment (these take priority):

- `NEXT_PUBLIC_OPERATOR_NAME`: who runs the site
- `NEXT_PUBLIC_OPERATOR_COUNTRY`: their country
- `NEXT_PUBLIC_CONTACT_EMAIL`: public contact email
- `NEXT_PUBLIC_CONTACT_PHONE`: public phone number (set it to an empty value to hide it)

Update `PRIVACY_UPDATED` in `app/lib/legal.ts` whenever the policy text changes.
