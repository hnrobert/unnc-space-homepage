<template>
  <article class="hub-tile hub-reveal">
    <div class="hub-tile__media">
      <img
        :src="asset(src)"
        :alt="alt"
        :width="width"
        :height="height"
        loading="lazy"
        decoding="async"
      />
    </div>
    <div class="hub-tile__body">
      <h3 class="hub-tile__title">{{ label }}</h3>
      <p class="hub-tile__text">{{ text }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  /** Public path without the base, e.g. '/images/x.jpg'. */
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  text: string;
}>();

const asset = usePublicAsset();
</script>
