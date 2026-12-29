<template>
  <section class="hub-hero">
    <div class="hub-hero__media">
      <img
        ref="imgEl"
        :src="asset('/images/campus-sunset-aerial.jpg')"
        :alt="t('hub.hero.photoAlt')"
        width="1600"
        height="900"
        loading="eager"
        fetchpriority="high"
        decoding="async"
      />
    </div>

    <!-- Castle-square grid overlay: an inline SVG pattern that drifts one tile
         per cycle. Stroke colour is the --hub-gold token, so it follows the
         colour mode with no JS. -->
    <svg class="hub-hero__grid" aria-hidden="true" focusable="false">
      <defs>
        <pattern
          id="hub-squares"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <rect x="0.5" y="0.5" width="39" height="39" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hub-squares)" />
    </svg>
    <div class="hub-hero__shade" aria-hidden="true"></div>

    <div class="container">
      <div class="hub-hero__panel">
        <span class="hub-hero__eyebrow">{{ t("hub.hero.eyebrow") }}</span>
        <h1 class="hub-hero__title">{{ t("hub.hero.title") }}</h1>
        <p class="hub-hero__lede">{{ t("hub.hero.lede") }}</p>
        <div class="hub-hero__actions">
          <!-- Home-only component: a native fragment link to the section below (a NuxtLink
               to /#communities would be "the current page" to vue-router and get aria-current). -->
          <a href="#communities" class="btn btn-primary">{{
            t("hub.hero.ctaPrimary")
          }}</a>
          <NuxtLink to="/about" class="btn btn-secondary">{{
            t("hub.hero.ctaSecondary")
          }}</NuxtLink>
        </div>
      </div>
    </div>

    <p class="hub-hero__credit">{{ t("hub.hero.photoCredit") }}</p>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n();
const asset = usePublicAsset();
const imgEl = ref<HTMLImageElement | null>(null);

// Scroll parallax: the photo shifts at most 24 px (min(scrollY, 600) × 0.04) on
// top of its resting scale(1.08). Passive listener → one transform write per
// frame; no layout-affecting property is touched. Off under reduced motion and
// on the stacked mobile layout, where the photo is a plain block.
onMounted(() => {
  const el = imgEl.value;
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;

  const desktop = window.matchMedia("(min-width: 769px)");
  let raf = 0;
  const apply = () => {
    raf = 0;
    if (!desktop.matches) {
      el.style.transform = "";
      return;
    }
    const y = Math.min(window.scrollY, 600) * 0.04;
    el.style.transform = `scale(1.08) translate3d(0, ${y.toFixed(1)}px, 0)`;
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(apply);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  desktop.addEventListener("change", schedule);
  schedule();

  onBeforeUnmount(() => {
    window.removeEventListener("scroll", schedule);
    desktop.removeEventListener("change", schedule);
    cancelAnimationFrame(raf);
  });
});
</script>

<style scoped>
/* Stacked layout: the photo is a block above the full-width panel. */
@media (max-width: 768px) {
  .hub-hero {
    display: block;
    min-height: 0;
    padding-bottom: 0;
  }

  .hub-hero__media {
    position: relative;
    inset: auto;
    width: 100%; /* definite, so max-height crops the 4:5 box instead of shrinking it */
    aspect-ratio: 4 / 5;
    max-height: 440px;
    height: auto;
  }

  .hub-hero__media img {
    object-position: 70% 55%;
    transform: none;
  }

  .hub-hero__grid,
  .hub-hero__shade {
    display: none;
  }

  .hub-hero__panel {
    width: 100%;
    box-shadow: none;
  }

  .hub-hero__credit {
    position: static;
    padding: 0 var(--spacing-lg) var(--spacing-lg);
    color: var(--color-on-brand-muted);
    text-shadow: none;
  }
}
</style>
