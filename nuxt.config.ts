// https://nuxt.com/docs/api/configuration/nuxt-config
import { resolve } from "path";

// Set before markuxt's nuxt.config is evaluated
process.env.MARKUXT_ROOT_DIR = process.env.MARKUXT_ROOT_DIR || "src/";

// Public base path, normalised exactly as the layer normalises it (see
// @markuxt/markuxt/nuxt.config.ts): '/' or '/<name>/'. Never written literally —
// the same build serves the apex and the GitHub Pages subpath.
const BASE_PREFIX = (() => {
  const raw = (process.env.NUXT_PUBLIC_BASE_URL || "/").trim();
  if (!raw || raw === "/") return "";
  return "/" + raw.replace(/^\/+/, "").replace(/\/+$/, "");
})();

// Sections the hub does not have. The prerender crawler meets them in two forms:
// un-prefixed when the layer seeds them (`/members/all`) and with the base when it
// follows a link (`/<base>/members`), so test against the path with the base removed.
const HIDDEN_SECTION = /^\/(members|projects|publications|positions)(\/|$)/;
const isHiddenSection = (route: string) =>
  HIDDEN_SECTION.test(
    route.startsWith(BASE_PREFIX + "/")
      ? route.slice(BASE_PREFIX.length)
      : route,
  );

export default defineNuxtConfig({
  // Keep the app source at the repo root so hub-level pages/components
  // (pages/index.vue, components/AppFooter.vue, …) override markuxt's defaults.
  srcDir: ".",

  extends: ["@markuxt/markuxt"],

  // Load styles — the hub theme lives in styles/_theme.css (imported after _tokens.css).
  css: ["~~/styles/main.css"],

  // Register global icon components (outside src/ to avoid Content scanning)
  plugins: ["~~/plugins/icons.ts"],

  // i18n — locales are auto-detected and registered by the markuxt layer
  // (from src/i18n/*.json); the consumer only needs defaultLocale here.
  i18n: {
    defaultLocale: "en",
  },

  // Render 404.html as a real server-rendered error page instead of an empty SPA shell.
  // Without this, Nuxt emits 404.html outside the plugin pipeline: no markup (a blank page
  // without JS), no <title>, the layer's Google Fonts <link> and an un-prefixed favicon —
  // plugins/head-fixups.ts never runs for it.
  experimental: {
    prerenderErrorPages: true,
  },

  // Head — the site icon is the University mark (src/public/images/logo.svg, the
  // square castle device from the brand assets); favicon.png / apple-touch-icon.png
  // are PNG renders of it for browsers and home screens that want a bitmap. Declaring
  // our own `rel="icon"` makes the layer drop its default `/images/logo.png` one.
  // Root-relative icon hrefs are base-prefixed at render time by plugins/head-fixups.ts.
  // `lang` is the document default; the layer layout re-declares it per locale on every
  // page, and the error page (which renders without the layout) keeps this one.
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      link: [
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/images/logo.svg",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "512x512",
          href: "/images/favicon.png",
        },
        { rel: "apple-touch-icon", href: "/images/apple-touch-icon.png" },
      ],
      script: [
        {
          // Scroll-reveal pre-paint pass: hide ONLY the `.hub-reveal` elements that
          // start below the viewport, so the reveal animation has something to reveal
          // without ever hiding on-screen content while JS loads. Never runs under
          // prefers-reduced-motion or without IntersectionObserver. A page that mounts
          // sets `window.__hubReveal` (composables/useHubReveal.ts); if none has after
          // 4 s — hydration failed — everything still pending is shown statically.
          innerHTML:
            '(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver"in window))return;var h=window.innerHeight;' +
            'document.querySelectorAll(".hub-reveal").forEach(function(el){if(el.getBoundingClientRect().top>=h)el.classList.add("hub-reveal--pending")});' +
            'setTimeout(function(){if(!window.__hubReveal)document.querySelectorAll(".hub-reveal--pending").forEach(function(el){el.classList.remove("hub-reveal--pending")})},4000)' +
            "}catch(e){}})()",
          tagPosition: "bodyClose",
        },
      ],
    },
  },

  // Content directory — content lives directly in src/ (not src/content/).
  // Binary assets (images/videos/PDFs) are excluded from the content database
  // by the @markuxt/markuxt layer (content.ignores) so their base64 bytes
  // don't bloat api/_content/cache.*.json past GitHub Pages' 25MiB single-file
  // limit.
  content: {
    sources: {
      content: {
        driver: "fs",
        base: resolve(process.cwd(), "src"),
      },
    },
  },

  // The hub has no members / projects / publications / positions: the layer still
  // registers and seeds those routes, so keep them out of the prerendered output.
  // Client-side navigation to them is 404'd by middleware/sections.global.ts.
  nitro: {
    prerender: {
      ignore: [isHiddenSection],
    },
  },

  // Runtime app config — see node_modules/@markuxt/markuxt/app.config.d.ts for the contract.
  // carousel, researchAreas and members.categories are deliberately absent: the layer Hero
  // and home page are overridden, and the hub has no members.
  appConfig: {
    markuxt: {
      // The University mark — same file as the favicon and the default
      // community mark.
      logo: {
        src: "/images/logo.svg",
      },
      navigation: [
        { to: "/", labelKey: "nav.home" },
        { to: "/#communities", labelKey: "nav.communities" },
        { to: "/about", labelKey: "nav.about" },
        { to: "/news", labelKey: "nav.news" },
      ],
      // No e-mail: the hub's only external contact is the university website.
      contact: {
        externalUrl: "https://www.nottingham.edu.cn",
        externalLabelKey: "footer.universityLink",
      },
      // Page sizes of the section listings; a section not listed here
      // shows everything on one page. Needs markuxt ≥ 0.1.43.
      pagination: {
        news: 10,
      },
    },
  },
});
