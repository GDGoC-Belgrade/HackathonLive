// Vremena su u UTC (ISO 8601), pretvorena iz Europe/Belgrade (decembar = CET, UTC+1).
import type { lunchBreaks } from "../../../schema";

export const gamejamLunchBreaks = [
  {
    title: "Coffee Break",
    description: "Coffee, tea, water and light snacks for all participants.",
    startTime: new Date("2026-12-04T09:45:00.000Z"),
    endTime: new Date("2026-12-04T10:00:00.000Z"),
    location: "NTP",
  },
  {
    title: "Coffee Break",
    description: "Coffee, tea, water and light snacks for all participants.",
    startTime: new Date("2026-12-04T10:45:00.000Z"),
    endTime: new Date("2026-12-04T11:00:00.000Z"),
    location: "NTP",
  },
  {
    title: "Coffee Break",
    description: "Coffee, tea, water and light snacks for all participants.",
    startTime: new Date("2026-12-04T11:45:00.000Z"),
    endTime: new Date("2026-12-04T12:00:00.000Z"),
    location: "NTP",
  },
  {
    title: "Lunch",
    description: "Lunch break for all participants, refuel and get back to building.",
    startTime: new Date("2026-12-04T15:00:00.000Z"),
    endTime: new Date("2026-12-04T15:30:00.000Z"),
    location: "NTP",
  },
  {
    title: "Dinner",
    description: "Dinner for all participants before the evening coding session.",
    startTime: new Date("2026-12-04T20:00:00.000Z"),
    endTime: new Date("2026-12-04T20:30:00.000Z"),
    location: "NTP",
  },
  {
    title: "Breakfast",
    description: "Start day 3 with breakfast and coffee.",
    startTime: new Date("2026-12-05T08:00:00.000Z"),
    endTime: new Date("2026-12-05T08:30:00.000Z"),
    location: "NTP",
  },
  {
    title: "Coffee Break",
    description: "Coffee, tea, water and light snacks for all participants.",
    startTime: new Date("2026-12-05T09:45:00.000Z"),
    endTime: new Date("2026-12-05T10:00:00.000Z"),
    location: "NTP",
  },
  {
    title: "Lunch",
    description: "Lunch break for all participants.",
    startTime: new Date("2026-12-05T14:00:00.000Z"),
    endTime: new Date("2026-12-05T14:30:00.000Z"),
    location: "NTP",
  },
  {
    title: "Dinner",
    description: "Dinner for all participants. Fuel up for the final night of building.",
    startTime: new Date("2026-12-05T19:00:00.000Z"),
    endTime: new Date("2026-12-05T19:30:00.000Z"),
    location: "NTP",
  },
  {
    title: "Breakfast",
    description: "Final day breakfast before the submission deadline.",
    startTime: new Date("2026-12-06T08:00:00.000Z"),
    endTime: new Date("2026-12-06T08:30:00.000Z"),
    location: "NTP",
  },
] satisfies Omit<typeof lunchBreaks.$inferInsert, "id" | "hackathonId">[];
