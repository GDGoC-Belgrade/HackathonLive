import type { AnnouncementResponse } from "./services/announcements";
import type { HomeResponse } from "./services/home";
import type { Announcement } from "./types/announcements";
import { parseAnnouncement } from "./services/announcements";

export async function fetchAllAnnouncements(signal: AbortSignal): Promise<Announcement[]> {
    const res = await fetch('/api/announcements', {cache: 'no-store', signal});
    if (res.status === 404) return [];
    if (!res.ok) throw new Error(`Failed to refresh announcements (${res.status})`);
    const data: AnnouncementResponse[] = await res.json();
    return data.map(parseAnnouncement);
}

export async function fetchHomeAnnouncements(signal: AbortSignal): Promise<Announcement[]> {
  const res = await fetch('/api/home', { cache: 'no-store', signal });
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`Failed to refresh home announcements (${res.status})`);
  const data: HomeResponse = await res.json();
  return (data.announcements ?? []).map(parseAnnouncement);
}