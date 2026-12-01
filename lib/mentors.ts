import type { EventRole, Mentor } from '@/lib/types/mentors';

export type MentorFilter = 'all' | EventRole;

export const MENTOR_ROLE_LABELS: Record<EventRole, string> = {
  mentor: 'Mentor',
  jury: 'Jury',
  speaker: 'Speaker',
};

export const MENTOR_FILTERS: { value: MentorFilter; label: string; emptyTitle: string }[] = [
  { value: 'all', label: 'All', emptyTitle: 'No guests yet' },
  { value: 'mentor', label: 'Mentors', emptyTitle: 'No mentors yet' },
  { value: 'jury', label: 'Jury', emptyTitle: 'No jury members yet' },
  { value: 'speaker', label: 'Speakers', emptyTitle: 'No speakers yet' },
];

// Osoba se pojavljuje u svakoj kategoriji kojoj pripada, a u All samo jednom (dedupe po id-ju)
export const filterMentors = (mentors: Mentor[], filter: MentorFilter): Mentor[] => {
  const seen = new Set<number>();

  return mentors.filter((mentor) => {
    if (seen.has(mentor.id)) return false;
    seen.add(mentor.id);
    return filter === 'all' || mentor.eventRoles.includes(filter);
  });
};
