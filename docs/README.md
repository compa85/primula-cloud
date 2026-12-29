# Primula Cloud docs

The site that explains how the homelab is built. It uses [Fumadocs](https://www.fumadocs.dev) on Next.js and exports to a static site.

## Commands

You need Node 22.15 or later and pnpm.

```bash
pnpm install       # the first time
pnpm dev           # preview at http://localhost:3000
pnpm build         # static site in out/
pnpm start         # serve out/ locally
pnpm types:check   # check the types
pnpm lint          # check the code
```

## Where things are

| Path | What it holds |
| --- | --- |
| `content/docs/` | The pages. One folder per section, with its images next to them |
| `components/mdx/` | The components used in the pages |
| `components/mdx.tsx` | The list of components available in markdown |
| `components/search.tsx` | The search window |
| `source.config.ts` | The options of Fumadocs MDX: plugins, search text, code |
| `lib/source.tsx` | The page collection, the frontmatter fields and the text for LLMs |
| `lib/drawings/` | The generator of isometric drawings, its devices and scenes, and the data of `FlowDiagram` |
| `lib/mdx/` | The figure plugin and the code colors |
| `lib/search-tokenizer.ts` | The English word forms the search knows |
| `styles/` | The design system: tokens, theme, prose, components, drawings |
| `lib/shared.ts` | Name, site address and repo |

## Add a page

1. Create `content/docs/<section>/index.mdx`, or `<section>/<page>.mdx` for an inner page.
2. Fill in the frontmatter: every field is required, and the build stops if one is missing.
3. Add the folder name to `content/docs/meta.json`. The rules are the ones from Fumadocs: [Page Conventions](https://www.fumadocs.dev/docs/next/page-conventions).

```yaml
---
title: Example page
description: One sentence that says what the page covers.
sheet: 01 · Example       # number and name of the page; 01.2 for an inner page
revision: 2026-12         # the month you last checked it
status: production        # production, testing, planned, offline
---
```

The `sheet` number also shows in the menu. `##` headings and figures number themselves.

## Write

All of the [Fumadocs markdown](https://www.fumadocs.dev/docs/next/markdown) works. On top of that:

**Images.** The title in quotes becomes the numbered caption.

```md
![What it shows, for people who cannot see it](./photo.webp "The caption.")
```

**Diagrams.** Write them in Mermaid. They take the style of the site on their own, so leave out `style` and `classDef`. Put the block inside a `Figure` to add the frame and the caption. `accDescr` describes the diagram for people who cannot see it; mind maps do not have it. A diagram with a mistake, or an icon that does not exist, stops the build.

`plate="blueprint"` adds the blue background. Keep it for the drawing that explains the page, one per page at most: all the others stay on paper.

For devices and services, use an [architecture diagram](https://mermaid.js.org/syntax/architecture.html). The letters say which side a wire leaves from and arrives at: `L`, `R`, `T`, `B`. The icons are the ones from [Lucide](https://lucide.dev/icons), with the name used there: the old names do not work.

````mdx
<Figure plate="blueprint" caption="The caption.">

```mermaid
architecture-beta
  accDescr: The user reaches the service, which runs in the cluster.
  group cluster[cluster]
  service user(lucide:user)[user]
  service app(lucide:box)[service] in cluster
  user:R -[https]-> L:app
```

</Figure>
````

For steps and choices, use a [flowchart](https://mermaid.js.org/syntax/flowchart.html). `==>` is a thick line, `-.->` a dashed one, and `class name active` fills the node the page is about. `class` works in flowcharts and state diagrams, not in architecture diagrams.

```mermaid
flowchart LR
  check{Backup running?} -->|no| change[Make the change]
  check -.->|yes| wait[Wait]
  class change active
```

Colors mean the same in every kind of diagram: solid blue is what matters most, a light tint is a heading or something running, red is only for what is critical. In a gantt, `done` is pale, `active` is a tint, `crit` is red and the rest is solid. Keep a gantt with `crit` on paper: red does not show on the blue background.

The other kinds work too: sequence, state, gantt, timeline, git, pie, chart, data and mind map.

**Callouts.** There are five: `note`, `important`, `warning`, `danger`, `todo`. This `Callout` replaces the one from Fumadocs. Its other types (`info`, `warn`…) stop the build, and `title` is ignored.

```mdx
<Callout type="warning">
Restarting the switch interrupts every service.
</Callout>
```

**Status.** `<Status>testing</Status>` writes a status with its square, like the one at the top of the page.

**Drawings.** `IsoScene` for devices, `FlowDiagram` for paths that need positions chosen by hand. For anything else use Mermaid.

```mdx
<Figure plate="blueprint" caption="The caption.">
  <FlowDiagram name="request" />
</Figure>
```

For a new drawing, add a scene to `lib/drawings/scenes.ts` or a flow to `lib/drawings/flows.ts`. The devices of the scenes are in `lib/drawings/devices.ts`. The title of a drawing is also its description, for screen readers and for the text for LLMs.

**External sources.** End the page with `## Further reading` and a list of links: that is where the technical details are.

The repo is public: no passwords, public IP addresses or details that would help someone get in.

## What differs from a new Fumadocs project

Everything else is as [`create-fumadocs-app`](https://www.fumadocs.dev/docs/next) writes it, with the static export template. Each change uses an extension point of the library:

| What | Where | Guide |
| --- | --- | --- |
| Colors, fonts, sharp corners | `styles/`, `app/layout.tsx` | [Theme](https://www.fumadocs.dev/docs/ui/theme) |
| Layout with the bar on top, group labels in the menu | `app/docs/layout.tsx` | [Notebook](https://www.fumadocs.dev/docs/ui/layouts/notebook), [sidebar components](https://www.fumadocs.dev/docs/ui/layouts/docs#sidebar-components) |
| Title block, and its fields in the frontmatter | `components/title-block.tsx`, `lib/source.tsx` | [Schema](https://www.fumadocs.dev/docs/mdx/collections#schema) |
| Sheet number in the menu | `lib/source.tsx` | [Page tree plugins](https://www.fumadocs.dev/docs/headless/source-api/plugins#page-tree) |
| Our own `Callout`, `Figure`, `Status`, `IsoScene`, `FlowDiagram` | `components/mdx/` | [MDX components](https://www.fumadocs.dev/docs/ui/components#mdx-components) |
| `![alt](file "Caption")` becomes a figure | `lib/mdx/remark-figure.ts` | [Plugins](https://www.fumadocs.dev/docs/mdx/mdx), [captions in the search](https://www.fumadocs.dev/docs/headless/mdx/structure) |
| Mermaid drawn at build time by Pele | `components/mdx/mermaid.tsx`, `styles/drawings.css` | [Mermaid](https://www.fumadocs.dev/docs/next/markdown/mermaid#pele), [Pele API](https://pele.run/api), [Pele theming](https://pele.run/theming) |
| Code colors, and the language next to the copy button | `lib/mdx/code-themes.ts`, `components/mdx/code-block.tsx` | [Rehype Code](https://www.fumadocs.dev/docs/headless/mdx/rehype-code), [Code Block](https://www.fumadocs.dev/docs/ui/components/codeblock) |
| The search knows word forms, and lists only pages and headings | `lib/search-tokenizer.ts`, `components/search.tsx` | [Orama](https://www.fumadocs.dev/docs/headless/search/orama), [search UI](https://www.fumadocs.dev/docs/ui/search) |
| Drawings describe themselves in the text for LLMs | `lib/source.tsx` | [`asMarkdown`](https://www.fumadocs.dev/docs/headless/utils/markdown#asmarkdown) |
| Images are not optimized: a static site has no server for it | `next.config.mjs` | [Static export](https://nextjs.org/docs/app/guides/static-exports) |

## Upgrade

1. Read the [upgrade guide](https://www.fumadocs.dev/docs/next/upgrade) of Fumadocs. Keep `fumadocs-core` and `fumadocs-ui` on the same version, and `zbsearch` on the one `fumadocs-core` uses.
2. Run `pnpm types:check`, `pnpm lint` and `pnpm build`.
3. Look at the site in both themes, because a change of style does not stop the build:
   - a Mermaid diagram, after an upgrade of Pele;
   - the menu and "On this page", after an upgrade of Fumadocs: the last rules of `styles/components.css` use its `#nd-` and `#toc-` ids;
   - a code block and the search window.

## Publish

`pnpm build` writes the whole site to `out/`: any static host can serve it. The address is `siteUrl` in `lib/shared.ts`. The host has to serve `/docs` from `docs.html`; if it cannot, set [`trailingSlash`](https://www.fumadocs.dev/docs/next/deploying/static) in `next.config.mjs`.
