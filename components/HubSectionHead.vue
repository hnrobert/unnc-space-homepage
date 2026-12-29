<template>
  <div class="hub-section-head">
    <span class="hub-overline">{{ overline }}</span>
    <h2 class="hub-title">{{ title }}</h2>
    <p v-if="description" class="hub-section-head__desc">{{ description }}</p>
    <div v-if="$slots.default" class="hub-section-head__action">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  overline: string;
  title: string;
  description?: string;
}>();
</script>
