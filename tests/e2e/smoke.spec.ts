// Smoke suite: every public page renders (200), chrome present,
// language switcher keeps the visitor on the same page in the new locale.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const config = JSON.parse(readFileSync(new URL("../../config.json", import.meta.url), "utf8"));

const HOMES: string[] = ["/", "/de/", "/fr/", "/it/", "/rm/"];

test.describe("smoke: locale homes", () => {
  for (const path of HOMES) {
    test(`home renders with chrome: ${path}`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      // H1 = the hero heading (mockup copy), site name lives in the header.
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("header")).toContainText(/Public AI/);
      await expect(page.locator(".site-header__logo")).toHaveAttribute(
        "src",
        "/assets/logos/logo-switzerland-en.png",
      );
      await expect(page.locator("footer")).toBeVisible();
      await expect(page.locator("main")).toBeVisible();
    });
  }
});

test.describe("smoke: key pages", () => {
  test("news index lists articles with cards", async ({ page }) => {
    await page.goto("/news/");
    const cards = page.locator(".news-card");
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test("news article renders title + content", async ({ page }) => {
    await page.goto("/de/news/2026-08-28-cooperative-founding/");
    await expect(page.locator("h1")).toContainText("Public AI Switzerland ist gegründet");
    await expect(page.locator(".mdx-body")).not.toBeEmpty();
  });

  test("team page shows the founding team and the development community", async ({ page }) => {
    await page.goto("/de/team/");
    const cards = page.locator(".mdx-body .team-card");
    expect(await cards.count()).toBe(10);
    await expect(page.locator(".mdx-body h2", { hasText: "Development Community" })).toBeVisible();
    const leadCard = page.locator(".mdx-body .team-card", { hasText: "Joshua Vargas" });
    await expect(leadCard.locator(".team-card__role")).toHaveText("ETH Zürich");
  });

  test("header buttons link to the members area and the demo chat", async ({ page }) => {
    await page.goto("/");
    const ctas = page.locator(".site-header__actions a.site-header__cta");
    await expect(ctas).toHaveCount(2);
    await expect(ctas.nth(0)).toContainText("Members Area");
    await expect(ctas.nth(0)).toHaveAttribute("href", "https://members.publicai.ch/");
    await expect(ctas.nth(1)).toContainText("Demo Chat");
    await expect(ctas.nth(1)).toHaveAttribute("href", "https://ask.publicai.ch");
  });

  test("header Members Area button is locale-aware on /de/", async ({ page }) => {
    await page.goto("/de/");
    const cta = page.locator(".site-header__actions a.site-header__cta").first();
    await expect(cta).toContainText("Mitgliederbereich");
    await expect(cta).toHaveAttribute("href", "https://members.publicai.ch/");
  });

  test("hero 'Become a member' button leads to the statutes-gated RaiseNow payment page", async ({ page }) => {
    await page.goto("/");
    const heroCta = page.locator(".home-hero__actions a.pill--primary");
    await expect(heroCta).toContainText("Become a member");
    await heroCta.click();
    await expect(page).toHaveURL(/\/members\/$/);
    const scrollBox = page.locator(".statutes-gate__scroll");
    await expect(scrollBox).toBeVisible();
    await expect(scrollBox).toContainText("Genossenschaft Public AI Switzerland");
    const checkbox = page.locator(".statutes-gate__input");
    await expect(checkbox).not.toBeChecked();
    await expect(page.locator("#rnw-solution-embed-mwssr")).toHaveCount(0);
    await checkbox.check();
    await expect(page.locator("#rnw-solution-embed-mwssr")).toBeAttached();
  });

  test("payment embed loads only after statutes agreement and follows the site locale", async ({ page }) => {
    // Stub the CDN module so no network is needed; capture the URL passed to render().
    await page.addInitScript(() => {
      const w = window as unknown as { SolutionEmbed?: unknown; __rnwUrl?: string };
      w.SolutionEmbed = {
        render: (_selector: string, options: { url: string }) => {
          w.__rnwUrl = options.url;
        },
      };
    });
    const rnwUrl = () => page.evaluate(() => (window as unknown as { __rnwUrl?: string }).__rnwUrl);

    await page.goto("/de/members/");
    expect(await rnwUrl()).toBeUndefined();
    await page.locator(".statutes-gate__input").check();
    await expect.poll(rnwUrl).toContain("lng=de");

    await page.goto("/members/");
    expect(await rnwUrl()).toBeUndefined();
    await page.locator(".statutes-gate__input").check();
    await expect.poll(rnwUrl).toContain("lng=en");

    // The mwssr solution ships de/en only: fr/it/rm fall back to English.
    await page.goto("/fr/members/");
    expect(await rnwUrl()).toBeUndefined();
    await page.locator(".statutes-gate__input").check();
    await expect.poll(rnwUrl).toContain("lng=en");
  });

  test("author routes respect the release switch", async ({ page }) => {
    if (config.news.authorsEnabled === false) {
      await page.goto("/news/");
      await expect(page.locator('a[href*="/authors/"]')).toHaveCount(0);
      await page.goto("/authors/");
      await expect(page.locator("h1")).toContainText("Page not found");
      return;
    }
    await page.goto("/authors/");
    const cards = page.locator(".author-card");
    expect(await cards.count()).toBeGreaterThan(0);
    await cards.first().click();
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".mdx-body")).toBeVisible();
  });

  test("statutes page renders chapters", async ({ page }) => {
    await page.goto("/de/statutes/");
    await expect(page.locator(".mdx-body")).not.toBeEmpty();
  });

  test("404 catch-all renders the localized 404 chrome", async ({ page }) => {
    await page.goto("/does-not-exist/");
    await expect(page.locator("h1")).toContainText(/Page not found|Seite nicht gefunden/);
  });

  test("404 is localized by URL prefix", async ({ page }) => {
    await page.goto("/de/does-not-exist/");
    await expect(page.locator("h1")).toContainText("Seite nicht gefunden");
  });

  test("static error stubs render the generic error page", async ({ page }) => {
    await page.goto("/500.html");
    await expect(page.locator("h1")).toContainText("Something went wrong");
    await page.goto("/503.html");
    await expect(page.locator("h1")).toContainText("Something went wrong");
  });
});

