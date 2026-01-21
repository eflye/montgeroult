import { describe, it, expect } from "vitest";
import { slugify, formatDate, truncate } from "@/lib/utils";

describe("Utils", () => {
  describe("slugify", () => {
    it("should convert text to slug", () => {
      expect(slugify("Hello World")).toBe("hello-world");
      expect(slugify("Café Paris")).toBe("cafe-paris");
      expect(slugify("  Multiple   Spaces  ")).toBe("multiple-spaces");
    });
  });

  describe("truncate", () => {
    it("should truncate long text", () => {
      expect(truncate("Hello World", 5)).toBe("Hello...");
      expect(truncate("Short", 10)).toBe("Short");
    });
  });

  describe("formatDate", () => {
    it("should format date", () => {
      const date = new Date("2026-01-21");
      const formatted = formatDate(date, "fr-FR");
      expect(formatted).toContain("2026");
    });
  });
});
