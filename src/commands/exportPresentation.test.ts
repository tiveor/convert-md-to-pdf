import { describe, it, expect } from "vitest";
import { buildPresentationHtml, hasMarpFrontMatter } from "./exportPresentation";

describe("buildPresentationHtml", () => {
  const deck = "---\nmarp: true\n---\n\n# One\n\n---\n\n# Two\n";

  it("renders one SVG per slide", () => {
    const html = buildPresentationHtml(deck, "file:///tmp/");
    expect(html.match(/<svg[^>]*data-marpit-svg/g)).toHaveLength(2);
  });

  it("leaves page breaks to Marp, so no blank page follows the last slide", () => {
    const html = buildPresentationHtml(deck, "file:///tmp/");
    expect(html).not.toMatch(/break-after:\s*page/);
    expect(html).toMatch(/section\{page-break-before:always;break-before:page\}/);
  });

  it("detects Marp front matter", () => {
    expect(hasMarpFrontMatter(deck)).toBe(true);
    expect(hasMarpFrontMatter("# Plain\n")).toBe(false);
  });
});
