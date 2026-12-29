/**
 * Progressive scroll-reveal. Content is visible by default; the body-end script
 * in nuxt.config.ts (app.head) marks only below-the-fold `.hub-reveal` elements
 * as `.hub-reveal--pending` (hidden under html.js, see styles/_theme.css), and
 * this composable reveals them when they intersect the viewport — once per
 * element, staggered through the `--i` custom property set in the markup.
 *
 * No-ops under prefers-reduced-motion or without IntersectionObserver (nothing
 * is marked pending in either case; anything left pending is shown statically).
 * The same script un-hides every pending element after a short while unless a
 * page reported in here, so content can never stay hidden if hydration fails.
 */
export function useHubReveal(root: Ref<HTMLElement | null>) {
  onMounted(() => {
    const scope = root.value;
    if (!scope) return;
    // Hydration happened: tell the body-end script its safety net is not needed.
    (window as unknown as { __hubReveal?: boolean }).__hubReveal = true;
    const pending = scope.querySelectorAll<HTMLElement>(".hub-reveal--pending");
    if (!pending.length) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      pending.forEach((el) => el.classList.remove("hub-reveal--pending"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((el) => io.observe(el));
    onBeforeUnmount(() => io.disconnect());
  });
}
