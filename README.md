# unnc.space — University of Nottingham Ningbo China

**unnc.space** introduces the University of Nottingham Ningbo China — China's first Sino-foreign cooperative university, founded in 2004 — on one bilingual page, links to the teams, societies and labs whose sites live under the domain, and republishes summaries of the university's own news stories about them. It is built with [Nuxt 4](https://nuxt.com/) and the [@markuxt/markuxt](https://github.com/markuxt/markuxt) layer, and deploys as a static site.

> **Not an official publication.** unnc.space is not an official publication of the University of Nottingham Ningbo China. Each linked site is owned and maintained by its own team; the hub only points the way. University facts are paraphrased from [nottingham.edu.cn](https://www.nottingham.edu.cn) and link back to their sources; photographs are © University of Nottingham Ningbo China and are credited wherever they appear. The University mark (the square castle device from the brand assets) is the site icon and stands in for communities without a mark of their own.

## The communities

| Community                                                      | Site                          | What it is                                                                               |
| -------------------------------------------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------- |
| AIM Robotics                                                   | <https://aim.unnc.space>      | UNNC's RoboMaster team, based in the Faculty of Science and Engineering's Innovation Lab |
| Computer Psycho Union (CPU) · 宁波诺丁汉大学计算机爱好者协会   | <https://cpu.unnc.space>      | Student-led computing society affiliated with the School of Computer Science             |
| Digital Port Technologies Lab · 数字港口技术实验室 (Trent 105) | <https://trent105.unnc.space> | Ningbo Key Laboratory · 宁波市重点实验室                                                 |
| Control System Lab · 控制系统实验室 (CSL)                      | <https://csl.unnc.space>      | Research lab                                                                             |

## How the site is put together

The site extends the markuxt layer and keeps its header, language switcher, colour-mode toggle, news pages and error page. On top of that the hub:

- **replaces the home page** (`pages/index.vue`) with a hero, a sourced numbers strip, the community cards, a short introduction to the university, a "Life at UNNC" section, the latest news and a closing call to action;
- **replaces the footer** (`components/AppFooter.vue`) with a version that carries the disclaimer above, links the communities and credits Nuxt and markuxt;
- **adds an About page** (`pages/about.vue`) with the university facts, an explanation of the portal, and the full credits and source list;
- **adds a site-wide "Skip to content" link** (`layouts/default.vue`, a layout override): it is the first element of the document, so it is the first Tab stop on every page and moves focus to the `<main>` landmark;
- **hides the layer's members, projects, publications and positions sections** — the hub has no people directory or recruitment pages. Their content directories do not exist, `nuxt.config.ts` keeps the routes out of the prerendered output, and `middleware/sections.global.ts` turns client-side navigation to them into a 404;
- **restyles everything through CSS tokens** in `styles/_theme.css` using the University's published palette (Nottingham Blue `#10263B`, Portland Stone `#FAF6EF`, Rebel's Gold `#DEB406`, a deep teal derived from Trent Turquoise for links).
- **overrides the news pages** (`pages/news/index.vue`, `pages/news/[...slug].vue`) for small fixes: the listing's title is an `<h1>` (the layer's `SectionTitle` renders an `<h2>`, so the page had no `h1`), "Related news" is an `h2` under the article's `h1`, and the related-news query merges locale variants — the layer's did not, so each story appeared twice (English and Chinese) — see [Theming & motion](#theming--motion);
- **server-renders the 404 page** (`experimental.prerenderErrorPages` in `nuxt.config.ts`). Nuxt otherwise writes `404.html` as an empty single-page-application shell outside the plugin pipeline — blank without JavaScript, without a `<title>`, and carrying the layer's Google Fonts `<link>` and an un-prefixed favicon. The 404 page still renders without the header and footer (it is the layer's `error.vue`), so it carries no disclaimer;
- **renders markdown images as a plain `<img>`** (`components/content/ProseImg.vue`, an intentional override). The layer renders them through its blur-up `ProgressiveImage`, whose root is a block `<div>`; markdown puts images inside a paragraph, and `<p><div>…</div></p>` is invalid HTML — the browser closes the paragraph before the image, Vue's hydration finds a different tree, logs "Hydration completed but contains mismatches." and re-creates the article body. An `<img>` is valid where markdown puts it (the hub uses plain `<img>` everywhere else, too). A rehype plugin cannot do this from a consumer site: during `nuxt generate` Nuxt Content parses markdown inside the Nitro runtime, where plugins are loaded by bare package name. The proper fix belongs in the layer (`ProseImg` should not render a block element inside a paragraph) — drop the override once it does;

