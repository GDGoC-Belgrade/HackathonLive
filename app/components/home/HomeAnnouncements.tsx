"use client";

import { useAnnouncements } from "@/hooks/use-announcements";
import { fetchHomeAnnouncements } from "@/lib/announcements-client";
import { Announcement } from "@/lib/types/announcements";
import { AnnouncementsSection } from "./AnnouncementsSection";

export function HomeAnnouncements({ initial }: { initial: Announcement[] }) {
  const announcements = useAnnouncements(initial, fetchHomeAnnouncements);
  return <AnnouncementsSection announcements={announcements} />;
}