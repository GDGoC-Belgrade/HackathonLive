import { describe, expect, it } from "vitest";

import { scheduleEventTypeEnum } from "@/db/schema";

import { gamejamHackathon } from "./hackathon";
import { gamejamLunchBreaks } from "./lunch-breaks";
import { gamejamScheduleEvents } from "./schedule-events";

const belgradeDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Belgrade",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const VALID_TYPES: string[] = scheduleEventTypeEnum.enumValues;

type TimedRow = {
  title: string;
  description: string | null;
  startTime: Date;
  endTime: Date;
  location: string;
};

function expectValidRows(rows: TimedRow[]) {
  for (const row of rows) {
    expect(Number.isNaN(row.startTime.getTime()), row.title).toBe(false);
    expect(Number.isNaN(row.endTime.getTime()), row.title).toBe(false);
    expect(row.endTime.getTime(), row.title).toBeGreaterThanOrEqual(
      row.startTime.getTime(),
    );

    expect(row.title.trim(), row.title).toBe(row.title);
    expect(row.title.length, row.title).toBeGreaterThan(0);
    expect(row.location.trim(), row.title).toBe(row.location);
    expect(row.location.length, row.title).toBeGreaterThan(0);

    expect(row.description, row.title).not.toBe("");
    if (row.description !== null) {
      expect(row.description.trim(), row.title).toBe(row.description);
    }

    expect(row).not.toHaveProperty("id");
    expect(row).not.toHaveProperty("hackathonId");
  }
}

describe("GameJam hackathon seed", () => {
  it("has valid dates, location and status", () => {
    expect(gamejamHackathon.name).toBe("GameJam");
    expect(gamejamHackathon.location).toBe("NTP");
    expect(gamejamHackathon.status).toBe("active");
    expect(gamejamHackathon.startDate.toISOString()).toBe(
      "2026-12-04T12:00:00.000Z",
    );
    expect(gamejamHackathon.endDate.toISOString()).toBe(
      "2026-12-06T12:00:00.000Z",
    );
    expect(gamejamHackathon.startDate.getTime()).toBeLessThan(
      gamejamHackathon.endDate.getTime(),
    );
    expect(gamejamHackathon).not.toHaveProperty("id");
  });
});

describe("GameJam schedule events seed", () => {
  it("contains all 43 events from the official schedule", () => {
    expect(gamejamScheduleEvents).toHaveLength(43);
  });

  it("uses only allowed event types", () => {
    for (const event of gamejamScheduleEvents) {
      expect(VALID_TYPES, event.title).toContain(event.type);
    }
  });

  it("has valid rows without id or hackathonId", () => {
    expectValidRows(gamejamScheduleEvents);
  });

  it("contains a multi-day event", () => {
    const multiDay = gamejamScheduleEvents.filter(
      (event) =>
        belgradeDate.format(event.startTime) !==
        belgradeDate.format(event.endTime),
    );

    expect(multiDay.map((event) => event.title)).toContain("Hackathon Starts");
  });

  it("contains an event where startTime equals endTime", () => {
    const instant = gamejamScheduleEvents.filter(
      (event) => event.startTime.getTime() === event.endTime.getTime(),
    );

    expect(instant.map((event) => event.title)).toContain("Send Us Your Games");
  });

  it("contains overlapping events", () => {
    const overlaps = gamejamScheduleEvents.some((a, i) =>
      gamejamScheduleEvents.some(
        (b, j) =>
          i !== j &&
          a.startTime.getTime() < b.endTime.getTime() &&
          b.startTime.getTime() < a.endTime.getTime(),
      ),
    );

    expect(overlaps).toBe(true);
  });

  it("starts with the check-in on 3 December at 19:00 Belgrade time", () => {
    const [first] = gamejamScheduleEvents;

    expect(first.type).toBe("check_in");
    expect(first.startTime.toISOString()).toBe("2026-12-03T18:00:00.000Z");
  });
});

describe("GameJam lunch breaks seed", () => {
  it("contains all 10 breaks", () => {
    expect(gamejamLunchBreaks).toHaveLength(10);
  });

  it("has valid rows without id or hackathonId", () => {
    expectValidRows(gamejamLunchBreaks);
  });

  it("does not add new attributes to breaks", () => {
    for (const lunchBreak of gamejamLunchBreaks) {
      expect(Object.keys(lunchBreak).sort()).toEqual(
        ["description", "endTime", "location", "startTime", "title"],
      );
    }
  });

  it("matches a break or food event in the schedule for every break", () => {
    for (const lunchBreak of gamejamLunchBreaks) {
      const match = gamejamScheduleEvents.find(
        (event) =>
          (event.type === "break" || event.type === "food") &&
          event.startTime.getTime() === lunchBreak.startTime.getTime() &&
          event.endTime.getTime() === lunchBreak.endTime.getTime() &&
          event.location === lunchBreak.location,
      );

      expect(match, lunchBreak.startTime.toISOString()).toBeDefined();
    }
  });
});
