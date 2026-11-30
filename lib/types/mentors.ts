export type EventRole = "mentor" | "jury" | "speaker";

export interface Mentor {
  id: number;
  hackathonId: number;
  name: string;
  role: string;
  company: string | null;
  bio: string | null;
  imageUrl: string | null;
  phoneNumber: string | null;
  email: string | null;
  linkedinUrl: string | null;
  eventRoles: EventRole[];
  projectUrls: string[] | null;
}