## Project structure

```bash
├── app.config.ts                  # Community list — the single data source for the cards, footer and About page
├── pages/
│   ├── index.vue                  # Home (overrides the layer home page)
│   ├── about.vue                  # /about: the university, the portal, credits and sources
│   └── news/
│       ├── index.vue              # /news listing (intentional override: an <h1> page title)
│       └── [...slug].vue          # Article page (intentional override: locale-merged "Related news", sane heading levels)
├── components/
│   ├── AppFooter.vue              # Footer override (disclaimer box, community links)
│   ├── content/
│   │   └── ProseImg.vue           # Markdown image override: a plain <img> (hydration fix)
│   ├── HubDisclaimer.vue          # The "not an official publication" box (footer + About page)
│   └── Hub*.vue                   # HubHero, HubStats, HubSectionHead, HubCommunityCard,
│                                  # HubCommunityMark, HubLifeTile, HubCtaBand
├── composables/
│   ├── usePublicAsset.ts          # The ONLY way to build an asset URL (base-path safe)
│   ├── useHubReveal.ts            # Scroll-reveal observer (progressive; reduced-motion aware)
│   └── useHubColorMode.ts         # Reactive data-color-mode (light/dark logo choice)
├── layouts/
│   └── default.vue                # Layout override (intentional): adds the site-wide "Skip to content" link
├── middleware/
│   └── sections.global.ts         # 404s client-side navigation to the hidden sections
├── plugins/
│   ├── icons.ts                   # Icon components required by the layer contract
│   └── head-fixups.ts             # Drops the layer's Google Fonts links; base-prefixes icon hrefs
├── styles/
│   ├── _tokens.css                # Self-hosted Lora @font-face, font stacks, spacing, square radii, transitions
│   └── _theme.css                 # Colour tokens (light + dark), layer restyles, hub primitives, keyframes
├── src/                           # Nuxt Content root — Markdown and translations ONLY (no code here)
│   ├── i18n/                      # en.json, zh-CN.json — every key in both files
│   ├── news/                      # <date>-<slug>.md (English) + <date>-<slug>.zh-CN.md (Chinese)
│   └── public/
│       ├── images/                # Photographs, community marks, the hub mark
│       └── fonts/                 # Lora (latin subset, variable weight) — source of the hashed asset
├── nuxt.config.ts                 # Navigation, contact, favicon, reveal pre-paint script, prerender ignores
└── .github/workflows/             # deploy.yml (GitHub Pages), edgeone.yml (EdgeOne Pages)
```

## Theming & motion

**Where to change a colour.** Every colour is a custom property in `styles/_theme.css`, declared twice: once in `:root` (light) and once under `html[data-color-mode='dark']` — the layer sets that attribute before first paint and it out-ranks `:root`, so a dark value is mandatory for anything that changes. Brand roles: `--color-primary` is Nottingham Blue `#10263B` (headings and ink — never black), `--color-bg` Portland Stone `#FAF6EF`, `--color-accent` Rebel's Gold `#DEB406` (decorative, or text on blue only — it is 1.97:1 on white), `--color-secondary` the deep teal `#176F6E` used for links, overlines and the active nav item. `--hub-*` tokens (`--hub-gold`, `--hub-surface-tint`, `--hub-border-strong`, `--hub-section-y`, `--hub-grid-gap`) are read only by hub components. Type, spacing, radii and transitions — the tokens that do not change with the mode — live in `styles/_tokens.css`; radii are 0–2 px on purpose (the brand's square device), and `--radius-full: 2px` is what makes the layer's pills square.

