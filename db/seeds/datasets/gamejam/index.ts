import { gamejamAnnouncements } from "./announcements";
import { gamejamHackathon } from "./hackathon";
import { gamejamLunchBreaks } from "./lunch-breaks";
import { gamejamMentors } from "./mentors";
import { gamejamQuests } from "./quests";
import { gamejamScheduleEvents } from "./schedule-events";

export const gamejamDataset = {
  hackathon: gamejamHackathon,
  scheduleEvents: gamejamScheduleEvents,
  lunchBreaks: gamejamLunchBreaks,
  mentors: gamejamMentors,
  quests: gamejamQuests,
  announcements: gamejamAnnouncements,
};