test.describe("language switcher", () => {
  test("switching from a content page keeps the visitor on the page in the new locale", async ({ page }) => {
    await page.goto("/de/mission/");
    // Switcher pills are BUTTONS with lang attrs (de, fr, it, rm — EN last).
    const fr = page.locator('.lang-switcher-row button[lang="fr"]');
    await fr.click();
    await expect(page).toHaveURL(/\/fr\/mission\//);
    await expect(page.locator(".site-header")).toBeVisible();
  });

  test("current locale is marked aria-current in the switcher", async ({ page }) => {
    await page.goto("/de/mission/");
    const current = page.locator('.lang-switcher-row button[aria-current="true"]');
    expect(await current.count()).toBe(1);
    await expect(current).toContainText("DE");
  });
});

test.describe("news interactions", () => {
  test("category filter narrows the listing IN PLACE (no navigation)", async ({ page }) => {
    await page.goto("/news/");
    const pills = page.locator(".news-filter button");
    expect(await pills.count()).toBeGreaterThan(1);
    const before = await page.locator(".news-card").count();
    // Click a category pill; the URL must stay on /news/ (in-place filter).
    await pills.nth(1).click();
    expect(page.url()).toMatch(/\/news\/$/);
    const after = await page.locator(".news-card").count();
    expect(after).toBeLessThanOrEqual(before);
    // Back to all.
    await pills.first().click();
    expect(await page.locator(".news-card").count()).toBe(before);
  });

  test("pagination controls are client-side and hidden on a single page", async ({ page }) => {
    await page.goto("/news/");
    // With the current seed content the feed fits one page: no controls.
    expect(await page.locator(".news-pagination").count()).toBe(0);
  });
});

test.describe("legacy English-slug migration", () => {
  for (const locale of ["en", "de", "fr", "it", "rm"]) {
    const prefix = locale === "en" ? "/" : `/${locale}/`;
    test(`old Contact URL redirects in ${locale}`, async ({ page }) => {
      await page.goto(`${prefix}kontakt/`);
      await expect(page).toHaveURL(new RegExp(`${prefix}contact/$`));
      await expect(page.locator(".mdx-body")).not.toBeEmpty();
    });
  }
});
