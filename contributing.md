![Calagopus Logo](https://calagopus.com/banners/contributing-fullogo.svg)

# Contributing to the Calagopus Website & Docs

This repo holds the Calagopus website and docs, built with [VitePress](https://vitepress.dev) 2.

Small fixes like a typo, a broken link or a missing detail can go straight to a PR. Before you restructure a whole section, open an issue or ask on [Discord](https://discord.gg/uSM8tvTxBV).

> [!WARNING]
> **Found a security vulnerability? Please report it privately.**
>
> Email [security@calagopus.com](mailto:security@calagopus.com) instead of opening a public issue or PR. This goes for the website and for Calagopus itself.
>
> Our PGP key and other ways to report are on the [security page](https://calagopus.com/docs/about/security#reporting-a-vulnerability).

## Setup

You need Node.js 24 and pnpm 11, or newer.

```bash
git clone https://github.com/calagopus/website.git
cd website
pnpm install
pnpm docs:dev
```

Pages are in `web/`, and the site's config, components and theme are in `.vitepress/`.

## AI / LLM Usage

You can use AI for the docs, unlike in the [panel repo](https://github.com/calagopus/panel/blob/main/CONTRIBUTING.md#ai--llm-usage). Check that what it wrote is true and put it in your own words before you open a PR. We'll send back pages that still read like AI, and you should be able to explain what you changed.

## Writing

- Keep it short and write like the pages around it.
- Don't change commands, config values or code blocks while you're only fixing wording.
- Use example data in screenshots, like `user@example.com`, never real accounts, tokens or addresses.
- Put long configs in `web/snippets/` and import them: `<<< @/snippets/reverse-proxies/panel/nginx.conf{nginx}`

### Commands

- Put commands that run together in one block. Split it where the reader has to edit, check or choose something.
- Use `-y` and `--no-pager`, because a prompt swallows the rest of a pasted block.
- Use `sudo` for everything that needs root, including `docker`. Alpine blocks and rootless guides are the exceptions.
- Call binary installs by their full path, like `sudo /usr/local/bin/wings`. Some distributions leave `/usr/local/bin` out of the path `sudo` uses.
- The panel CLI reads `.env` from the current directory, so binary and package installs need `cd /etc/calagopus` first.

### Tabs and Dropdowns

Use tabs when the reader picks one option, like Docker or a binary install. Use a dropdown for things most people can skip, so never for required steps or warnings.

- `::::tabs key:pkg` remembers the choice across pages that use the same key and labels.
- In troubleshooting sections, each problem gets a dropdown titled with its symptom: ``::: details `address already in use` on port `8080` {open}``

When you nest them, the outer block needs more colons than the inner one:

```md
:::::tabs
=== Docker

:::: details Optional steps
::: warning
Something to watch out for.
:::
::::

:::::
```

### Cards

Overview pages link to their subpages with `LinkCards`. Copy the `<script setup>` block from a page like `web/docs/wings/index.md`, keep each field on its own line, and use full paths like `/docs/wings/overview`. Pick `:columns` so the last row is full.

## Pages

Setup guides for one component go in its `next-steps/` folder. Anything shared between components goes in `additional/`.

Add new pages to `.vitepress/data/sidebar.ts`. Name the file after its sidebar entry, and end links to a folder's `index.md` with a `/`.

If you move or rename a page, update the links to it and add the old URL to `.vitepress/lib/redirects.ts`. If you rename a heading, add the old anchor to `.vitepress/data/moved-anchors.ts`. The build fails on links to missing pages, but not on broken `#anchors`.

### Frontmatter

- **`description`**: required, ideally under 170 characters. Put it in quotes if it contains a colon.
- **`title`**: only if the H1 isn't clear enough in a browser tab, like `Admin Settings` for a page titled `Settings`.
- **`prev: false`** and **`next: false`**: `prev` on the first page of a top-level sidebar group, `next` on the last one, and both on pages that aren't in the sidebar.

`pnpm run check-frontmatter` tells you what's missing.

### Generated Pages

These are filled in by the build, so edit the source instead:

| What                        | Edit this                                                                              |
| --------------------------- | -------------------------------------------------------------------------------------- |
| `wings/configuration.md`    | `.vitepress/data/config/wings.ts`                                                      |
| `db-agent/configuration.md` | `.vitepress/data/config/db-agent.ts`                                                   |
| Changelogs in `releases/`   | The GitHub release. Extra notes for the docs go in `.vitepress/data/release-notes.ts`. |

Config options show **Optional** unless you set `required`. Only do that if the software can't run without the option. `pnpm run check-config-docs wings <path to config.yml>` compares the docs with a real config file.

### Comparisons

Pages in `compare/` follow the order of the existing ones. Use `<Yes />` and `<No />` in tables, end the page with `<CompareFaq />`, and put its questions in `.vitepress/data/compare-faqs.ts`. Say where the other project is the better choice.

## Opening a PR

CI runs these checks, so run them first:

```bash
pnpm run lint
pnpm run fmt:check
pnpm run typecheck
pnpm run check-frontmatter
pnpm run docs:build
pnpm run check-worker-routes
pnpm run check-redirects
pnpm exec wrangler deploy --dry-run
```

`pnpm run fmt` and `pnpm run lint:fix` fix most of what the first two report.

Keep each PR to one topic, with a title that says what changed. Use the description for the why, and mention it if you added a dependency or moved a page.
