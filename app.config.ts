/**
 * Community directory — ONE array. Adding another site is one entry here plus
 * its six i18n keys (`communities.<id>.short/name/nameEn/nameZh/kind/tagline`)
 * in src/i18n/en.json and zh-CN.json; the home grid, the footer and the About
 * page pick it up automatically.
 *
 * Marks: a team that publishes its own logo sets `logo` (files under
 * src/public/images/communities/). A team without one — Trent 105 and CSL
 * included — is shown with the University mark, the same square castle device
 * the site itself uses (src/public/images/logo.svg). That default lives in
 * HubCommunityMark.vue; nothing to set per entry.
 */
export interface HubCommunity {
  /** 'aim' | 'cpu' | 'trent105' | 'csl' — also the i18n key namespace */
  id: string;
  url: string;
  /** eyebrow, footer link label */
  shortKey: string;
  /** active-locale name (h3) */
  nameKey: string;
  /** the other-language sub-line */
  nameEnKey: string;
  nameZhKey: string;
  /** 'RoboMaster team', 'Student society', … */
  kindKey: string;
  taglineKey: string;
  /** Proper nouns / short labels — not translated through i18n. */
  tags: { en: string[]; "zh-CN": string[] };
  /** Top accent bar + hover frame per colour mode. */
  accent: { light: string; dark: string };
  /** Second colour of the two-tone bar (defaults to `accent`). */
  accentAlt?: { light: string; dark: string };
  /** Public paths WITHOUT the base — resolved through usePublicAsset().
   *  Omit to use the University mark (the site's own logo). */
  logo?: { light: string; dark: string; inset?: number };
  /** Tile colours behind the logo (visible through transparent PNGs). */
  tile: { bg: string; fg: string };
}

declare module "nuxt/schema" {
  interface AppConfig {
    hub?: {
      communities?: HubCommunity[];
    };
  }
}

export default defineAppConfig({
  hub: {
    communities: [
      {
        id: "aim",
        url: "https://aim.unnc.space",
        shortKey: "communities.aim.short",
        nameKey: "communities.aim.name",
        nameEnKey: "communities.aim.nameEn",
        nameZhKey: "communities.aim.nameZh",
        kindKey: "communities.aim.kind",
        taglineKey: "communities.aim.tagline",
        tags: {
          en: ["RoboMaster", "Robotics", "Student team"],
          "zh-CN": ["RoboMaster", "机器人", "学生战队"],
        },
        accent: { light: "#111111", dark: "#f2f2f2" },
        // White wordmark on a transparent PNG — shown on a black tile.
        logo: {
          light: "/images/communities/aim-wordmark-light.png",
          dark: "/images/communities/aim-wordmark-light.png",
          inset: 14,
        },
        tile: { bg: "#111111", fg: "#ffffff" },
      },
      {
        id: "cpu",
        url: "https://cpu.unnc.space",
        shortKey: "communities.cpu.short",
        nameKey: "communities.cpu.name",
        nameEnKey: "communities.cpu.nameEn",
        nameZhKey: "communities.cpu.nameZh",
        kindKey: "communities.cpu.kind",
        taglineKey: "communities.cpu.tagline",
        tags: {
          en: ["Computer Science", "AI", "Workshops"],
          "zh-CN": ["计算机科学", "人工智能", "工作坊"],
        },
        accent: { light: "#f7d447", dark: "#f7d447" },
        // The society's own sticker is a full square — no inset.
        logo: {
          light: "/images/communities/cpu-mark.png",
          dark: "/images/communities/cpu-mark.png",
          inset: 0,
        },
        tile: { bg: "#f7d447", fg: "#111111" },
      },
      {
        id: "trent105",
        url: "https://trent105.unnc.space",
        shortKey: "communities.trent105.short",
        nameKey: "communities.trent105.name",
        nameEnKey: "communities.trent105.nameEn",
        nameZhKey: "communities.trent105.nameZh",
        kindKey: "communities.trent105.kind",
        taglineKey: "communities.trent105.tagline",
        tags: {
          en: ["AI", "Digital twin", "Ports"],
          "zh-CN": ["人工智能", "数字孪生", "智慧港口"],
        },
        accent: { light: "#0a2540", dark: "#00d9ff" },
        accentAlt: { light: "#00d9ff", dark: "#009bc1" },
        // No logo of its own → the University mark.
        tile: { bg: "#0f263a", fg: "#ffffff" },
      },
      {
        id: "csl",
        url: "https://csl.unnc.space",
        shortKey: "communities.csl.short",
        nameKey: "communities.csl.name",
        nameEnKey: "communities.csl.nameEn",
        nameZhKey: "communities.csl.nameZh",
        kindKey: "communities.csl.kind",
        taglineKey: "communities.csl.tagline",
        tags: {
          en: ["Control systems", "Robotics", "Aerospace"],
          "zh-CN": ["控制系统", "机器人", "航空航天"],
        },
        accent: { light: "#00d9ff", dark: "#00d9ff" },
        accentAlt: { light: "#0a2540", dark: "#9fa8b1" },
        // No logo of its own → the University mark.
        tile: { bg: "#0f263a", fg: "#ffffff" },
      },
    ],
  },
});
