<template>
  <!-- Intentional override of the layer's content/ProseImg.vue (same component name, the
       consumer's components/content/ wins). The layer renders ProgressiveImage, whose root
       is a block <div>; markdown places images inside a paragraph, and <p><div/></p> is
       invalid HTML — the browser closes the <p> before the image, Vue's hydration finds a
       different tree, logs "Hydration completed but contains mismatches." and re-creates
       the article body. An <img> is phrasing content, so it is valid where markdown puts it;
       the hub uses plain <img> everywhere else, too. Give images width/height in Markdown
       (`![alt](src){width=1200 height=900}`) so no space is reserved late. -->
  <img
    :src="refinedSrc"
    :alt="alt"
    :width="width"
    :height="height"
    loading="lazy"
    decoding="async"
    class="hub-prose-img"
  />
</template>

<script setup lang="ts">
const props = defineProps({
  src: { type: String, default: "" },
  alt: { type: String, default: "" },
  width: { type: [String, Number], default: undefined },
  height: { type: [String, Number], default: undefined },
});

const contentId = inject<Ref<string>>("contentId", ref(""));

const config = useRuntimeConfig();

// Same resolution as the layer: co-located content assets relative to the document,
// public paths prefixed with app.baseURL.
const refinedSrc = computed(() => {
  try {
    const resolved = resolveContentImage(props.src, unref(contentId));
    if (!resolved) return "";
    const basePath = (config.app as { baseURL?: string }).baseURL || "";
    if (!basePath || basePath === "/") return resolved;
    return basePath.replace(/\/$/, "") + resolved;
  } catch {
    return props.src || "";
  }
});
</script>
