import { and, asc, eq } from "drizzle-orm";
import { db } from "../index";
import { mentors } from "../schema";
import { getActiveHackathon } from "./hackathons";

import type { Mentor } from "../../lib/types/mentors";

export function toValidMentor(row: Mentor): Mentor | null {
  const name = row.name.trim();
  const role = row.role.trim();

  if (!name || !role || row.eventRoles.length === 0) {
    console.warn(`Skipping invalid mentor with id ${row.id}`);
    return null;
  }

  const projectUrls = (row.projectUrls ?? [])
    .map((url) => url.trim())
    .filter((url) => url !== "");

  return {
    id: row.id,
    hackathonId: row.hackathonId,
    name,
    role,
    company: row.company?.trim() || null,
    bio: row.bio?.trim() || null,
    imageUrl: row.imageUrl?.trim() || null,
    phoneNumber: row.phoneNumber?.trim() || null,
    email: row.email?.trim() || null,
    linkedinUrl: row.linkedinUrl?.trim() || null,
    eventRoles: row.eventRoles,
    projectUrls: projectUrls.length > 0 ? projectUrls : null,
  };
}

export async function getActiveHackathonMentors() {
  const activeHackathon = await getActiveHackathon();

  if (!activeHackathon) {
    return null;
  }

  const rows = await db
    .select()
    .from(mentors)
    .where(eq(mentors.hackathonId, activeHackathon.id))
    .orderBy(asc(mentors.name));

  return rows
    .map(toValidMentor)
    .filter((mentor): mentor is Mentor => mentor !== null);
}

export async function getMentorByIdAndHackathonId(
  id: number,
  hackathonId: number,
) {
  const [mentor] = await db
    .select()
    .from(mentors)
    .where(and(eq(mentors.id, id), eq(mentors.hackathonId, hackathonId)))
    .limit(1);

  return mentor ? toValidMentor(mentor) : null;
}

export async function getActiveHackathonMentorById(id: number) {
  const activeHackathon = await getActiveHackathon();

  if (!activeHackathon) {
    return { error: "NO_ACTIVE_HACKATHON" } as const;
  }

  // A mentor from another hackathon is treated the same as a missing one
  const mentor = await getMentorByIdAndHackathonId(id, activeHackathon.id);

  if (!mentor) {
    return { error: "MENTOR_NOT_FOUND" } as const;
  }

  return { mentor };
}
