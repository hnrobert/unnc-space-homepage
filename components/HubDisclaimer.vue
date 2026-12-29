<template>
  <p class="hub-disclaimer" :class="{ 'hub-disclaimer--page': !onBrand }">
    <strong>{{ t("footer.disclaimerTitle") }}</strong>
    {{ t("footer.disclaimer") }}
  </p>
</template>

<script setup lang="ts">
// The permanent disclaimer. `onBrand` (default) sits on the blue footer band;
// `:on-brand="false"` restyles it for a light page surface (About page).
withDefaults(defineProps<{ onBrand?: boolean }>(), { onBrand: true });

const { t } = useI18n();
</script>

<style scoped>
.hub-disclaimer--page {
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-left: 3px solid var(--hub-gold);
  color: var(--color-text);
}

.hub-disclaimer--page strong {
  color: var(--color-primary);
}
</style>