**How layer components are restyled.** The layer's component CSS is scoped and can load _after_ the theme, so every restyle of a layer component (header, language switcher, buttons, `NewsCard`, `SectionTitle`, the news pages) is prefixed with `body` to win on specificity — keep that prefix when editing them. The only files that replace layer files outright are `layouts/default.vue`, `pages/index.vue`, `pages/news/index.vue`, `pages/news/[...slug].vue`, `components/AppFooter.vue` and `components/content/ProseImg.vue` (each marked as an intentional override in a comment at the top); a file with a layer component's name silently replaces it everywhere, so new components are prefixed `Hub`. The layout override exists for one reason: the "Skip to content" link has to be the first element of the document, before the header, to be the first Tab stop — a skip link inside a page's markup renders inside `<main>`, after every header control.

**Motion** is additive and only ever animates `transform` and `opacity`:

- a body-end script in `nuxt.config.ts` marks the `.hub-reveal` elements that start _below_ the viewport as pending (never under `prefers-reduced-motion`); they are hidden only under `html.js`, revealed by `composables/useHubReveal.ts` (one `IntersectionObserver`, staggered through `--i`), and un-hidden statically after four seconds if no page ever mounted — content can never stay invisible;
- the stats strip server-renders its **final** values and counts up once, when it scrolls into view (`HubStats.vue`); it rewinds only on the client and only once a frame has actually fired;
- the hero photo parallaxes by at most 24 px (passive scroll listener → one transform write per frame) and the square-grid overlay drifts one tile per 18 s; both are off under reduced motion;
- cards lift 4 px on hover/focus with the two-tone accent bar sweeping in — pure CSS, neutralised by the reduced-motion rules at the end of `_theme.css`.

**Fonts.** Lora (latin subset, variable 400–700) is self-hosted from `src/public/fonts/` through a _relative_ `@font-face` URL in `_tokens.css`, so Vite emits it next to the entry stylesheet under `_nuxt/` with a hashed name — base-path safe. `plugins/head-fixups.ts` removes the layer's Google Fonts `<link>`s (nothing on the site uses Fraunces or DM Sans, and a render-blocking request to `fonts.googleapis.com` is slow in mainland China) and prefixes the favicon hrefs with the base. Chinese text deliberately uses the system sans stack (PingFang SC / HarmonyOS Sans / Microsoft YaHei); Chinese headings break at punctuation only (`word-break: keep-all`).

**Screenshots.** Headless Chrome has three traps worth knowing when reviewing this site: it never lays a page out narrower than 500 px (`--window-size=390` gives `innerWidth = 500` and a cropped file — load the page in a 390 px same-origin `<iframe>` and crop instead); under its virtual clock a `?lang=` URL on an inner page never finishes hydrating (set the `i18n_locale` cookie instead, which is also the path a returning visitor takes); and its real-time mode does not finish loading images. The layer's language pill is styled by a 140 ms transition that starts on mount, so a capture taken in that window shows it half-coloured.

## Getting started

