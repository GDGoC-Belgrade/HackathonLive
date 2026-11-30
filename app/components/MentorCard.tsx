import Link from 'next/link';
import { Mail } from 'lucide-react';
import type { Mentor } from '@/lib/types/mentors';
import { MENTOR_ROLE_LABELS } from '@/lib/mentors';
import { MentorAvatar } from '@/app/components/MentorAvatar';

export type MentorCardColor = 'blue' | 'yellow' | 'red' | 'green';

const cardColorMap: Record<MentorCardColor, string> = {
  blue: 'border-brand-blue bg-brand-blue/5',
  yellow: 'border-brand-yellow bg-brand-yellow/5',
  red: 'border-brand-red bg-brand-red/5',
  green: 'border-brand-green bg-brand-green/5',
};

const iconColorMap: Record<MentorCardColor, string> = {
  blue: 'text-brand-blue',
  yellow: 'text-brand-yellow',
  red: 'text-brand-red',
  green: 'text-brand-green',
};

interface Props {
  mentor: Mentor;
  color?: MentorCardColor;
}

export const MentorCard = ({ mentor, color = 'blue' }: Props) => {
  const iconColor = iconColorMap[color];

  return (
    <div
      className={`relative flex h-full min-w-0 flex-col items-center rounded-2xl border-2 p-3 text-center text-gray-900 shadow-sm transition active:scale-[0.98] ${cardColorMap[color]}`}
    >
      <MentorAvatar name={mentor.name} imageUrl={mentor.imageUrl} size={72} className="mb-2" />

      {/* The ::after overlay makes the whole card clickable */}
      <Link
        href={`/guests/${mentor.id}`}
        className="w-full font-semibold after:absolute after:inset-0 after:rounded-2xl"
      >
        {/* Long values are clamped, the full text stays available as a tooltip and on the details page */}
        <h3 title={mentor.name} className="line-clamp-2 break-words leading-snug">
          {mentor.name}
        </h3>
      </Link>

      {/* All roles of the mentor, e.g. Mentor + Speaker */}
      <ul aria-label="Roles" className="mt-1 flex flex-wrap justify-center gap-1">
        {mentor.eventRoles.map((role) => (
          <li
            key={role}
            className="rounded-full border border-gray-200 bg-white px-2 py-0.5 text-[10px] font-medium leading-tight text-gray-700"
          >
            {MENTOR_ROLE_LABELS[role]}
          </li>
        ))}
      </ul>

      <p title={mentor.role} className="mt-1.5 line-clamp-2 w-full break-words text-xs text-gray-600">
        {mentor.role}
      </p>
      {mentor.company && (
        <p title={mentor.company} className="w-full truncate text-xs font-medium text-gray-500">
          {mentor.company}
        </p>
      )}

      {/* mt-auto keeps the email row at the bottom, so cards in the same row line up */}
      {mentor.email && (
        <div className="mt-auto flex w-full flex-col gap-1.5 pt-3 text-left text-sm">
          <a
            href={`mailto:${mentor.email}`}
            aria-label={`Email ${mentor.name}`}
            className="relative z-10 -my-1.5 flex items-center gap-2 py-1.5 hover:underline"
          >
            <Mail className={`h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      )}
    </div>
  );
};
