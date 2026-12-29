<template>
  <div class="layout">
    <!-- Intentional override of the layer's layouts/default.vue: identical except for the skip
         link. It has to be the first element of the document body — before the header — to be
         the first Tab stop; a skip link rendered inside <main> (where a page's own markup
         lives) only comes after the header's controls. Re-sync when the layer layout changes. -->
    <a href="#hub-main" class="hub-skip" @click="focusMain">{{
      t("nav.skipToContent")
    }}</a>
    <AppHeader />
    <main id="hub-main" class="main" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n();

// The native fragment navigation scrolls to <main>; moving the focus there as well makes the
// next Tab land on the first control inside the content instead of back in the header.
const focusMain = () => {
  document.getElementById("hub-main")?.focus({ preventScroll: true });
};

useHead(() => ({
  htmlAttrs: {
    lang: locale.value,
  },
  title: t("site.title"),
  meta: [
    { name: "description", content: t("site.description") },
    { name: "keywords", content: t("site.keywords") },
    { property: "og:title", content: t("site.ogTitle") },
    { property: "og:description", content: t("site.ogDescription") },
    { property: "og:type", content: "website" },
  ],
}));
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main {
  flex: 1;
}
</style>
