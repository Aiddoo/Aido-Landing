import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { glob, readdir, readFile, stat } from "node:fs/promises";
import { SERVICE_CONTENT_UPDATED_AT } from "../src/components/media/data/app-screenshots.ts";
import { responsiveImages } from "../src/components/media/data/responsive-images.ts";
import { COMPARE_CHECKED_AT } from "../src/features/compare/data/compare.ts";
import {
  featureGuides,
  featuresHubUpdatedAt,
} from "../src/features/feature-guides/data/feature-guides.ts";
import {
  getGuideScreen,
  guideScreenFiles,
} from "../src/features/feature-guides/data/guide-screens.ts";

const guideScreenSources = (locale) =>
  new Set(
    Object.keys(guideScreenFiles).map((key) => getGuideScreen(locale, key).src),
  );

import { serviceFeatures } from "../src/features/services/data/service-features.ts";
import {
  formatStoreNotes,
  patchNotesUpdatedAt,
  releaseNotes,
  reviewSubmissions,
  updateNotes,
} from "../src/features/updates/data/patch-notes.ts";
import { releaseHighlights } from "../src/features/updates/data/release-highlights.ts";
import { getMessages } from "../src/i18n/messages.ts";
import {
  APP_STORE_URL,
  HOME_CONTENT_UPDATED_AT,
  IS_PREVIEW,
  PLAY_STORE_URL,
  SITE_URL,
} from "../src/lib/seo.ts";

const withPlainSpaces = (text) => text.replaceAll("\u00a0", " ");
const originalSource = (src) =>
  Object.entries(responsiveImages).find(([, image]) =>
    image.variants.some((variant) => variant.src === src),
  )?.[0] ?? src;
// 영어 캡처가 없어 한영이 같은 바이트를 쓰면 반응형 파일도 하나를 함께 쓴다.
const originalSources = (src) =>
  Object.entries(responsiveImages)
    .filter(([, image]) =>
      image.variants.some((variant) => variant.src === src),
    )
    .map(([original]) => original);
const read = (path) => readFile(path, "utf8");
const app = ".next/server/app";
const { koreanDisplayFont, englishDisplayFont } = await import(
  "../src/components/fonts/font-assets.ts"
);
const fontCss = await read("src/components/fonts/web-fonts.css");
assert.ok(
  fontCss.includes(koreanDisplayFont),
  "Korean display font asset is declared",
);
const fontInputs = JSON.parse(
  await read("src/components/fonts/data/font-subset-inputs.json"),
);
const fontManifest = JSON.parse(
  await read("src/components/fonts/data/font-subset-manifest.json"),
);
const characters = new Set(
  Array.from({ length: 95 }, (_, index) => String.fromCodePoint(index + 32)),
);
for await (const path of glob(fontInputs.patterns)) {
  for (const character of await read(path))
    if (character >= " ") characters.add(character);
}
assert.equal(
  [...characters].sort((a, b) => a.codePointAt(0) - b.codePointAt(0)).join(""),
  fontManifest.text,
  "Public text glyphs changed. Run scripts/generate-fonts.py before building.",
);
const paths = [
  "",
  "/features",
  "/compare",
  "/patch-notes",
  "/terms",
  "/privacy",
  "/account-deletion",
  ...featureGuides.map((guide) => guide.path),
  ...releaseHighlights.map((highlight) => highlight.path),
];
assert.equal(
  paths.length * 2,
  46,
  "ko/en canonical pages: home, features, compare, patch notes, 3 legal, 13 guides and 3 release highlights",
);
const decode = (text) =>
  text
    .replaceAll("&amp;", "&")
    .replaceAll("&#x27;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&gt;", ">")
    .replaceAll("&lt;", "<");
