<template>
  <span
    class="hub-mark"
    :class="markClass"
    :style="markStyle"
    aria-hidden="true"
  >
    <img
      v-if="community.logo"
      :src="src"
      alt=""
      width="72"
      height="72"
      loading="lazy"
      decoding="async"
      :style="{ padding: `${community.logo.inset ?? 12}px` }"
    />
    <template v-else>{{ community.monogram }}</template>
  </span>
</template>

<script setup lang="ts">
import type { HubCommunity } from "~/app.config";

const props = defineProps<{ community: HubCommunity }>();
const asset = usePublicAsset();

// Pick the logo variant for the active colour mode (light / dark file pair).
const mode = useHubColorMode();
const src = computed(() => {
  const logo = props.community.logo;
  return logo ? asset(logo[mode.value] ?? logo.light) : "";
});

const markClass = computed(() => ({
  "hub-mark--logo": !!props.community.logo,
  "hub-mark--corner": !props.community.logo && !!props.community.tile?.corner,
  "hub-mark--frame": !props.community.logo && !!props.community.tile?.frame,
}));

const markStyle = computed(() => {
  const tile = props.community.tile;
  return {
    "--mark-bg": tile?.bg,
    "--mark-fg": tile?.fg,
    "--mark-corner": tile?.corner,
    "--mark-frame": tile?.frame,
  };
});
</script>
