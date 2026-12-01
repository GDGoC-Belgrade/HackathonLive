import { Coffee, Croissant, Soup, Timer, Utensils } from "lucide-react";
import { describe, expect, it } from "vitest";

import { BREAK_ICONS, getBreakType } from "@/lib/break-types";

describe("getBreakType", () => {
  it.each([
    ["Coffee Break", "coffee"],
    ["Breakfast", "breakfast"],
    ["Lunch", "lunch"],
    ["Dinner", "dinner"],
    ["Lunch Break - Day 2", "lunch"],
    ["COFFEE break", "coffee"],
    ["Breakfast & Coffee", "breakfast"],
  ] as const)("maps %s to %s", (title, type) => {
    expect(getBreakType(title)).toBe(type);
  });

  it("falls back to other for unknown break titles", () => {
    expect(getBreakType("Stretching session")).toBe("other");
    expect(getBreakType("")).toBe("other");
  });
});

describe("BREAK_ICONS", () => {
  it("has a matching icon for every break type and a default one", () => {
    expect(BREAK_ICONS).toEqual({
      coffee: Coffee,
      breakfast: Croissant,
      lunch: Utensils,
      dinner: Soup,
      other: Timer,
    });
  });
});