function tags(html, tag) {
  return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "g"))].map(([raw]) =>
    Object.fromEntries(
      [...raw.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [
        key.toLowerCase(),
        decode(value),
      ]),
    ),
  );
}
const prerender = JSON.parse(await read(".next/prerender-manifest.json"));
assert.equal(
  prerender.dynamicRoutes["/[locale]"].fallback,
  false,
  "Unknown locales must not use a dynamic fallback",
);
assert.equal(
  prerender.dynamicRoutes["/[locale]/features/[slug]"].fallback,
  false,
  "Unknown guide slugs must not use a dynamic fallback",
);
assert.equal(
  prerender.dynamicRoutes["/[locale]/patch-notes/[slug]"].fallback,
  false,
  "Unknown release highlight slugs must not use a dynamic fallback",
);
for (const locale of ["ko", "en"]) {
  const messages = getMessages(locale);
  for (const path of paths) {
    const route = `/${locale}${path}`;
    assert.ok(prerender.routes[route], `${route} must be statically generated`);
    assert.equal(
      prerender.routes[route].initialRevalidateSeconds,
      false,
      `${route}: public content is built on deployment, without timed ISR`,
    );
    assert.equal(prerender.routes[route].compute, "static", `${route}: no SSR`);
    const html = await read(`${app}${route}.html`);
    const visibleHtml = decode(
      html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ""),
    );
    // 문장 단위 묶음(span)·줄바꿈 없는 공백을 걷어 낸, 사람이 읽는 글자.
    const visibleText = withPlainSpaces(visibleHtml.replace(/<[^>]+>/g, ""));
    const links = tags(html, "link");
    const displayFont =
      locale === "ko" ? koreanDisplayFont : englishDisplayFont;
    assert.deepEqual(
      links
        .filter((link) => link.rel === "preload" && link.as === "font")
        .map((link) => link.href),
      [displayFont],
      `${route}: only the heading slice of this locale is preloaded`,
    );
    for (const link of links.filter((link) => link.as === "font")) {
      assert.equal(link.type, "font/woff2");
      assert.ok("crossorigin" in link);
    }
    const meta = tags(html, "meta");
    const value = (key) =>
      meta.find((item) => item.name === key || item.property === key)?.content;
    assert.match(html, new RegExp(`<html[^>]*lang="${locale}"`), route);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${route}: single H1`);
    assert.ok(html.match(/<title>(.+?)<\/title>/)?.[1]);
    assert.ok(value("description")?.length > 20);
    assert.equal(
      links.find((link) => link.rel === "canonical")?.href,
      `${SITE_URL}${route}`,
    );
    for (const language of ["ko", "en", "x-default"]) {
      assert.equal(
        links.find((link) => link.hreflang === language)?.href,
        `${SITE_URL}/${language === "x-default" ? "ko" : language}${path}`,
      );
    }
    assert.equal(value("og:url"), `${SITE_URL}${route}`);
    const ogImage = new URL(value("og:image") ?? "");
    const ownImage =
      path === "/features" ||
      path === "/compare" ||
      path === "/patch-notes" ||
      releaseHighlights.some((highlight) => highlight.path === path) ||
      featureGuides.some((guide) => guide.path === path);
    assert.equal(ogImage.origin, SITE_URL, `${route}: og:image origin`);
    if (ownImage)
      assert.match(
        ogImage.pathname,
        new RegExp(`^/${locale}${path}/opengraph-image-\\w+$`),
        `${route}: page opengraph-image`,
      );
    else assert.equal(ogImage.pathname, `/${locale}/opengraph-image`, route);
    assert.ok(
      prerender.routes[ogImage.pathname],
      `${route}: og:image is prerendered at build time`,
    );
    assert.equal(value("og:image:width"), "1200", `${route}: og width`);
    assert.equal(value("og:image:height"), "630", `${route}: og height`);
    assert.equal(value("twitter:image"), value("og:image"), route);
    for (const key of [
      "og:title",
      "og:description",
      "og:locale:alternate",
      "twitter:card",
      "twitter:title",
      "twitter:description",
      "twitter:image:alt",
    ])
      assert.ok(value(key), `${route}: ${key}`);
    assert.match(
      value("robots"),
      new RegExp(IS_PREVIEW ? "noindex" : "(?<!no)index"),
    );
    assert.match(value("googlebot"), /max-image-preview:large/);
    assert.doesNotMatch(html, /disquiet|ai-recommend\.png/i);
    const jsonLd = [
      ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g),
    ].map(([, json]) => JSON.parse(json));
    assert.ok(
      jsonLd.find(
        (data) =>
          data["@type"] === "Organization" &&
          data["@id"] === `${SITE_URL}/#organization` &&
          data.name === messages.footer.companyValue,
      ),
    );
    assert.ok(
      jsonLd.find(
        (data) => data["@type"] === "WebSite" && data.url === SITE_URL,
      ),
    );
    if (!path) {
      assert.equal(
        decode(html.match(/<title>(.+?)<\/title>/)?.[1]),
        messages.meta.title,
      );
      assert.ok(visibleHtml.includes(messages.home.hero.titleLead));
      assert.ok(visibleHtml.includes(messages.home.hero.titleTail));
      assert.ok(
        visibleText.includes(withPlainSpaces(messages.home.hero.description)),
      );
      for (const guide of featureGuides)
        assert.ok(
          tags(html, "a").some(
            (link) => link.href === `/${locale}${guide.path}`,
          ),
          `${route}: link to ${guide.path}`,
        );
      const application = jsonLd.find(
        (data) => data["@type"] === "MobileApplication",
      );
      assert.equal(application.softwareVersion, releaseNotes[0].version);
      assert.deepEqual(application.installUrl, [APP_STORE_URL, PLAY_STORE_URL]);
      assert.doesNotMatch(html, /opacity:\s*0(?:[;"}])/);
      for (const question of messages.faq.items) {
        assert.ok(
          html.includes(question.question),
          `${route}: FAQ question in HTML`,
        );
        assert.ok(
          visibleHtml.includes(question.answer),
          `${route}: FAQ answer in HTML`,
        );
      }
      // 기본 details라 닫힌 답도 HTML에 남아 자바스크립트 없이 열리고 색인된다.
      assert.equal(
        [...html.matchAll(/data-slot="faq-item"/g)].length,
        messages.faq.items.length,
        `${route}: every FAQ answer stays in HTML`,
      );
      const faqPage = jsonLd.find((data) => data["@type"] === "FAQPage");
      assert.deepEqual(
        faqPage.mainEntity.map((item) => [item.name, item.acceptedAnswer.text]),
        messages.faq.items.map((item) => [item.question, item.answer]),
        `${route}: FAQPage matches the visible FAQ`,
      );
      assert.deepEqual(application.featureList, messages.home.appFeatures);
      const latestHighlight = releaseHighlights.find(
        (highlight) => highlight.version === releaseNotes[0].version,
      );
      if (latestHighlight)
        assert.ok(
          tags(html, "a").some(
            (link) => link.href === `/${locale}${latestHighlight.path}`,
          ),
          `${route}: hero news links to the ${latestHighlight.version} highlights`,
        );
    } else {
      const breadcrumb = jsonLd.find(
        (data) => data["@type"] === "BreadcrumbList",
      );
      assert.equal(
        breadcrumb.itemListElement.at(-1).item,
        `${SITE_URL}${route}`,
      );
    }
    if (path === "/privacy")
      // 앱의 AI 동의 시트가 국외 이전 조항(제7조)으로 바로 이동한다. id를 바꾸지 않는다.
      assert.equal(
        tags(html, "h3").filter((heading) => heading.id === "overseas-transfer")
          .length,
        1,
        `${route}: stable #overseas-transfer anchor`,
      );
    if (path === "/features") {
      for (const guide of featureGuides)
        assert.ok(
          tags(html, "a").some(
            (link) => link.href === `/${locale}${guide.path}`,
          ),
          `${route}: link to ${guide.path}`,
        );
      for (const item of messages.featureHub.summary)
        assert.ok(visibleHtml.includes(item.title), `${route}: summary`);
      assert.ok(
        jsonLd.find(
          (data) =>
            data["@type"] === "ItemList" &&
            data.itemListElement.length === featureGuides.length,
        ),
        `${route}: ItemList of guides`,
      );
      assert.ok(visibleHtml.includes(messages.services.screenshotNote));
      for (const { id, screenshots } of serviceFeatures) {
        const feature = messages.services.features[id];
        assert.ok(visibleHtml.includes(feature.title));
        assert.equal(feature.captions.length, screenshots.length);
        for (const detail of feature.details)
          assert.ok(visibleHtml.includes(detail));
      }
      for (const image of tags(html, "img").filter((image) =>
        originalSource(image.src)?.includes("/screenshots/"),
      )) {
        // 영어 캡처가 없는 화면은 한영이 같은 바이트라 반응형 파일을 함께 쓴다.
        assert.ok(
          originalSources(image.src).some((original) =>
            original.includes(`/screenshots/${locale}/`),
          ),
        );
        // 치수가 있거나, 비율 상자(AspectRatio) 안을 채우는 fill 이미지여야 CLS가 없다.
        assert.ok(
          (Number(image.width) > 0 && Number(image.height) > 0) ||
            /position:absolute/.test(image.style ?? ""),
        );
      }
    }
    const guide = featureGuides.find((item) => item.path === path);
    if (guide) {
      const content = messages.featureGuides.guides[guide.slug];
      assert.equal(
        decode(html.match(/<title>(.+?)<\/title>/)?.[1]),
        `${content.title} | Aido`,
      );
      assert.equal(value("description"), content.summary);
      assert.equal(value("og:title"), content.title);
      for (const text of [
        content.title,
        content.summary,
        ...("plans" in content
          ? [content.plans.free, content.plans.premium]
          : "story" in content
            ? content.story.flatMap((item) => [item.title, item.body])
            : "rewards" in content
              ? [
                  ...content.rewards.items.flatMap((item) => [
                    item.who,
                    item.when,
                    item.reward,
                    item.condition,
                  ]),
                  ...content.rewards.limits,
                ]
              : [
                  ...content.layout.flatMap((item) => [item.title, item.body]),
                  ...content.briefing.rows.flatMap((row) => [
                    row.when,
                    row.shows,
                  ]),
                  content.briefing.note,
                  ...content.scenes.map((scene) => scene.name),
                  ...content.devices.flatMap((item) => [item.name, item.body]),
                ]),
        ...content.screens.flatMap((screen) => [screen.caption]),
        ...content.steps.flatMap((step) => [step.title, step.body]),
        ...content.example.items,
        ...content.details.flatMap((detail) => [detail.title, detail.body]),
        ...content.faq.flatMap((question) => [
          question.question,
          question.answer,
        ]),
      ])
        assert.ok(
          visibleHtml.includes(text),
          `${route}: guide content in SSR HTML: ${text.slice(0, 40)}`,
        );
      assert.ok(
        tags(html, "time").some((time) => time.datetime === guide.updatedAt),
      );
      const screenAlts = tags(html, "img").map((image) => image.alt);
      for (const screen of content.screens)
        assert.ok(
          screenAlts.includes(screen.alt),
          `${route}: guide screen alt`,
        );
      // 영어 캡처가 아직 없는 화면은 getGuideScreen이 한국어 파일을 고른다. 그 선택과 같아야 한다.
      const expectedScreens = guideScreenSources(locale);
      for (const image of tags(html, "img").filter((image) =>
        originalSource(image.src)?.includes("/guides/"),
      ))
        assert.ok(
          originalSources(image.src).some((original) =>
            expectedScreens.has(original),
          ),
          `${route}: guide screen file for ${locale}`,
        );
      for (const related of featureGuides.filter(
        (item) => item.slug !== guide.slug,
      ))
        assert.ok(
          tags(html, "a").some(
            (link) => link.href === `/${locale}${related.path}`,
          ),
          `${route}: related guide link`,
        );
      assert.ok(tags(html, "a").some((link) => link.href === APP_STORE_URL));
      assert.ok(
        tags(html, "a").some((link) => link.href?.startsWith(PLAY_STORE_URL)),
      );
    }
    const highlight = releaseHighlights.find((item) => item.path === path);
    if (highlight) {
      const release = releaseNotes.find(
        (item) => item.version === highlight.version,
      );
      assert.ok(release, `${highlight.version} must be a released version`);
      assert.equal(
        decode(html.match(/<title>(.+?)<\/title>/)?.[1]),
        `${highlight.metaTitle[locale]} | Aido`,
      );
      assert.equal(value("description"), highlight.description[locale]);
      assert.equal(value("og:title"), highlight.metaTitle[locale]);
      const breadcrumb = jsonLd.find(
        (data) => data["@type"] === "BreadcrumbList",
      );
      assert.deepEqual(
        breadcrumb.itemListElement.map((item) => item.item),
        [
          `${SITE_URL}/${locale}`,
          `${SITE_URL}/${locale}/patch-notes`,
          `${SITE_URL}${route}`,
        ],
      );
      assert.ok(
        tags(html, "time").some((time) => time.datetime === release.date),
        `${route}: release date`,
      );
      const webPage = jsonLd.find((data) => data["@type"] === "WebPage");
      assert.equal(webPage?.url, `${SITE_URL}${route}`);
      assert.equal(webPage.datePublished, release.date);
      assert.equal(webPage.dateModified, highlight.updatedAt);
      const screens = [
        ...highlight.sections.flatMap((section) => [
          ...section.screens,
          ...("comparison" in section
            ? [section.comparison.before, section.comparison.after]
            : []),
        ]),
        highlight.plans.screen,
      ];
      for (const text of [
        highlight.title[locale],
        highlight.description[locale],
        ...highlight.sections.flatMap((section) => [
          section.title[locale],
          section.body[locale],
          ...section.points[locale],
          ...section.screens.map((screen) => screen.caption[locale]),
        ]),
        highlight.plans.title[locale],
        ...highlight.plans.rows.flatMap((row) => [
          row.label[locale],
          row.free[locale],
          row.premium[locale],
        ]),
        highlight.plans.note[locale],
      ])
        assert.ok(
          visibleHtml.includes(text),
          `${route}: highlight content in SSR HTML: ${text.slice(0, 40)}`,
        );
      const imageAlts = tags(html, "img").map((image) => image.alt);
      for (const screen of screens)
        assert.ok(
          imageAlts.includes(screen.alt[locale]),
          `${route}: screen alt ${screen.key}`,
        );
      for (const image of tags(html, "img").filter((image) =>
        originalSource(image.src)?.includes("/releases/"),
      ))
        assert.ok(
          originalSources(image.src).some((original) =>
            original.includes(`/releases/${locale}/`),
          ),
        );
      assert.ok(
        tags(html, "a").some((link) => link.href === `/${locale}/patch-notes`),
        `${route}: link back to the patch notes`,
      );
    }
    if (path === "/patch-notes") {
      const latestRelease = releaseNotes[0];
      assert.equal(
        decode(html.match(/<title>(.+?)<\/title>/)?.[1]),
        `${messages.patchNotes.metaTitle} | Aido`,
      );
      assert.ok(
        value("description").includes(
          `v${latestRelease.version}: ${latestRelease.summary[locale]}`,
        ),
        `${route}: description names the latest release`,
      );
      const collection = jsonLd.find(
        (data) => data["@type"] === "CollectionPage",
      );
      assert.equal(collection?.url, `${SITE_URL}${route}`);
      assert.equal(collection.dateModified, patchNotesUpdatedAt);
      assert.equal(collection.description, value("description"));
      assert.ok(
        tags(html, "time").some(
          (time) => time.datetime === patchNotesUpdatedAt,
        ),
        `${route}: visible last-updated date`,
      );
      for (const item of releaseHighlights)
        assert.ok(
          tags(html, "a").some(
            (link) =>
              link["data-slot"] === "release-highlights-link" &&
              link.href === `/${locale}${item.path}`,
          ),
          `${route}: ${item.version} links to its highlights`,
        );
      for (const submission of reviewSubmissions) {
        assert.ok(visibleText.includes(`v${submission.version}`));
        assert.ok(
          visibleText.includes(withPlainSpaces(submission.summary[locale])),
        );
        assert.ok(visibleText.includes(messages.patchNotes.submitted));
      }
      const details = tags(html, "details");
      const updates = details.filter((item) => item["data-update-id"]);
      assert.deepEqual(
        updates.map((item) => item["data-update-id"]),
        updateNotes.map((update) => update.id),
        "All app and service records are rendered in timeline order",
      );
      const releases = details.filter((item) => item["data-release-version"]);
      assert.deepEqual(
        releases.map((item) => item["data-release-version"]),
        releaseNotes.map((release) => release.version),
      );
      assert.ok("open" in updates[0], "Latest record is open by default");
      assert.ok(
        updates.slice(1).every((item) => !("open" in item)),
        "Older app and service records are collapsed",
      );
      const months = details.filter((item) => item["data-release-month"]);
      assert.equal(
        months.length,
        new Set(updateNotes.slice(1).map((release) => release.date.slice(0, 7)))
          .size,
      );
      assert.ok(
        months.every((item) => !("open" in item)),
        "Archive months are collapsed",
      );
      for (const release of updateNotes) {
        assert.ok(
          updates.some((item) => item.id === release.id),
          `${route}: ${release.id} anchor`,
        );
        assert.ok(
          visibleText.includes(withPlainSpaces(release.summary[locale])),
          `${route}: ${release.id} summary`,
        );
        for (const category of release.categories)
          for (const item of category.items)
            assert.ok(
              visibleText.includes(withPlainSpaces(item[locale])),
              `${route}: ${release.id} content in SSR HTML`,
            );
        if (release.kind === "app") {
          for (const text of formatStoreNotes(release, locale).split("\n"))
            if (text)
              assert.ok(
                visibleText.includes(withPlainSpaces(text.replace(/^- /, ""))),
                `${route}: ${release.version} store summary in SSR HTML`,
              );
        } else {
          assert.ok(
            visibleHtml.includes(messages.patchNotes.noAppUpdateNeeded),
          );
        }
      }
      assert.equal(
        tags(html, "button").filter(
          (button) => button["data-slot"] === "copy-update-summary",
        ).length,
        releaseNotes.length,
        "Only app releases have a summary copy button",
      );
    }
    assert.equal(tags(html, "h1").length, 1, `${route}: a single page title`);
    assert.ok(
      links.every(
        (link) =>
          link.rel !== "stylesheet" || link.href.startsWith("/_next/static/"),
      ),
      `${route}: web font faces ship inside the bundled stylesheet`,
    );
    for (const { src, srcset } of tags(html, "img")) {
      assert.ok(srcset, `${route}: responsive images have a srcset`);
      assert.ok(src?.startsWith("/"), `${route}: local image`);
      assert.ok(
        (await stat(`public${src}`)).size <= 300 * 1024,
        `${src}: maximum 300KB`,
      );
    }
  }
}
const robotsText = await read(`${app}/robots.txt.body`);
assert.match(robotsText, /User-Agent: \*/);
assert.match(robotsText, IS_PREVIEW ? /Disallow: \// : /Allow: \//);
if (!IS_PREVIEW) assert.doesNotMatch(robotsText, /Disallow:/);
const xml = await read(`${app}/sitemap.xml.body`);
const entries = [...xml.matchAll(/<url>(.*?)<\/url>/gs)].map(
  ([, entry]) => entry,
);
assert.equal(entries.length, paths.length * 2);
for (const locale of ["ko", "en"])
  for (const path of paths) {
    const entry = entries.find((text) =>
      text.includes(`<loc>${SITE_URL}/${locale}${path}</loc>`),
    );
    assert.ok(entry);
    const date =
      path === "/features"
        ? [featuresHubUpdatedAt, SERVICE_CONTENT_UPDATED_AT].sort().at(-1)
        : path === "/compare"
          ? COMPARE_CHECKED_AT
          : path === "/privacy" || path === "/terms"
            ? "2026-11-25"
            : path === "/account-deletion"
              ? "2026-11-10"
              : path === "/patch-notes"
                ? patchNotesUpdatedAt
                : releaseHighlights.some((item) => item.path === path)
                  ? releaseHighlights.find((item) => item.path === path)
                      .updatedAt
                  : (featureGuides.find((guide) => guide.path === path)
                      ?.updatedAt ??
                    [HOME_CONTENT_UPDATED_AT, releaseNotes[0].date]
                      .sort()
                      .at(-1));
    assert.ok(entry.includes(`<lastmod>${date}T00:00:00.000Z</lastmod>`));
    for (const language of ["ko", "en", "x-default"])
      assert.ok(
        entry.includes(
          `hreflang="${language}" href="${SITE_URL}/${language === "x-default" ? "ko" : language}${path}"`,
        ),
      );
  }
assert.ok(
  (await read(`${app}/robots.txt.body`)).includes(
    `Sitemap: ${SITE_URL}/sitemap.xml`,
  ),
);
assert.ok(prerender.routes["/llms.txt"], "llms.txt is static");
const llms = await read(`${app}/llms.txt.body`);
for (const locale of ["ko", "en"]) {
  assert.ok(
    prerender.routes[`/${locale}/feed.xml`],
    `${locale} feed is static`,
  );
  const feed = await read(`${app}/${locale}/feed.xml.body`);
  assert.match(feed, /^<\?xml[^>]*\?>\s*<rss version="2\.0"/);
  for (const guide of featureGuides) {
    const url = `${SITE_URL}/${locale}${guide.path}`;
    assert.ok(llms.includes(`(${url})`), `llms.txt: ${url}`);
    assert.ok(feed.includes(`<link>${url}</link>`), `feed: ${url}`);
  }
}
const { redirects } = JSON.parse(await read(".next/routes-manifest.json"));
for (const source of ["/:locale(ko|en)/services", "/services"])
  assert.ok(
    redirects.some((item) => item.source === source && item.statusCode === 308),
    `${source} redirects permanently`,
  );
const manifest = JSON.parse(await read(`${app}/site.webmanifest.body`));
assert.equal(manifest.start_url, "/ko");
assert.equal(manifest.related_applications[0].url, PLAY_STORE_URL);
const verificationFiles = (await readdir("public")).filter((file) =>
  /^(google|naver).*\.html$/.test(file),
);
assert.equal(verificationFiles.length, 2);
for (const file of verificationFiles)
  assert.ok((await read(`public/${file}`)).includes("verification"));
assert.doesNotMatch(fontCss, /https?:\/\/|fonts\.googleapis|fonts\.gstatic/);
// 본문·제목은 swap(제목만 preload), 장식 손글씨는 optional. 폴백은 로컬 글꼴 + 메트릭 보정.
const fontDisplay = {
  Jua: "swap",
  "Jua Latin": "swap",
  "Nanum Pen Script": "optional",
  "Nanum Pen Script Latin": "optional",
  "Wanted Sans": "swap",
  "Wanted Sans Latin": "swap",
};
const bundledCss = await Promise.all(
  (await readdir(".next/static/css")).map((file) =>
    read(`.next/static/css/${file}`),
  ),
);
assert.ok(
  bundledCss.some(
    (css) => css.includes(koreanDisplayFont) && css.includes("unicode-range"),
  ),
  "web-fonts.css is bundled into the site stylesheet",
);
const declaredFamilies = new Set();
const webFaces = new Map();
const rangeIncludes = (range, character) =>
  range.split(",").some((item) => {
    const [start, end = start] = item.trim().slice(2).split("-");
    const codePoint = character.codePointAt(0);
    return (
      codePoint >= Number.parseInt(start, 16) &&
      codePoint <= Number.parseInt(end, 16)
    );
  });
for (const [, face] of fontCss.matchAll(/@font-face\s*\{([^}]+)\}/g)) {
  const family = face.match(/font-family:\s*"([^"]+)"/)?.[1];
  assert.ok(family, "Every @font-face names its family");
  declaredFamilies.add(family);
  if (family in fontDisplay) {
    assert.match(face, new RegExp(`font-display:\\s*${fontDisplay[family]}`));
    const file = face.match(/url\(\/fonts\/([^)]+)\)/)?.[1];
    const range = face.match(/unicode-range:\s*([^;]+);/)?.[1];
    const weight = face.match(/font-weight:\s*(\d+)/)?.[1];
    assert.ok(file && range && weight, `${family}: same-origin WOFF2 slice`);
    webFaces.set(file, { key: `${family} ${weight}`, range });
  } else {
    assert.match(face, / Fallback /, `${family}: only metric fallbacks`);
    assert.match(face, /src:\s*local\(/, `${family}: local system font`);
    for (const descriptor of [
      "size-adjust",
      "ascent-override",
      "descent-override",
      "line-gap-override",
    ])
      assert.match(
        face,
        new RegExp(`${descriptor}:`),
        `${family}: ${descriptor}`,
      );
  }
}
for (const family of Object.keys(fontDisplay))
  assert.ok(declaredFamilies.has(family), `${family} is declared`);
