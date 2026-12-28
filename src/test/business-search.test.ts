import { describe, expect, it } from "vitest";
import { businessSearch, businessStructuredData } from "@/lib/business-search";
import { sitemapXML } from "@/lib/sitemap";

describe("Confirmed business data for search", () => {
  it("uses the actual contact email", () => {
    expect(businessSearch.email).toBe("refortecarcondicionado@gmail.com");
  });

  it("uses the actual WhatsApp number", () => {
    expect(businessSearch.telephone).toBe("+5511984006497");
  });

  it("uses the actual alternative telephone", () => {
    expect(businessSearch.alternativeTelephone).toBe("+5511953297921");
  });

  it("does not publish fictional ratings or provisional prices as business facts", () => {
    const graph = businessStructuredData("https://example.com/logo.png")["@graph"];
    expect(graph).toHaveLength(6);
    for (const entity of graph) {
      expect(entity).not.toHaveProperty("review");
      expect(entity).not.toHaveProperty("aggregateRating");
      expect(entity).not.toHaveProperty("offers");
    }
  });

  it("emits the public origin without an invented modification date", () => {
    const xml = sitemapXML(businessSearch.url, [{ path: "/" }]);
    expect(xml).toContain("<loc>https://refortec-reach-out.lovable.app/</loc>");
    expect(xml).not.toContain("<lastmod>");
  });

  it("rejects fragment URLs as independent sitemap pages", () => {
    expect(() => sitemapXML(businessSearch.url, [{ path: "/#servicos" }])).toThrow("Invalid sitemap path");
  });
});