<template>
  <div ref="root" class="hub-about">
    <div class="container">
      <header class="hub-about__head">
        <span class="hub-overline">{{ t("about.page.overline") }}</span>
        <h1 class="hub-title hub-title--page">{{ t("about.page.title") }}</h1>
      </header>

      <section id="university" class="hub-about__section">
        <h2>{{ t("about.university.heading") }}</h2>
        <p>{{ t("hub.about.p1") }}</p>
        <p>{{ t("hub.about.p2") }}</p>
        <p>{{ t("about.university.p3") }}</p>
        <p>{{ t("about.university.p4") }}</p>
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
        <p>
          <a
            :href="factsUrl"
            class="btn btn-secondary hub-ext"
            target="_blank"
            rel="noopener"
          >
            {{ t("about.university.cta") }}
            <span class="hub-sr-only">{{ t("hub.communities.newTab") }}</span>
          </a>
        </p>
        <p class="hub-source">{{ t("hub.about.source") }}</p>
      </section>

      <section id="portal" class="hub-about__section">
        <h2>{{ t("about.portal.heading") }}</h2>
        <p>{{ t("about.portal.p1") }}</p>
        <p>{{ t("about.portal.p2") }}</p>
        <p>
          <a :href="repoUrl" class="hub-link" target="_blank" rel="noopener">
            {{ t("about.portal.repo") }}
            <span class="hub-sr-only">{{ t("hub.communities.newTab") }}</span>
          </a>
        </p>
        <h3 class="hub-subtitle">{{ t("about.portal.addHeading") }}</h3>
        <p>{{ t("about.portal.add") }}</p>
      </section>

      <section id="communities" class="hub-about__section">
        <h2>{{ t("footer.communities") }}</h2>
        <div class="hub-communities">
          <HubCommunityCard
            v-for="(community, i) in communities"
            :key="community.id"
            :community="community"
            :style="{ '--i': i % 2 }"
          />
        </div>
      </section>

      <section id="credits" class="hub-about__section">
        <h2>{{ t("about.credits.heading") }}</h2>
        <p>{{ t("about.credits.p") }}</p>

        <h3 class="hub-subtitle">{{ t("about.credits.photosHeading") }}</h3>
        <ul class="hub-credits hub-plain-list">
          <li v-for="photo in photos" :key="photo.key">
            <a
              :href="photo.url"
              class="hub-ext"
              target="_blank"
              rel="noopener"
              >{{ t(photo.key) }}</a
            >
            <span class="hub-credits__url">{{ photo.url }}</span>
          </li>
        </ul>

        <h3 id="sources" class="hub-subtitle">
          {{ t("about.credits.sourcesHeading") }}
        </h3>
        <ul class="hub-credits hub-plain-list">
          <li v-for="source in sources" :key="source.key">
            <a
              :href="source.url"
              class="hub-ext"
              target="_blank"
              rel="noopener"
              >{{ t(source.key) }}</a
            >
            <span class="hub-credits__url">{{ source.url }}</span>
          </li>
        </ul>

        <p>{{ t("about.credits.license") }}</p>
        <p>{{ t("about.credits.trademark") }}</p>

        <HubDisclaimer :on-brand="false" class="hub-about__disclaimer" />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();
const appConfig = useAppConfig();
const communities = computed(() => appConfig.hub?.communities ?? []);

const root = ref<HTMLElement | null>(null);
useHubReveal(root);

const repoUrl = "https://github.com/hnrobert/unnc-space-homepage";

// Every photograph and every fact on the site traces back to one of these.
const photos = [
  {
    key: "about.credits.photo1",
    url: "https://www.nottingham.edu.cn/SiteElements/Images/2023-Revamp/Images/Homepage/Home-Traits-Cover-Desktop-1920x1080.jpeg",
  },
  {
    key: "about.credits.photo2",
    url: "https://www.nottingham.edu.cn/en/About/images/homepage/UNNC-Campus-View-2000x1000.jpg",
  },
  {
    key: "about.credits.photo3",
    url: "https://www.nottingham.edu.cn/image-library/Homepage-banner/2025-student-discussion-1920x1080.x3d247533.jpg",
  },
  {
    key: "about.credits.photo4",
    url: "https://www.nottingham.edu.cn/image-library/Department-News/Engineering/%E5%90%88%E7%85%A7.x0b841e4e.jpg",
  },
  {
    key: "about.credits.photo5",
    url: "https://www.nottingham.edu.cn/image-library/study-new/ningbo-city-1000-666.jpg",
  },
  {
    key: "about.credits.photo6",
    url: "https://www.nottingham.edu.cn/image-library/Department-News/Engineering/hackathon/UNNC-hackathon-group-photo.x59c2c83f.jpg",
  },
  {
    key: "about.credits.photo7",
    url: "https://www.nottingham.edu.cn/image-library/Department-News/Engineering/2026GGJ1.x43b99d43.jpg",
  },
];

