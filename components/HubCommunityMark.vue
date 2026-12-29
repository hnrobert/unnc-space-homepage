<template>
  <span class="hub-mark hub-mark--logo" :style="markStyle" aria-hidden="true">
    <img
      :src="src"
      alt=""
      width="72"
      height="72"
      loading="lazy"
      decoding="async"
      :style="{ padding: `${logo.inset ?? 12}px` }"
    />
  </span>
</template>

<script setup lang="ts">
import type { HubCommunity } from "~/app.config";

const props = defineProps<{ community: HubCommunity }>();
const asset = usePublicAsset();

// A community without a logo of its own is shown with the University mark —
// the same square device the site uses as its own icon. It fills the tile,
// so no inset.
const DEFAULT_LOGO: NonNullable<HubCommunity["logo"]> = {
  light: "/images/logo.svg",
  dark: "/images/logo.svg",
  inset: 0,
};

// Pick the logo variant for the active colour mode (light / dark file pair).
const mode = useHubColorMode();
const logo = computed(() => props.community.logo ?? DEFAULT_LOGO);
const src = computed(() => asset(logo.value[mode.value] ?? logo.value.light));

const markStyle = computed(() => {
  const tile = props.community.tile;
  return {
    "--mark-bg": tile?.bg,
    "--mark-fg": tile?.fg,
  };
});
</script>
