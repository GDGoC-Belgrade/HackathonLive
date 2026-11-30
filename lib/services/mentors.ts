import { mockMentors } from '@/data/mockMentors';
import type { Mentor } from '@/lib/types/mentors';

// Privremeno vraća mock podatke dok BE-02 nije gotov.
// Kasnije se ovde vraća poziv na GET /api/mentors i GET /api/mentors/[id] (API rute se ne preimenuju, samo stranice su /guests),
// a stranice i komponente ostaju iste.
export async function getMentors(): Promise<Mentor[]> {
  return mockMentors;
}

export async function getMentor(id: string): Promise<Mentor | null> {
  return mockMentors.find((mentor) => String(mentor.id) === id) ?? null;
}
