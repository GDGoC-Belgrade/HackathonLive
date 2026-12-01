import { describe, expect, it } from 'vitest';
import { filterMentors } from '@/lib/mentors';
import type { EventRole, Mentor } from '@/lib/types/mentors';

const mentor = (id: number, eventRoles: EventRole[]): Mentor => ({
  id,
  hackathonId: 1,
  name: `Guest ${id}`,
  role: 'Developer',
  company: null,
  bio: null,
  imageUrl: null,
  phoneNumber: null,
  email: null,
  linkedinUrl: null,
  eventRoles,
  projectUrls: null,
});

// Test podaci: jedna uloga, više uloga i sve tri uloge
const mockMentors: Mentor[] = [
  mentor(1, ['mentor']),
  mentor(2, ['mentor', 'speaker']),
  mentor(3, ['jury']),
  mentor(4, ['mentor', 'jury', 'speaker']),
];

const ids = (mentors: Mentor[]) => mentors.map((mentor) => mentor.id);

const mockMentors: Mentor[] = [
  {
    id: 1,
    hackathonId: 1,
    name: 'Multi-role guest',
    role: 'Mentor',
    company: null,
    bio: null,
    imageUrl: null,
    phoneNumber: null,
    email: null,
    linkedinUrl: null,
    eventRoles: ['mentor', 'jury', 'speaker'],
    projectUrls: null,
  },
  {
    id: 2,
    hackathonId: 1,
    name: 'Mentor only',
    role: 'Mentor',
    company: null,
    bio: null,
    imageUrl: null,
    phoneNumber: null,
    email: null,
    linkedinUrl: null,
    eventRoles: ['mentor'],
    projectUrls: null,
  },
];

describe('filterMentors', () => {
  it('all returns every guest exactly once', () => {
    expect(ids(filterMentors(mockMentors, 'all'))).toEqual(ids(mockMentors));
  });

  it('all removes duplicated guests', () => {
    const duplicated = [...mockMentors, mockMentors[1]];
    expect(ids(filterMentors(duplicated, 'all'))).toEqual(ids(mockMentors));
  });

  it.each(['mentor', 'jury', 'speaker'] as const)('%s returns only guests with that role', (role) => {
    const result = filterMentors(mockMentors, role);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((mentor) => mentor.eventRoles.includes(role))).toBe(true);
  });

  it('shows a guest with several roles in each matching category', () => {
    const multi = mockMentors.find((mentor) => mentor.eventRoles.length === 3)!;
    expect(ids(filterMentors(mockMentors, 'mentor'))).toContain(multi.id);
    expect(ids(filterMentors(mockMentors, 'jury'))).toContain(multi.id);
    expect(ids(filterMentors(mockMentors, 'speaker'))).toContain(multi.id);
  });

  it('returns an empty list for a category without guests', () => {
    const onlyMentors = mockMentors.filter((mentor) => mentor.eventRoles.every((role) => role === 'mentor'));
    expect(filterMentors(onlyMentors, 'jury')).toEqual([]);
  });
});
