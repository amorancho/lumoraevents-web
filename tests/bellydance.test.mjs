import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { preview } from "astro";

const origin = "https://lumoraevents.net";
const languages = [
  {
    locale: "es",
    path: "/bellydance/",
    title: "LumoraEvents | Gestión de festivales de Bellydance",
    ogLocale: "es_ES",
  },
  {
    locale: "en",
    path: "/en/bellydance/",
    title: "LumoraEvents | Bellydance Festival Management",
    ogLocale: "en_US",
  },
];
const festivals = [
  "Etoiles d'Oriente Fest",
  "Hips Don't Lie",
  "Weekined Experience",
  "Leyla Raqs BCN",
  "Star Shine",
  "London Raks Intensive",
  "Alraqs Festival",
  "Gold Festival",
];
const judges = [
  "Diva Darina",
  "Diana Gnatchenco",
  "Pablo Acosta",
  "Alex Delora",
  "Aliah",
  "Anna Chepets",
  "Polina Ostrovska",
  "Leandro Ferreyra",
  "Ariel Khalih",
  "Dariya Mitschevich",
  "Dariya Babak",
];
const decode = (value) =>
  value
    .replaceAll("&#39;", "'")
    .replaceAll("&#x27;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"');
const text = (value) =>
  decode(value.replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ")
    .trim();
const tags = (html, name) =>
  [...html.matchAll(new RegExp("<" + name + "\\b([^>]*)>", "g"))].map(
    ([, attrs]) =>
      Object.fromEntries(
        [...attrs.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(
          ([, key, value]) => [key, decode(value ?? "")],
        ),
      ),
  );
const file = (path) =>
  new URL(
    "../dist" + path + (path.endsWith("/") ? "index.html" : ""),
    import.meta.url,
  );
let server;
let localOrigin;

before(async () => {
  server = await preview({
    root: fileURLToPath(new URL("../", import.meta.url)),
    server: { host: "127.0.0.1", port: 0 },
    logLevel: "silent",
  });
  localOrigin = "http://127.0.0.1:" + server.server.address().port;
});
after(async () => {
  await server?.stop();
});

for (const language of languages) {
  const { locale, path, title, ogLocale } = language;

  test(
    path + ": direct static access, reloads, HEAD and Instagram campaign URLs",
    async () => {
      const expected = await readFile(file(path), "utf8");
      // Astro uses trailingSlash: "always". Test the canonical route and the
      // actual static file; slashless normalization belongs to the hosting.
      for (const variant of [path, path + "index.html"]) {
        for (const query of [
          "",
          "?utm_source=instagram&utm_medium=dm&utm_campaign=bellydance",
        ]) {
          const response = await fetch(localOrigin + variant + query);
          assert.equal(response.status, 200);
          assert.equal(await response.text(), expected);
          const head = await fetch(localOrigin + variant + query, {
            method: "HEAD",
          });
          assert.equal(head.status, 200);
          await head.arrayBuffer();
        }
      }
    },
  );

  test(
    path +
      ": localised SEO, reciprocal language routes and accessible structure",
    async () => {
      const html = await readFile(file(path), "utf8");
      assert.equal(tags(html, "html")[0].lang, locale);
      assert.equal(text(html.match(/<title>(.*?)<\/title>/s)[1]), title);
      assert.equal(tags(html, "h1").length, 1);
      assert.equal(tags(html, "h2").length, 10);
      assert.equal(tags(html, "h3").length, 4);
      assert.equal(tags(html, "section").length, 11);
      assert.equal(tags(html, "main").length, 1);
      const meta = Object.fromEntries(
        tags(html, "meta").map((item) => [
          item.name ?? item.property,
          item.content,
        ]),
      );
      assert.equal(meta["og:title"], title);
      assert.equal(meta["og:description"], meta.description);
      assert.equal(meta["og:url"], origin + path);
      assert.equal(meta["og:locale"], ogLocale);
      assert.equal(meta["twitter:title"], title);
      assert.doesNotMatch(meta.robots ?? "", /noindex|nofollow/);
      const links = tags(html, "link");
      assert.equal(
        links.find((item) => item.rel === "canonical").href,
        origin + path,
      );
      assert.deepEqual(
        Object.fromEntries(
          links
            .filter((item) => item.rel === "alternate")
            .map((item) => [item.hreflang, item.href]),
        ),
        {
          es: origin + "/bellydance/",
          en: origin + "/en/bellydance/",
          "x-default": origin + "/bellydance/",
        },
      );
      for (const target of languages) {
        const link = tags(html, "a").find(
          (item) => item.hreflang === target.locale,
        );
        assert.equal(link.href, target.path);
        assert.equal(
          link["aria-current"],
          target.locale === locale ? "page" : undefined,
        );
      }
      assert.equal(tags(html, "form").length, 0);
      assert.equal(
        tags(html, "script").length,
        0,
        "landing requires no scripts, trackers or cookie storage",
      );
    },
  );

  test(
    path +
      ": all supplied festivals and judges, four booking concepts and working contact",
    async () => {
      const html = await readFile(file(path), "utf8");
      const list = (className) =>
        html.match(
          new RegExp('<ul class="' + className + '"[^>]*>(.*?)<\\/ul>', "s"),
        )[1];
      for (const [className, expected] of [
        ["bd-festival-grid", festivals],
        ["bd-judge-grid", judges],
      ]) {
        assert.deepEqual(
          [...list(className).matchAll(/<li\b[^>]*>(.*?)<\/li>/gs)].map(
            ([, item]) => text(item),
          ),
          expected,
        );
      }
      assert.deepEqual(
        [...html.matchAll(/<h3\b[^>]*>(.*?)<\/h3>/gs)].map(([, item]) =>
          text(item),
        ),
        [
          "Workshops",
          locale === "es" ? "Packs" : "Packages",
          "Galas",
          "Extras",
        ],
      );
      const anchors = tags(html, "a");
      assert.ok(
        anchors.some(
          (item) => item.href === "https://www.instagram.com/lumoraevents.app/",
        ),
      );
      assert.ok(
        anchors.some((item) => item.href === "mailto:info@lumoraevents.net"),
      );
      assert.ok(
        anchors.filter((item) => item.href === "#contacto").length >= 3,
      );
      assert.doesNotMatch(html, /€|\$\d|24\/7|Lorem ipsum|<video/);
    },
  );

  test(
    path + ": assets and local links resolve; CSS is landing-specific",
    async () => {
      const html = await readFile(file(path), "utf8");
      for (const anchor of tags(html, "a")) {
        const url = new URL(anchor.href, origin + path);
        if (url.origin !== origin) continue;
        const destination = await readFile(file(url.pathname), "utf8");
        if (url.hash)
          assert.ok(
            tags(destination, "[a-z][a-z0-9]*").some(
              (item) => item.id === decodeURIComponent(url.hash.slice(1)),
            ),
            anchor.href,
          );
      }
      const links = tags(html, "link");
      const meta = tags(html, "meta");
      for (const src of [
        ...tags(html, "img").map((item) => item.src),
        ...links
          .filter((item) =>
            ["icon", "apple-touch-icon", "stylesheet"].includes(item.rel),
          )
          .map((item) => item.href),
        meta.find((item) => item.property === "og:image").content,
      ]) {
        const url = new URL(src, origin);
        assert.equal(url.origin, origin, "no remote images, styles or fonts");
        assert.ok((await stat(file(url.pathname))).isFile(), src);
      }
      const styles = links.filter((item) => item.rel === "stylesheet");
      assert.equal(styles.length, 1);
      const css = await readFile(file(styles[0].href), "utf8");
      assert.match(css, /\.bd-page/);
      assert.doesNotMatch(css, /@layer|\.shell\{|\.button-primary\{/);
      for (const img of tags(html, "img")) {
        assert.ok(Object.hasOwn(img, "alt"));
        assert.ok(Number(img.width) > 0 && Number(img.height) > 0);
      }
    },
  );
}
