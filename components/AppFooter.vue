<template>
  <footer class="hub-footer">
    <div class="container hub-footer__inner">
      <div class="hub-footer__brand">
        <span class="hub-footer__logo-text">{{ t("footer.brand") }}</span>
        <span class="hub-footer__logo-sub">{{ t("footer.university") }}</span>
        <span class="hub-footer__tagline">{{ t("footer.tagline") }}</span>
        <HubDisclaimer />
      </div>

      <div>
        <h2 id="hub-footer-communities" class="hub-footer__heading">
          {{ t("footer.communities") }}
        </h2>
        <nav class="hub-footer__nav" aria-labelledby="hub-footer-communities">
          <a
            v-for="community in communities"
            :key="community.id"
            :href="community.url"
            class="hub-footer__link hub-ext"
            target="_blank"
            rel="noopener"
          >
            {{ t(community.shortKey) }}
            <span class="hub-sr-only">{{ t("hub.communities.newTab") }}</span>
          </a>
        </nav>
      </div>

      <div>
        <h2 id="hub-footer-university" class="hub-footer__heading">
          {{ t("footer.universityHeading") }}
        </h2>
        <nav class="hub-footer__nav" aria-labelledby="hub-footer-university">
          <a
            v-if="universityUrl"
            :href="universityUrl"
            class="hub-footer__link hub-ext"
            target="_blank"
            rel="noopener"
          >
            {{ t("footer.universityLink") }}
            <span class="hub-sr-only">{{ t("hub.communities.newTab") }}</span>
          </a>
          <NuxtLink to="/about#credits" class="hub-footer__link">{{
            t("footer.credits")
          }}</NuxtLink>
        </nav>
      </div>

      <div>
        <h2 id="hub-footer-site" class="hub-footer__heading">
          {{ t("footer.quickLinks") }}
        </h2>
        <nav class="hub-footer__nav" aria-labelledby="hub-footer-site">
          <NuxtLink to="/" class="hub-footer__link">{{
            t("nav.home")
          }}</NuxtLink>
          <NuxtLink to="/about" class="hub-footer__link">{{
            t("nav.about")
          }}</NuxtLink>
          <NuxtLink to="/news" class="hub-footer__link">{{
            t("nav.news")
          }}</NuxtLink>
        </nav>
      </div>
    </div>

    <div class="container hub-footer__bottom">
      <p>© {{ year }} {{ t("footer.copyright") }}</p>
      <p>
        <!-- One sentence per locale with the two project links as slots. -->
        <i18n-t keypath="footer.builtWith" tag="span" scope="global">
          <!-- No whitespace inside the links: the sentence ends right after
               "markuxt", and a stray text node would show as "markuxt ." -->
          <template #nuxt
            ><a href="https://nuxt.com" target="_blank" rel="noopener"
              >Nuxt<span class="hub-sr-only">{{
                t("hub.communities.newTab")
              }}</span></a
            ></template
          >
          <template #markuxt
            ><a
              href="https://github.com/markuxt/markuxt"
              target="_blank"
              rel="noopener"
              >markuxt<span class="hub-sr-only">{{
                t("hub.communities.newTab")
              }}</span></a
            ></template
          >
        </i18n-t>
        ·
        <a
          v-if="universityUrl"
          :href="universityUrl"
          target="_blank"
          rel="noopener"
        >
          {{ t("footer.universityLink") }}
          <span class="hub-sr-only">{{ t("hub.communities.newTab") }}</span>
        </a>
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Intentional override of the layer's AppFooter: same place in the layout
// (every page), but it carries the "not an official publication" disclaimer
// and links the communities. Replaces the layer footer everywhere.
const { t } = useI18n();
const appConfig = useAppConfig();
// useState carries the prerendered value into the client payload, so hydration renders the
// same year as the server HTML (no mismatch on 1 January of the year after the build);
// the value is then refreshed once the footer is mounted.
const year = useState("hub-footer-year", () => new Date().getFullYear());
onMounted(() => {
  year.value = new Date().getFullYear();
});
const communities = computed(() => appConfig.hub?.communities ?? []);
const universityUrl = computed(
  () => appConfig.markuxt?.contact?.externalUrl || "",
);
</script>

<style scoped>
.hub-footer__tagline {
  font-size: 0.875rem;
  color: var(--color-on-brand-muted);
}
</style>
