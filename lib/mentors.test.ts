import { describe, expect, it } from 'vitest';
import { mockMentors } from '@/data/mockMentors';
import { filterMentors } from '@/lib/mentors';
import type { Mentor } from '@/lib/types/mentors';

const ids = (mentors: Mentor[]) => mentors.map((mentor) => mentor.id);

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
