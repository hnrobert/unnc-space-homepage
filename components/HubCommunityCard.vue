<template>
  <a
    :href="community.url"
    class="hub-card hub-reveal"
    :style="cardStyle"
    target="_blank"
    rel="noopener"
    :aria-label="ariaLabel"
  >
    <HubCommunityMark :community="community" class="hub-card__mark" />
    <div class="hub-card__head">
      <span class="hub-card__eyebrow"
        >{{ t(community.shortKey) }} · {{ t(community.kindKey) }}</span
      >
      <h3 class="hub-card__name">{{ t(community.nameKey) }}</h3>
      <span class="hub-card__name-other">{{ t(otherNameKey) }}</span>
    </div>
    <p class="hub-card__tagline">{{ t(community.taglineKey) }}</p>
    <div class="hub-card__tags">
      <span v-for="tag in tags" :key="tag" class="hub-card__tag">{{
        tag
      }}</span>
    </div>
    <span class="hub-card__cta">
      {{ t("hub.communities.visit") }}
      <span class="hub-card__cta-arrow" aria-hidden="true"></span>
      <span class="hub-card__host">{{ host }}</span>
    </span>
  </a>
</template>

<script setup lang="ts">
import type { HubCommunity } from "~/app.config";

const props = defineProps<{ community: HubCommunity }>();
const { t } = useI18n();
// The GLOBAL locale (useI18n().locale lags under no_prefix on static hosting).
const locale = useActiveLocale();

const isZh = computed(() => locale.value === "zh-CN");
const tags = computed(
  () =>
    props.community.tags[isZh.value ? "zh-CN" : "en"] ??
    props.community.tags.en,
);
// The other-language name as the sub-line. Resolved through explicit keys —
// never by reading $i18n.messages directly, which renders raw keys.
const otherNameKey = computed(() =>
  isZh.value ? props.community.nameEnKey : props.community.nameZhKey,
);
const host = computed(() => new URL(props.community.url).host);
const ariaLabel = computed(
  () =>
    `${t(props.community.nameKey)} — ${t("hub.communities.visit")} ${props.community.url} ${t("hub.communities.newTab")}`,
);

// Two raw custom properties per community; the scoped style resolves the active
// one per colour mode (light by default, dark under html[data-color-mode='dark']).
const cardStyle = computed(() => {
  const c = props.community;
  return {
    "--c-light": c.accent.light,
    "--c-dark": c.accent.dark,
    "--c-alt-light": c.accentAlt?.light ?? c.accent.light,
    "--c-alt-dark": c.accentAlt?.dark ?? c.accent.dark,
  };
});
</script>
