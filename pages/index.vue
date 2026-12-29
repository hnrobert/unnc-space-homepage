<template>
  <div ref="root" class="hub-page">
    <!-- Secondary in-page jump (the site-wide "Skip to content" link lives in the layout and is
         the first Tab stop). A native fragment link: on this page vue-router treats
         /#communities as the home route itself and would stamp aria-current="page" on it. -->
    <a href="#communities" class="hub-skip">{{ t("hub.hero.skip") }}</a>

    <HubHero />

    <HubStats />

    <section id="communities" class="hub-section">
      <div class="container">
        <div class="hub-reveal">
          <HubSectionHead
            :overline="t('hub.communities.overline')"
            :title="communityTitle"
            :description="t('hub.communities.description')"
          />
        </div>
        <div class="hub-communities">
          <HubCommunityCard
            v-for="(community, i) in communities"
            :key="community.id"
            :community="community"
            :style="{ '--i': i % 2 }"
          />
        </div>
      </div>
    </section>

    <section id="about-unnc" class="hub-section hub-section--tint">
      <div class="container hub-two-col">
        <figure class="hub-two-col__media hub-reveal">
          <img
            :src="asset('/images/campus-daylight-aerial.jpg')"
            :alt="t('hub.about.photoAlt')"
            width="1600"
            height="800"
            loading="lazy"
            decoding="async"
          />
          <figcaption class="hub-credit">
            {{ t("hub.about.photoCredit") }}
          </figcaption>
        </figure>
        <div class="hub-two-col__text hub-reveal" style="--i: 1">
          <span class="hub-overline">{{ t("hub.about.overline") }}</span>
          <h2 class="hub-title">{{ t("hub.about.title") }}</h2>
          <p class="hub-lede">{{ t("hub.about.p1") }}</p>
          <p>{{ t("hub.about.p2") }}</p>
          <dl class="hub-facts">
            <div>
              <dt>{{ t("hub.about.factQsValue") }}</dt>
              <dd>{{ t("hub.about.factQs") }}</dd>
            </div>
            <div>
              <dt>{{ t("hub.about.factStarsValue") }}</dt>
              <dd>{{ t("hub.about.factStars") }}</dd>
            </div>
            <div>
              <dt>{{ t("hub.about.factEsiValue") }}</dt>
              <dd>{{ t("hub.about.factEsi") }}</dd>
            </div>
          </dl>
          <p class="hub-source">
            {{ t("hub.about.source") }} ·
            <NuxtLink to="/about" class="hub-link">{{
              t("hub.about.more")
            }}</NuxtLink>
          </p>
        </div>
      </div>
    </section>

    <section id="life" class="hub-section">
      <div class="container">
        <div class="hub-reveal">
          <HubSectionHead
            :overline="t('hub.life.overline')"
            :title="t('hub.life.title')"
          />
        </div>
        <div class="hub-tiles">
          <HubLifeTile
            v-for="(tile, i) in tiles"
            :key="tile.alt"
            v-bind="tile"
            :style="{ '--i': i }"
          />
        </div>
        <p class="hub-source">{{ t("hub.life.photoCredit") }}</p>
      </div>
    </section>

    <section id="news" class="hub-section hub-section--tint">
      <div class="container">
        <div class="hub-reveal">
          <HubSectionHead
            :overline="t('hub.news.overline')"
            :title="t('hub.news.title')"
            :description="t('hub.news.description')"
          />
        </div>
        <div v-if="latestNews.length" class="hub-news-grid">
          <NewsCard
            v-for="(item, i) in latestNews"
            :key="item._path"
            :news="item"
            class="hub-reveal"
            :style="{ '--i': i }"
          />
        </div>
        <NuxtLink to="/news" class="hub-link hub-reveal">{{
          t("hub.news.all")
        }}</NuxtLink>
      </div>
    </section>

    <HubCtaBand />
  </div>
</template>

<script setup lang="ts">
// Overrides the layer home page; the layer layout still wraps it with the
// header, footer override and colour-mode/i18n scripts.
const { t } = useI18n();
const asset = usePublicAsset();
const appConfig = useAppConfig();
const communities = computed(() => appConfig.hub?.communities ?? []);

const root = ref<HTMLElement | null>(null);
useHubReveal(root);

// Life at UNNC tiles — a computed so the copy follows a client-side locale switch.
const tiles = computed(() =>
  [
    {
      src: "/images/students-discussion.jpg",
      width: 1200,
      height: 675,
      label: "hub.life.tile1Label",
      text: "hub.life.tile1Text",
      alt: "hub.life.photo1Alt",
    },
    {
      src: "/images/aim-team-2024.jpg",
      width: 1600,
      height: 1069,
      label: "hub.life.tile2Label",
      text: "hub.life.tile2Text",
      alt: "hub.life.photo2Alt",
    },
    {
      src: "/images/ningbo-city.jpg",
      width: 1000,
      height: 666,
      label: "hub.life.tile3Label",
      text: "hub.life.tile3Text",
      alt: "hub.life.photo3Alt",
    },
  ].map((tile) => ({
    ...tile,
    label: t(tile.label),
    text: t(tile.text),
    alt: t(tile.alt),
  })),
);

// Same locale-merged query as the layer pages, but WITHOUT a limit before the
// merge: a limit would count each article twice (en + zh-CN files) and only
// two of the four stories would reach the grid.
const locale = useActiveLocale();
const defaultLocale = useDefaultLocale();
const localeOrder = useLocaleOrder();

// The communities heading is just the list of them — no slogan — and follows
// the active locale's list style ("A, B, C and D" / "A、B、C和D").
const communityTitle = computed(() =>
  new Intl.ListFormat(locale.value, {
    style: "long",
    type: "conjunction",
  }).format(communities.value.map((community) => t(community.shortKey))),
);
const { data: news } = await useAsyncData(
  () => `hub-news-${locale.value}`,
  async () => {
    const docs = await queryContent("/news")
      .where({ _hidden: { $ne: true } })
      .sort({ date: -1 })
      .where({ _extension: "md" })
      .find();
    const merged = mergeByPath(
      docs,
      locale.value,
      defaultLocale,
      localeOrder.value,
    );
    return merged.filter((item) => typeof item.date === "string").slice(0, 4);
  },
  { watch: [locale] },
);
const latestNews = computed(() => news.value ?? []);

useHead(computed(() => ({ title: t("hub.pageTitle") })));
</script>
