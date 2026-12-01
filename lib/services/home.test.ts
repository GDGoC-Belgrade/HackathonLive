import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getHomeData } from "@/lib/services/home";

const hackathon = {
  id: 1,
  name: "HackathonLive",
  description: null,
  location: "Belgrade",
  startDate: "2026-10-10T08:00:00.000Z",
  endDate: "2026-10-12T18:00:00.000Z",
  status: "active",
};

const breaks = [
  {
    id: 1,
    title: "Breakfast",
    description: null,
    location: "Cafeteria",
    startTime: "2026-10-10T07:00:00.000Z",
    endTime: "2026-10-10T08:00:00.000Z",
  },
  {
    id: 2,
    title: "Coffee Break",
    description: null,
    location: "Lobby",
    startTime: "2026-10-10T10:00:00.000Z",
    endTime: "2026-10-10T10:30:00.000Z",
  },
  {
    id: 3,
    title: "Dinner",
    description: null,
    location: "Main Hall",
    startTime: "2026-10-10T18:00:00.000Z",
    endTime: "2026-10-10T19:00:00.000Z",
  },
];

function mockHomeResponse(lunchBreaks: unknown[]) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({ hackathon, upcomingEvent: null, lunchBreaks, announcements: [] }),
        { status: 200 },
      ),
    ),
  );
}

describe("getHomeData break selection", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("returns the break that is currently in progress", async () => {
    vi.setSystemTime(new Date("2026-10-10T10:15:00Z"));
    mockHomeResponse(breaks);

    const home = await getHomeData();

    expect(home?.lunchBreak?.title).toBe("Coffee Break");
    expect(home?.lunchBreak?.isOngoing).toBe(true);
    expect(home?.lunchBreak?.startTime).toBeInstanceOf(Date);
  });

  it("returns the next upcoming break between breaks", async () => {
    vi.setSystemTime(new Date("2026-10-10T12:00:00Z"));
    mockHomeResponse(breaks);

    const home = await getHomeData();

    expect(home?.lunchBreak?.title).toBe("Dinner");
    expect(home?.lunchBreak?.isOngoing).toBe(false);
  });

  it("returns null after the last break has ended", async () => {
    vi.setSystemTime(new Date("2026-10-10T19:00:00Z"));
    mockHomeResponse(breaks);

    const home = await getHomeData();

    expect(home?.lunchBreak).toBeNull();
  });

  it("returns null when there are no breaks", async () => {
    vi.setSystemTime(new Date("2026-10-10T12:00:00Z"));
    mockHomeResponse([]);

    const home = await getHomeData();

    expect(home?.lunchBreak).toBeNull();
  });
});