// 글꼴마다 조각을 합치면 공개 문구 전체(원본에 없는 글자 제외)이고, 조각의 unicode-range는 겹치지 않는다.
for (const [key, face] of Object.entries(fontManifest.faces)) {
  const slices = Object.entries(face.slices);
  assert.equal(
    [...slices.map(([, text]) => text).join(""), ...face.missing]
      .sort((a, b) => a.codePointAt(0) - b.codePointAt(0))
      .join(""),
    fontManifest.text,
    `${key}: slices cover the public text once`,
  );
  for (const [file] of slices) {
    const declared = webFaces.get(file);
    assert.equal(declared?.key, key, `${file}: declared for ${key}`);
    for (const [other, otherText] of slices)
      for (const character of otherText)
        assert.equal(
          rangeIncludes(declared.range, character),
          other === file,
          `${file}: unicode-range selects only its own glyphs (${character})`,
        );
    const bytes = await readFile(`public/fonts/${file}`);
    assert.equal(bytes.toString("ascii", 0, 4), "wOF2", `${file}: WOFF2 asset`);
    assert.ok(bytes.length > 0 && bytes.length <= 300 * 1024);
    assert.ok(
      file.endsWith(
        `-${createHash("sha256").update(bytes).digest("hex").slice(0, 12)}.woff2`,
      ),
      `${file}: content hash must change when cached font bytes change`,
    );
  }
}
assert.equal(
  webFaces.size,
  Object.values(fontManifest.faces).reduce(
    (count, face) => count + Object.keys(face.slices).length,
    0,
  ),
  "Every declared slice is in the manifest",
);
assert.deepEqual(
  (await readdir("public/fonts"))
    .filter((file) => file.endsWith(".woff2"))
    .sort(),
  [...webFaces.keys()].sort(),
  "public/fonts holds only the declared slices",
);
for (const license of [
  "jua-OFL.txt",
  "nanum-pen-script-OFL.txt",
  "wanted-sans-OFL.txt",
])
  assert.match(await read(`public/fonts/${license}`), /SIL OPEN FONT LICENSE/);
