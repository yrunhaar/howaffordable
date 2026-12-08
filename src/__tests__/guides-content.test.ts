import { describe, expect, it } from "vitest";
import routes from "@/generated/routes.json";
import { loadGuides } from "@family/guides/loader";

const guides = loadGuides();
const paths = new Set((routes as { path: string }[]).map((r) => r.path));
const slugs = new Set(guides.map((g) => g.slug));

describe("guide content", () => {
  it("loads and validates all guides", () => {
    expect(guides.length).toBe(6);
  });
  it("has no first-person prose", () => {
    for (const g of guides) expect(g.body, g.slug).not.toMatch(/\b(my calculation|we avoid)\b/i);
  });
  it("only links to published routes or other guides", () => {
    for (const g of guides) {
      const text = `${g.body} ${g.cta.href}`;
      for (const m of text.matchAll(/\]\((\/[^)#\s]*)\)|^(\/[^\s]*)$/gm)) {
        const p = m[1] ?? m[2]!;
        const ok = p.startsWith("/guides/") ? slugs.has(p.slice("/guides/".length)) : paths.has(p);
        expect(ok, `${g.slug}: ${p}`).toBe(true);
      }
      expect(paths.has(g.cta.href), `${g.slug} cta`).toBe(true);
    }
  });
});
