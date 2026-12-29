<template>
  <section ref="root" class="hub-stats" :aria-label="t('hub.stats.label')">
    <div class="container">
      <dl class="hub-stats__grid">
        <div
          v-for="(stat, i) in stats"
          :key="stat.labelKey"
          class="hub-stats__item hub-reveal"
          :style="{ '--i': i }"
        >
          <dt class="hub-stats__label">
            {{ t(stat.labelKey) }}
            <span v-if="stat.noteKey" class="hub-stats__note">{{
              t(stat.noteKey)
            }}</span>
          </dt>
          <dd class="hub-stats__value">
            <template v-if="stat.kind === 'squares'">
              <span class="hub-stats__squares" aria-hidden="true">
                <i
                  v-for="n in 10"
                  :key="n"
                  :class="{ 'is-on': n <= filled }"
                ></i>
              </span>
              <span class="hub-sr-only">{{
                t(stat.valueKey ?? "hub.stats.graduatesValue")
              }}</span>
            </template>
            <template v-else>
              <span>{{ stat.prefix }}{{ format(shown[i] ?? 0, stat) }}</span>
              <span v-if="stat.suffixKey" class="hub-stats__suffix">{{
                t(stat.suffixKey)
              }}</span>
            </template>
          </dd>
        </div>
      </dl>
      <p class="hub-stats__source">
        <NuxtLink to="/about#sources">{{ t("hub.stats.source") }}</NuxtLink>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
interface HubStat {
  kind: "number" | "squares";
  from: number;
  to: number;
  prefix?: string;
  suffixKey?: string;
  noteKey?: string;
  labelKey: string;
  valueKey?: string;
  /** Rendered as a plain string (years), never grouped. */
  plain?: boolean;
}

// Every figure is traceable to a nottingham.edu.cn page (listed on /about#sources).
const stats: HubStat[] = [
  {
    kind: "number",
    from: 1990,
    to: 2004,
    plain: true,
    labelKey: "hub.stats.founded",
  },
  { kind: "number", from: 120, to: 97, prefix: "#", labelKey: "hub.stats.qs" },
  {
    kind: "number",
    from: 0,
    to: 10000,
    suffixKey: "hub.stats.studentsSuffix",
    labelKey: "hub.stats.students",
  },
  {
    kind: "squares",
    from: 0,
    to: 9,
    labelKey: "hub.stats.graduates",
    valueKey: "hub.stats.graduatesValue",
  },
  { kind: "number", from: 0, to: 160, labelKey: "hub.stats.partners" },
  {
    kind: "number",
    from: 0,
    to: 78,
    suffixKey: "hub.stats.societiesSuffix",
    noteKey: "hub.stats.societiesNote",
    labelKey: "hub.stats.societies",
  },
];

const { t, locale } = useI18n();
const root = ref<HTMLElement | null>(null);

// Server, no-JS and reduced-motion visitors all get the FINAL values; the
// count-up below only rewinds them on the client, once the strip is in view.
const shown = ref<number[]>(stats.map((s) => s.to));
const filled = ref(9);

const format = (n: number, stat: HubStat) =>
  stat.plain
    ? String(n)
    : n.toLocaleString(locale.value === "zh-CN" ? "zh-CN" : "en-US");

onMounted(() => {
  const el = root.value;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!el || reduced || typeof IntersectionObserver === "undefined") return;

  let raf = 0;
  const count = () => {
    const duration = 1400;
    let t0 = -1;
    const tick = (now: number) => {
      // Rewind only once a frame has actually fired: if rAF never runs (a
      // background tab at load, a headless renderer), the final values stay.
      if (t0 < 0) {
        t0 = now;
        shown.value = stats.map((s) => s.from);
        filled.value = 0;
      }
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      shown.value = stats.map((s) =>
        Math.round(s.from + (s.to - s.from) * eased),
      );
      filled.value = Math.min(9, Math.floor((now - t0) / 60));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      count();
    },
    { threshold: 0.3 },
  );
  io.observe(el);
  onBeforeUnmount(() => {
    io.disconnect();
    cancelAnimationFrame(raf);
  });
});
</script>