// 친구 초대: 유효한 /i/{코드}는 proxy가 요청마다 그리는 /{locale}/invite/{코드}로, 형식이 틀린
// 코드는 정적 /{locale}/invite("잘못된 링크")로 rewrite한다. 둘 다 색인·사이트맵 제외.
const sitemapXml = await read(`${app}/sitemap.xml.body`);
const inviteCodeRoute = "/[locale]/invite/[inviteCode]";
const appPaths = JSON.parse(await read(".next/server/app-paths-manifest.json"));
assert.ok(
  Object.keys(appPaths).some((page) =>
    page.endsWith("/invite/[inviteCode]/page"),
  ),
  `${inviteCodeRoute}: invite code page exists`,
);
assert.ok(
  !prerender.dynamicRoutes[inviteCodeRoute] &&
    !Object.keys(prerender.routes).some((route) =>
      /^\/(ko|en)\/invite\/./.test(route),
    ),
  `${inviteCodeRoute}: rendered per request, never prerendered or cached`,
);
// TanStack Query는 초대 경계에만 있다. 다른 정적 페이지의 HTML은 그 청크를 불러오지 않는다.
const queryChunks = [];
for await (const chunk of glob(".next/static/chunks/**/*.js")) {
  if ((await read(chunk)).includes("No QueryClient set"))
    queryChunks.push(chunk.replace(/^\.next/, "/_next"));
}
assert.ok(queryChunks.length > 0, "TanStack Query chunk is identifiable");
for await (const htmlPath of glob(`${app}/**/*.html`)) {
  if (/\/(ko|en)\/invite\.html$/.test(htmlPath)) continue;
  const html = await read(htmlPath);
  for (const chunk of queryChunks)
    assert.ok(
      !html.includes(chunk),
      `${htmlPath}: TanStack Query must only load on invite pages`,
    );
}
for (const locale of ["ko", "en"]) {
  const route = `/${locale}/invite`;
  assert.ok(prerender.routes[route], `${route} must be statically generated`);
  assert.equal(prerender.routes[route].initialRevalidateSeconds, false);
  assert.equal(prerender.routes[route].compute, "static", `${route}: no SSR`);
  const html = await read(`${app}${route}.html`);
  assert.match(html, new RegExp(`<html[^>]*lang="${locale}"`));
  // React가 큰 정적 셸의 Suspense 경계를 바깥으로 빼면 같은 내용이 숨은 <div hidden id="S:n">에
  // 한 번 더 들어간다. 사용자에게 보이는 본문은 그 앞부분이다.
  const visibleBody = html.split('<div hidden id="S:')[0] ?? html;
  assert.equal(
    [...visibleBody.matchAll(/<h1\b/g)].length,
    1,
    `${route}: single H1`,
  );
  assert.match(
    tags(html, "meta").find((item) => item.name === "robots")?.content ?? "",
    /noindex/,
    `${route}: invite pages are not indexed`,
  );
  assert.ok(!sitemapXml.includes(route), `${route} must stay out of sitemap`);
  assert.doesNotMatch(html, /rel="canonical"/, `${route}: no canonical`);
  // 한국어는 카카오톡 공유와 같은 초대 썸네일, 영어는 기본 OG 이미지를 쓴다.
  const inviteOgImage =
    locale === "ko" ? "/images/invite-share.png" : "/en/opengraph-image";
  for (const [attribute, key] of [
    ["property", "og:image"],
    ["name", "twitter:image"],
  ])
    assert.equal(
      tags(html, "meta").find((item) => item[attribute] === key)?.content,
      `${SITE_URL}${inviteOgImage}`,
      `${route}: ${key}`,
    );
  // 코드 없는 정적 페이지는 서버 HTML부터 "잘못된 링크" 상태다.
  assert.ok(
    decode(visibleBody).includes(
      getMessages(locale).invite.errors.invalidCode.title,
    ),
    `${route}: renders the invalid link state on the server`,
  );
  assert.equal(
    tags(html, "link").filter((link) => link.as === "font").length,
    1,
    `${route}: keeps the single display font preload`,
  );
}
const appleAssociation = JSON.parse(
  await read("public/.well-known/apple-app-site-association"),
);
assert.deepEqual(
  appleAssociation.applinks.details[0].components.map((item) => item["/"]),
  ["/i/*"],
  "Universal Links only claim friend invite paths",
);
assert.match(
  appleAssociation.applinks.details[0].appIDs[0],
  /\.com\.aido\.mobile$/,
);
const assetLinks = JSON.parse(await read("public/.well-known/assetlinks.json"));
assert.equal(assetLinks[0].target.package_name, "com.aido.mobile");
assert.deepEqual(assetLinks[0].relation, [
  "delegate_permission/common.handle_all_urls",
]);
// Play 앱 서명 키 SHA-256(콜론으로 구분한 32바이트 대문자 16진수). 자리표시자로 돌아가면 실패한다.
assert.ok(assetLinks[0].target.sha256_cert_fingerprints.length > 0);
for (const fingerprint of assetLinks[0].target.sha256_cert_fingerprints)
  assert.match(
    fingerprint,
    /^[0-9A-F]{2}(?::[0-9A-F]{2}){31}$/,
    "assetlinks.json needs the Play app signing SHA-256 fingerprint",
  );
console.log(
  `SEO checks passed: ${paths.length * 2} canonical SSG pages and 2 noindex invite pages without ISR, crawlable update archives, canonical/hreflang/social metadata, JSON-LD, sitemap dates, locale font preloads, hashed WOFF2 assets and licenses.`,
);
