export type ScheduleEventType =
  | "check_in"
  | "ceremony"
  | "entertainment"
  | "showcase"
  | "networking"
  | "lecture"
  | "break"
  | "hackathon"
  | "food"
  | "deadline"
  | "presentation"
  | "workshop"
  | "meal"
  | "other";

export interface ScheduleEvent {
  id: number;
  title: string;
  startTime: string;
  endTime: string;
  location: string;
  description?: string;
  type: ScheduleEventType;
}