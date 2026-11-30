// Vremena su u UTC (ISO 8601), pretvorena iz Europe/Belgrade (decembar = CET, UTC+1).
import type { hackathons } from "../../../schema";

export const gamejamHackathon = {
  name: "GameJam",
  description: null,
  startDate: new Date("2026-12-04T12:00:00.000Z"),
  endDate: new Date("2026-12-06T12:00:00.000Z"),
  location: "NTP",
  status: "active",
} satisfies Omit<typeof hackathons.$inferInsert, "id">;
