// Unit tests for MDX internal-link extraction ( +/10.3):
// markdown links + CTA `to=` targets are collected from section bodies and
// verified against the slug set.
import { describe, expect, it } from "vitest";
import { extractMdxAssetLinks, extractMdxInternalLinks } from "~/lib/link-verification";

const BODY = `
Read [Mission](/mission) or [the news](/news).

<Callout variant="info">See [apertus](/apertus)</Callout>

<CTA title="M" to="ai-dialogue" />

<LinkRow links={[{ title: "X", to: "ghost-slug" }, { title: "Y", href: "https://a.ch" }]} />

Download [the paper](/assets/downloads/paper.pdf#page=2) or [the infographic](/assets/images/summary.png?v=1).

External [link](https://elsewhere.ch) and [mailto](mailto:a@b.ch) stay untouched.
`;

describe("extractMdxInternalLinks", () => {
  it("collects markdown internal links + CTA to= (incl. nested JSX props)", () => {
    const links = extractMdxInternalLinks(BODY, "x.mdx");
    const slugs = links.map((l) => l.target);
    expect(slugs).toContain("mission");
    expect(slugs).toContain("news");
    expect(slugs).toContain("apertus");
    expect(slugs).toContain("ai-dialogue");
    expect(slugs).toContain("ghost-slug");
    expect(links.every((l) => !l.target.startsWith("http"))).toBe(true);
  });

  it("excludes http/mailto/# targets", () => {
    const links = extractMdxInternalLinks(BODY, "x.mdx");
    expect(links.map((l) => l.target)).not.toContain("https://elsewhere.ch");
    expect(links.map((l) => l.target)).not.toContain("mailto:a@b.ch");
  });

  it("does not treat /assets/ files as page slugs", () => {
    const slugs = extractMdxInternalLinks(BODY, "x.mdx").map((l) => l.target);
    expect(slugs.some((s) => s.startsWith("assets/"))).toBe(false);
  });
});

describe("extractMdxAssetLinks", () => {
  it("collects /assets/ Markdown links without query or fragment", () => {
    const assets = extractMdxAssetLinks(BODY, "x.mdx").map((l) => l.target);
    expect(assets).toEqual(["/assets/downloads/paper.pdf", "/assets/images/summary.png"]);
  });
});
