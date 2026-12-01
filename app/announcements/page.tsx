import { Suspense } from "react";
import { getAnnouncements } from "@/lib/services/announcements";
import { AnnouncementsListSkeleton } from "@/app/components/AnnouncementsListSkeleton";
import { BackLink } from "@/app/components/BackLink";
import { AnnouncementsLive } from "../components/AnnouncementsLive";

export const dynamic = "force-dynamic";

async function AnnouncementsList() {
  const announcements = await getAnnouncements();
  return <AnnouncementsLive initial={announcements} />
  
}

export default function AnnouncementsPage() {
  return (
    <div className="mx-auto max-w-md text-gray-900">
      <BackLink fallbackHref="/" label="Back" />
      <h1 className="mb-4 text-2xl font-bold">Announcements</h1>
      <Suspense fallback={<AnnouncementsListSkeleton />}>
        <AnnouncementsList />
      </Suspense>
    </div>
  );
}
