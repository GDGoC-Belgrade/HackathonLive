"use client";

import { Megaphone } from "lucide-react";
import { useAnnouncements } from "@/hooks/use-announcements";
import { fetchAllAnnouncements } from "@/lib/announcements-client";
import { Announcement } from "@/lib/types/announcements";
import { EmptyState } from "./states/EmptyState";
import { AnnouncementCard } from "./AnnouncementCard";

export function AnnouncementsLive({ initial }: { initial: Announcement[] }) {
  const announcements = useAnnouncements(initial, fetchAllAnnouncements);

  if (announcements.length === 0) {
    return (
      <EmptyState
        icon={Megaphone}
        title="No announcements yet"
        description="New updates from the organizers will appear here."
      />
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {announcements.map((announcement) => (
        <li key={announcement.id}>
          <AnnouncementCard announcement={announcement} />
        </li>
      ))}
    </ul>
  );
}