# Fumadocs

This site is built with [Fumadocs](https://fumadocs.dev) on Next.js. The APIs and conventions of Fumadocs may differ from your training data, so check its docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/next/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/next/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/next/guides/customize-ui.md
- Changing the theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/next/upgrade.md
- Other tasks: https://fumadocs.dev/llms.txt lists every docs page.

## Conventions of this site

- Everything is in English: pages, interface, comments, and the names of files, components and CSS classes.
- Read `README.md` before writing a page: it covers frontmatter, figures, Mermaid diagrams, callouts and drawings.
- Only use the extension points that Fumadocs documents. Do not copy its components into the project and do not override its internal classes.
- The same goes for Pele, which draws the Mermaid diagrams: only the variables and classes listed on https://pele.run/theming.
- If a change moves away from a new Fumadocs project, add it to "What differs from a new Fumadocs project" in `README.md`.
- Colors and measures live in `styles/tokens.css`. Do not write new values in components.
- Write in the first person, with short sentences. For technical details, point to an external source in `## Further reading`.
- The repo is public: do not add secrets, public IP addresses or firewall rules.
- After a change, run `pnpm types:check`, `pnpm lint` and `pnpm build`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
