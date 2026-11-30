'use client';

import { useState } from 'react';
import { Search, SearchX, Users } from 'lucide-react';
import type { Mentor } from '@/lib/types/mentors';
import { MENTOR_FILTERS, filterMentors, type MentorFilter } from '@/lib/mentors';
import { MentorCard, MentorCardColor } from '@/app/components/MentorCard';
import { StateMessage } from '@/app/components/StateMessage';

const CARD_COLORS: MentorCardColor[] = ['blue', 'yellow', 'red', 'green'];

interface Props {
  mentors: Mentor[];
}

export const MentorList = ({ mentors }: Props) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<MentorFilter>('all');

  const normalizedQuery = query.trim().toLowerCase();
  const filteredMentors = filterMentors(mentors, filter).filter((mentor) =>
    [mentor.name, mentor.role, mentor.company, mentor.bio]
      .filter((value): value is string => Boolean(value))
      .some((value) => value.toLowerCase().includes(normalizedQuery)),
  );

  const activeFilter = MENTOR_FILTERS.find((item) => item.value === filter) ?? MENTOR_FILTERS[0];

  return (
    <>
      <label className="mb-4 flex items-center gap-2 rounded-full bg-gray-100 px-4 py-3 focus-within:ring-2 focus-within:ring-brand-blue">
        <Search className="h-5 w-5 shrink-0 text-gray-500" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search guests, roles or companies"
          aria-label="Search guests"
          // text-base (16px) stops iOS Safari from zooming in on focus
          className="w-full min-w-0 bg-transparent text-base outline-none placeholder:text-sm placeholder:text-gray-500"
        />
      </label>

      <div role="group" aria-label="Filter guests by role" className="mb-5 flex flex-wrap gap-2">
        {MENTOR_FILTERS.map((item) => {
          const isActive = item.value === filter;
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setFilter(item.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition active:scale-[0.97] ${
                isActive ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {filteredMentors.length > 0 ? (
        // Two columns on most phones, one on very narrow screens (e.g. folded phones)
        <div className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3">
          {filteredMentors.map((mentor) => (
            // Color follows the mentor, so it stays the same while filtering
            <MentorCard
              key={mentor.id}
              mentor={mentor}
              color={CARD_COLORS[mentors.indexOf(mentor) % CARD_COLORS.length]}
            />
          ))}
        </div>
      ) : normalizedQuery ? (
        <StateMessage
          icon={SearchX}
          title="No guests found"
          description={`Nothing matches “${query.trim()}”. Try a different name, role or company.`}
          action={
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              Clear search
            </button>
          }
        />
      ) : (
        <StateMessage
          icon={Users}
          title={activeFilter.emptyTitle}
          description="Check back later or pick another category."
          action={
            filter !== 'all' ? (
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
              >
                Show all guests
              </button>
            ) : undefined
          }
        />
      )}
    </>
  );
};