> **Prerequisites:** Node.js ≥ 24.15 (Nuxt 4.7's minimum on the 24 line) and [pnpm](https://pnpm.io/) 11 (the workflows install pnpm 10, which reads the same `pnpm-workspace.yaml` settings — `allowBuilds` needs pnpm ≥ 10.26).

```bash
pnpm install        # frozen lockfile in CI: pnpm install --frozen-lockfile
pnpm dev            # http://localhost:3000
pnpm run generate   # static site → .output/public/
```

`nuxt generate` exits 0 even when a route fails to render, so after a build scan the log for `ERROR`, `WARN`, `request error` or `Cannot`. The only warnings you should see are the Browserslist `caniuse-lite` notice, Vite's "A comment" annotation, and Nuxt's `NUXT_B3011` notice that two files resolve to the name `ProseImg` — that one is the intentional `components/content/ProseImg.vue` override replacing the layer's file.

## Editing content

### News items

News articles live in `src/news/`, one Markdown file per item in both languages:

```bash
src/news/2026-04-03-30h-ai-hackathon.md         # English (default locale)
src/news/2026-04-03-30h-ai-hackathon.zh-CN.md   # Chinese
```

`<name>.zh-CN.md` shares the route of `<name>.md`. Fields merge per field (current locale → default → other variants), so a partial variant inherits what it omits — but write both files in full. Frontmatter:

```yaml
---
title: "UNNC hosts 30-Hour AI Hackathon" # required
date: "2026-04-03" # required — quote it; the index drops items whose date is not a string
tags: ["CPU", "Hackathon", "AI"] # optional — the card shows the first three
description: "One-sentence card excerpt." # optional
source: "https://www.nottingham.edu.cn/…" # the original article this summary is based on
---
```

The body is two or three short paragraphs followed by a `Source: [nottingham.edu.cn](…)` line (ZH: `来源：`) linking the original. Images go in `src/public/images/` and are referenced as `![alt](/images/<file>.jpg){width=<px> height=<px>}` — the `ProseImg` override base-prefixes the path, and the dimensions keep the layout stable while the image loads. Every item should be a summary of an official UNNC story; quote only facts that appear in the source, and do not copy university text verbatim. `src/news/readme.md` documents the schema and is `_hidden: true`.

### UI strings

All interface text is in `src/i18n/en.json` and `src/i18n/zh-CN.json` as flat dotted keys (`"nav.news": "News"`). The two files are a contract: **every key must exist in both**, and the Chinese file must be real Chinese, not English left-overs. New proper nouns should also be added to the `cSpell.words` list in `.vscode/settings.json`.

### Adding a community

1. Add one entry to `hub.communities` in `app.config.ts`: `id`, `url`, the six i18n key names, three tags per language, an `accent` pair (light / dark) and either a `logo: { light, dark }` pair (files under `src/public/images/communities/`) or a `monogram` and `tile` colours.
2. Add six keys to **each** locale file: `communities.<id>.short`, `.name`, `.nameEn`, `.nameZh`, `.kind`, `.tagline`.
3. Open a pull request. The card grid, the footer and the About page pick the entry up automatically.

Do not use the University's logo or coat of arms as a community mark; if a team has no mark of its own, use a monogram tile.

### Navigation and contact

`appConfig.markuxt` in `nuxt.config.ts` holds the header links (`navigation`, each a `to` + i18n `labelKey`) and `contact.externalUrl` (the university website). There is no e-mail contact by design.

## Credits and sources

### Photographs — © University of Nottingham Ningbo China

Downloaded from nottingham.edu.cn (never hot-linked), resized with sharp, and used here with credit for a non-commercial introduction. Credited as "Photo: University of Nottingham Ningbo China" / "图片：宁波诺丁汉大学" wherever they appear.

| File                                | Shows                                             | Source                                                                                                                                              |
| ----------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `images/campus-sunset-aerial.jpg`   | Campus at sunset (aerial) — home hero             | [Homepage cover](https://www.nottingham.edu.cn/SiteElements/Images/2023-Revamp/Images/Homepage/Home-Traits-Cover-Desktop-1920x1080.jpeg)            |
| `images/campus-daylight-aerial.jpg` | Campus in daylight (aerial) — About UNNC          | [About page](https://www.nottingham.edu.cn/en/About/images/homepage/UNNC-Campus-View-2000x1000.jpg)                                                 |
| `images/students-discussion.jpg`    | Students around a laptop — Life at UNNC           | [Homepage banner](https://www.nottingham.edu.cn/image-library/Homepage-banner/2025-student-discussion-1920x1080.x3d247533.jpg)                      |
| `images/aim-team-2024.jpg`          | AIM Robotics team, RoboMaster 2024 — Life at UNNC | [UNNC news, 8 Oct 2024](https://www.nottingham.edu.cn/image-library/Department-News/Engineering/%E5%90%88%E7%85%A7.x0b841e4e.jpg)                   |
| `images/ningbo-city.jpg`            | Ningbo at night — Life at UNNC                    | [Study at UNNC](https://www.nottingham.edu.cn/image-library/study-new/ningbo-city-1000-666.jpg)                                                     |
| `images/hackathon-2026-group.jpg`   | 30H AI Hackathon group — news                     | [UNNC news, 3 Apr 2026](https://www.nottingham.edu.cn/image-library/Department-News/Engineering/hackathon/UNNC-hackathon-group-photo.x59c2c83f.jpg) |
| `images/ggj-2026-ningbo.jpg`        | Global Game Jam 2026 Ningbo — news                | [UNNC news, 5 Feb 2026](https://www.nottingham.edu.cn/image-library/Department-News/Engineering/2026GGJ1.x43b99d43.jpg)                             |

The photographs were resized with [sharp](https://sharp.pixelplumbing.com/) to at most 1600 px wide (JPEG, quality 74–78, mozjpeg), so every file stays under 300 KB.

### Community marks — owned by their teams

| File                                        | Source                                                                                                                       | Processing                                                                                    |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `images/communities/aim-wordmark-light.png` | [`unnc-aim/aim-style-marp-template`](https://github.com/unnc-aim/aim-style-marp-template) `assets/logo.png` (white wordmark) | trimmed, 480 px wide, palette PNG — shown on a black tile                                     |
| `images/communities/cpu-mark.png`           | [`CompPsyUnion/Decrypting`](https://github.com/CompPsyUnion/Decrypting) `assets/crossover-logo-transparent.png`              | the CPU sticker is the left square of that CPU × AIM banner; cropped and resized to 256 × 256 |

Trent 105 and CSL have no dedicated mark — their sites use the University's castle mark, which the hub must not use — so they get hub-made typographic monogram tiles (`T105`, `CSL`) rendered inline. Any team can supply a `logo: { light, dark }` pair later without code changes.

### Hub mark and font

- `images/logo.png` / `images/apple-touch-icon.png` — an original geometric mark for the hub (Nottingham Blue square, white square outline, Rebel's Gold corner square): the brand's "castle square" device, **not** the University logo.
- `fonts/lora-latin-var.woff2` — [Lora](https://fonts.google.com/specimen/Lora), the brand-sanctioned free serif (the University pairs it with Source Han Serif), SIL Open Font License 1.1, latin subset only, variable weight 400–700, self-hosted. The licence text ships with the repository as `LICENSE-Lora.txt`, as the OFL asks (it is kept out of `src/` on purpose — Nuxt Content would otherwise try to parse it).

### University facts

Every figure on the site comes from one of these pages (read 28 December 2026):

| Fact                                                                                    | Source                                                                                                                                                                         |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Founded 2004; first Sino-foreign cooperative university; three faculties; 70+ countries | [Who we are](https://www.nottingham.edu.cn/en/about/who-we-are.aspx)                                                                                                           |
| QS #97; QS Stars (5 stars in nine categories); ESI top 1%                               | [Facts and accreditations](https://www.nottingham.edu.cn/en/about/facts-and-accreditations.aspx)                                                                               |
| 10,000+ students; 160 exchange partners in 40 countries; 9 in 10 graduates              | [Homepage](https://www.nottingham.edu.cn/en) · [2024/25 Careers and Employability Report](https://www.nottingham.edu.cn/en/careers/2025-careers-report.aspx)                   |
| 78 societies and clubs; 20 student organisations                                        | [University life](https://www.nottingham.edu.cn/en/university-life/home.aspx)                                                                                                  |
| 76 labs across almost 7,000 m²; English-medium teaching                                 | [Faculty of Science and Engineering — About](https://www.nottingham.edu.cn/en/science-engineering/about/home.aspx)                                                             |
| Ningbo: eight million people, 7,000 years of history, two hours from Shanghai           | [Life in Ningbo](https://www.nottingham.edu.cn/en/university-life/life-in-ningbo.aspx)                                                                                         |
| News: AIM at RoboMaster 2024                                                            | [UNNC news, 8 Oct 2024](https://www.nottingham.edu.cn/en/university-life/news/article.aspx?id=eb6bda17-ad8d-462d-97d5-4a9b49f8f2f8&language=en-GB)                             |
| News: 30-Hour AI Hackathon                                                              | [UNNC news, 3 Apr 2026](https://www.nottingham.edu.cn/en/science-engineering/news/article.aspx?id=a80aaa0e-0d11-4298-9275-d8256b2778cc&language=en-GB)                         |
| News: Global Game Jam 2026 Ningbo (Chinese)                                             | [UNNC news, 5 Feb 2026](https://www.nottingham.edu.cn/cn/science-engineering/news/article.aspx?id=ab74599e-5196-4c43-b8b2-b27d7946f754&language=zh)                            |
| News: Hello Festival 2026 (Chinese)                                                     | [Event page](https://www.nottingham.edu.cn/cn/Department-of-Campus-Life/Student-engagement/Hello-Festival-2026/Event.aspx?id=29af7762-22bb-42ef-8ef3-426df9babb72&language=zh) |
| Colours, type and the square device                                                     | [University brand guidelines (PDF)](https://www.nottingham.edu.cn/en/brand/documents/nottingham-brand-book-en-240313.pdf)                                                      |

"University of Nottingham Ningbo China", "宁波诺丁汉大学" and "UNNC" are the University's names; RoboMaster is a competition organised by DJI. They are used here only to refer to their owners.

## Deployment

Both workflows build the site here with `pnpm run generate` and upload `.output/public`.

**GitHub Pages** — `.github/workflows/deploy.yml` runs on every push to `main`. It derives the base path from the repository name and passes it as `NUXT_PUBLIC_BASE_URL` (`/unnc-space-homepage/` for this repo, `/` for a `*.github.io` repo), so the site works at `https://hnrobert.github.io/unnc-space-homepage/`. The repository needs **Settings → Pages → Source: GitHub Actions** enabled once.

**EdgeOne Pages** — `.github/workflows/edgeone.yml` runs manually from the Actions tab (`main` → production, any other branch → preview) and executes `npx edgeone@1 pages deploy .output/public` with the `EDGEONE_API_TOKEN` repository secret; the project name comes from the `EDGEONE_PROJECT_NAME` variable (default: the repository name). Serving the apex `unnc.space` from EdgeOne additionally needs the Pages project and a DNS record — an owner task, not yet configured.

Base-path safety is a property of the code, not of the workflow: the same build must serve `/` and `/unnc-space-homepage/`. Never write a root-relative asset URL by hand — build it with `usePublicAsset()('/images/…')`, keep `url()` in CSS relative, and use `NuxtLink` for internal links. After a build, `.output/public` must contain `index.html`, `about/`, `news/` (one directory per article), `images/`, `fonts/`, `_nuxt/`, `_markuxt/`, `404.html` and `200.html` — and **no** `members/`, `projects/`, `publications/` or `positions/` directories.

## Contributing

Content fixes (a stale fact, a new news summary, a new community) are welcome as pull requests; [CONTRIBUTING.md](CONTRIBUTING.md) explains the news format, the translation contract and how to add a community.

## License

Site code is released under the [Apache-2.0 License](LICENSE). Photographs remain © University of Nottingham Ningbo China; community marks belong to their teams; Lora is licensed under the SIL Open Font License 1.1.