const sources = [
  {
    key: "about.credits.s1",
    url: "https://www.nottingham.edu.cn/en/about/who-we-are.aspx",
  },
  {
    key: "about.credits.s2",
    url: "https://www.nottingham.edu.cn/en/about/facts-and-accreditations.aspx",
  },
  { key: "about.credits.s3", url: "https://www.nottingham.edu.cn/en" },
  {
    key: "about.credits.s4",
    url: "https://www.nottingham.edu.cn/en/university-life/home.aspx",
  },
  {
    key: "about.credits.s5",
    url: "https://www.nottingham.edu.cn/en/science-engineering/about/home.aspx",
  },
  {
    key: "about.credits.s6",
    url: "https://www.nottingham.edu.cn/en/university-life/news/article.aspx?id=eb6bda17-ad8d-462d-97d5-4a9b49f8f2f8&language=en-GB",
  },
  {
    key: "about.credits.s7",
    url: "https://www.nottingham.edu.cn/en/science-engineering/news/article.aspx?id=a80aaa0e-0d11-4298-9275-d8256b2778cc&language=en-GB",
  },
  {
    key: "about.credits.s8",
    url: "https://www.nottingham.edu.cn/cn/science-engineering/news/article.aspx?id=ab74599e-5196-4c43-b8b2-b27d7946f754&language=zh",
  },
  {
    key: "about.credits.s9",
    url: "https://www.nottingham.edu.cn/cn/Department-of-Campus-Life/Student-engagement/Hello-Festival-2026/Event.aspx?id=29af7762-22bb-42ef-8ef3-426df9babb72&language=zh",
  },
  {
    key: "about.credits.s10",
    url: "https://www.nottingham.edu.cn/en/university-life/life-in-ningbo.aspx",
  },
  {
    key: "about.credits.s11",
    url: "https://www.nottingham.edu.cn/en/careers/2025-careers-report.aspx",
  },
  {
    key: "about.credits.s12",
    url: "https://www.nottingham.edu.cn/en/brand/documents/nottingham-brand-book-en-240313.pdf",
  },
];

const factsUrl =
  sources[1]?.url ??
  "https://www.nottingham.edu.cn/en/about/facts-and-accreditations.aspx";

useHead(computed(() => ({ title: t("about.pageTitle") })));
</script>

<style scoped>
.hub-about {
  padding-top: calc(var(--header-height) + var(--spacing-2xl));
  padding-bottom: var(--hub-section-y);
}

.hub-about__head {
  max-width: 760px;
  margin-bottom: var(--spacing-xl);
}

.hub-title--page {
  font-size: clamp(2.25rem, 4vw, 3.25rem);
  letter-spacing: -0.02em;
}

.hub-about__section {
  padding-block: var(--spacing-xl);
  border-top: 1px solid var(--color-border);
}

.hub-about__section h2 {
  margin: 0 0 var(--spacing-md);
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.hub-about__section p {
  max-width: 72ch;
  font-size: 1.0625rem;
  line-height: 1.7;
}

.hub-about__section .hub-facts {
  margin-block: var(--spacing-xl);
}

.hub-about__section .hub-communities {
  margin-top: var(--spacing-lg);
}

.hub-credits li {
  padding: var(--spacing-sm) 0;
  border-bottom: 1px solid var(--color-border);
}

.hub-credits li a {
  font-weight: 600;
}

.hub-credits__url {
  display: block;
  margin-top: 2px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--color-text-muted);
  overflow-wrap: anywhere;
}

.hub-about__disclaimer {
  margin-top: var(--spacing-xl);
}
</style>
