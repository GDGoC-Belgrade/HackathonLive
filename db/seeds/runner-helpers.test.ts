import { describe, expect, it } from "vitest";

import { filterNewAnnouncements } from "./runner-helpers";

describe("filterNewAnnouncements", () => {
  it("keeps only titles that do not already exist", () => {
    const announcements = [
      { title: "Existing", message: "Duplicate" },
      { title: "New", message: "First copy" },
      { title: "New", message: "Second copy" },
    ];

    expect(filterNewAnnouncements(announcements, ["Existing"])).toEqual([
      { title: "New", message: "First copy" },
    ]);
  });

  it("returns an empty list when there are no new announcements", () => {
    expect(filterNewAnnouncements([], ["Existing"])).toEqual([]);
  });
});
