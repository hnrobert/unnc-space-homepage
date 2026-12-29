# Contributing

unnc.space is the student-run hub for the University of Nottingham Ningbo China's technology communities. It is built with Nuxt 4 and the [@markuxt/markuxt](https://github.com/markuxt/markuxt) layer: content is Markdown and JSON under `src/`, and code lives at the repository root. Pull requests are welcome — a stale fact, a new news summary or a new community card are all small, self-contained changes.

## Before you start

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm run generate   # static site → .output/public/
```

`nuxt generate` exits 0 even when a route fails to render, so scan the build log for `ERROR`, `WARN`, `request error` or `Cannot`. The only expected warnings are the Browserslist `caniuse-lite` notice, Vite's "A comment" annotation, and Nuxt's `NUXT_B3011` notice about two files named `ProseImg` — that is the intentional `components/content/ProseImg.vue` override replacing the layer's file.

## Directory structure

```bash
src/                  # Nuxt Content root — Markdown and translations only (no code here)
├── i18n/
│   ├── en.json       # English UI strings
│   └── zh-CN.json    # Simplified Chinese UI strings — the same keys as en.json
├── news/             # News articles, English + Chinese variants
│   └── readme.md     # Frontmatter reference (_hidden: true)
└── public/
    ├── images/       # Photographs, community marks, the hub mark
    └── fonts/        # Self-hosted Lora
```

The hub has no members, publications, projects or positions. Those layer sections are hidden: their content directories do not exist, `nuxt.config.ts` keeps their routes out of the prerendered output, and `middleware/sections.global.ts` answers client-side navigation to them with a 404. Do not re-create them.

## News items

Each article is one Markdown file per language in `src/news/`, named `<YYYY-MM-DD>-<slug>.md` and `<YYYY-MM-DD>-<slug>.zh-CN.md`. The Chinese file shares the route of the English one and fields merge per field (current locale → default → other variants), so a partial variant inherits what it omits — but write both files in full.

```yaml
---
title: "UNNC hosts 30-Hour AI Hackathon"   # required
date: "2026-04-03"                         # required — quote it; the index drops items whose date is not a string
tags: ["CPU", "Hackathon", "AI"]           # optional — the card shows the first three
description: "One-sentence card excerpt."  # optional
source: "https://www.nottingham.edu.cn/…"  # the official article this summary is based on
---
```

The body is two or three short paragraphs followed by a `Source: [nottingham.edu.cn](…)` line (`来源：` in Chinese) linking the original. Every item summarises an official UNNC story: quote only facts that appear in the source and do not copy university text verbatim. Images go in `src/public/images/` (JPEG, at most 1600 px wide and 300 KB) and are referenced as `![alt](/images/<file>.jpg){width=<px> height=<px>}`; the site base-prefixes the path and uses the dimensions to keep the layout stable while the image loads. If the original is Chinese-only, say so in the English post.

To hide a file from the listing, add `_hidden: true` to its frontmatter.

## UI strings

All interface text lives in `src/i18n/en.json` and `src/i18n/zh-CN.json` as flat dotted keys. The two files are a contract: every key must exist in both, and the Chinese value must be real Chinese, not an English left-over (proper nouns and technical terms excepted). The layer reads the `site.*`, `nav.*`, `footer.*`, `news.*`, `code.*` and `error.*` keys; the hub's own components read `hub.*`, `communities.*` and `about.*`. Keep UI text in sentence case.

## Adding a community

1. Add one entry to `hub.communities` in `app.config.ts`: `id`, `url`, the six i18n key names, three tags per language, an `accent` pair (light / dark) and either a `logo: { light, dark }` pair (files under `src/public/images/communities/`) or a `monogram` and `tile` colours.
2. Add six keys to **each** locale file: `communities.<id>.short`, `.name`, `.nameEn`, `.nameZh`, `.kind`, `.tagline`.
3. Open a pull request. The card grid, the footer and the About page pick the entry up automatically.

Never use the University's logo or coat of arms as a community mark; if a team has no mark of its own, use a monogram tile.

## Spelling and formatting

New proper nouns and technical terms go into the `cSpell.words` list in `.vscode/settings.json` so the workspace stays free of unknown-word diagnostics. New `.vue`/`.ts` files use 2-space indentation; Markdown, YAML and JSON use 2-space indentation and end with a single newline.

## Deployment

Changes deploy automatically when pushed to the `main` branch: `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages, and `.github/workflows/edgeone.yml` is run manually for the `unnc.space` deployment. After a build, `.output/public` must contain `index.html`, `about/`, `news/` (one directory per article), `images/`, `fonts/`, `_nuxt/`, `_markuxt/`, `404.html` and `200.html` — and no `members/`, `projects/`, `publications/` or `positions/` directories.
