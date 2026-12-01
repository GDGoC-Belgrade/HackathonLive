import { announcements } from "../../../schema";

type NewAnnouncement = typeof announcements.$inferInsert;

export const gamejamAnnouncements: Omit<NewAnnouncement, "id" | "hackathonId">[] =
  [];
