/**
 * The hub hides the layer's members / projects / publications / positions
 * sections. Their routes are also excluded from prerender (nuxt.config.ts
 * `nitro.prerender.ignore`); this guard covers client-side navigation so the
 * Nuxt error page shows instead of an empty lab listing.
 */
const HIDDEN = /^\/(members|projects|publications|positions)(\/|$)/;

export default defineNuxtRouteMiddleware((to) => {
  if (HIDDEN.test(to.path)) {
    throw createError({
      statusCode: 404,
      statusMessage: "Not Found",
      fatal: true,
    });
  }
});
