import { describe, it, expect } from "vitest";
import { cn, slugify, truncate, formatFileSize } from "../utils";

describe("Utils", () => {
  describe("cn", () => {
    it("should merge class names", () => {
      expect(cn("foo", "bar")).toBe("foo bar");
    });

    it("should handle conditional classes", () => {
      expect(cn("foo", false && "bar", "baz")).toBe("foo baz");
    });
  });

  describe("slugify", () => {
    it("should convert text to slug", () => {
      expect(slugify("Hello World")).toBe("hello-world");
    });

    it("should remove accents", () => {
      expect(slugify("Café français")).toBe("cafe-francais");
    });

    it("should remove special characters", () => {
      expect(slugify("Hello! World?")).toBe("hello-world");
    });
  });

  describe("truncate", () => {
    it("should truncate long text", () => {
      expect(truncate("Hello World", 5)).toBe("Hello...");
    });

    it("should not truncate short text", () => {
      expect(truncate("Hello", 10)).toBe("Hello");
    });
  });

  describe("formatFileSize", () => {
    it("should format bytes", () => {
      expect(formatFileSize(0)).toBe("0 B");
      expect(formatFileSize(1024)).toBe("1 KB");
      expect(formatFileSize(1024 * 1024)).toBe("1 MB");
    });
  });
});

