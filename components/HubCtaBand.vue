<template>
  <section class="hub-cta">
    <div class="container">
      <h2 class="hub-title hub-reveal">{{ t("hub.cta.title") }}</h2>
      <p class="hub-reveal" style="--i: 1">{{ t("hub.cta.text") }}</p>
      <div class="hub-cta__actions hub-reveal" style="--i: 2">
        <!-- Home-only component: a native fragment link back up to the section (see HubHero). -->
        <a href="#communities" class="btn btn-primary">{{
          t("hub.cta.primary")
        }}</a>
        <a
          v-if="universityUrl"
          :href="universityUrl"
          class="btn btn-secondary hub-ext"
          target="_blank"
          rel="noopener"
        >
          {{ t("hub.cta.secondary") }}
          <span class="hub-sr-only">{{ t("hub.communities.newTab") }}</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n();
const appConfig = useAppConfig();
const universityUrl = computed(
  () => appConfig.markuxt?.contact?.externalUrl || "",
);
</script>
