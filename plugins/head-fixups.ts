/**
 * Head fix-ups the layer config cannot express:
 *  1. drop the layer's Google Fonts <link>s — Fraunces / DM Sans are not used
 *     here (Lora is self-hosted, CJK uses system fonts), and a render-blocking
 *     stylesheet from fonts.googleapis.com stalls first paint for visitors in
 *     mainland China;
 *  2. prefix root-relative icon hrefs with app.baseURL — the site's own
 *     `/images/logo.svg` favicon would 404 under a sub-path deployment.
 * Runs on the server (SSR / prerender) and on the client.
 */
import { injectHead } from "#app/composables/head";

const FONT_LINK = /^https:\/\/fonts\.g(oogleapis|static)\.com/;

export default defineNuxtPlugin((nuxtApp) => {
  const base = nuxtApp.$config.app.baseURL || "/";
  const prefix = base.endsWith("/") ? base : `${base}/`;
  const head = injectHead(nuxtApp);

  head.hooks?.hook(
    "tags:resolve",
    (ctx: { tags: Array<{ tag: string; props: Record<string, unknown> }> }) => {
      ctx.tags = ctx.tags.filter((tag) => {
        const href = tag.props.href;
        if (tag.tag !== "link" || typeof href !== "string") return true;
        if (FONT_LINK.test(href)) return false;
        // Nuxt's own asset links already carry the base; only the static
        // app.head icon entries are root-relative.
        const rel = tag.props.rel;
        if (
          typeof rel === "string" &&
          /\bicon\b/.test(rel) &&
          href.startsWith("/")
        ) {
          tag.props.href = prefix + href.replace(/^\/+/, "");
        }
        return true;
      });
    },
  );
});
