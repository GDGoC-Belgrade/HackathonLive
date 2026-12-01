import { CalendarClock, Clock, MapPin } from 'lucide-react';
import { CurrentBreak } from '@/lib/types/home';
import { BREAK_ICONS, getBreakType } from '@/lib/break-types';
import { formatDayTime, formatTime, timeUntil } from '@/lib/time';

interface Props {
  lunchBreak: CurrentBreak | null;
}

const StatusBadge = ({ isNow }: { isNow: boolean }) =>
  isNow ? (
    <span className="flex shrink-0 items-center gap-1 rounded-full bg-brand-green/10 px-2 py-0.5 text-xs font-semibold text-brand-green">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
      NOW
    </span>
  ) : (
    <span className="shrink-0 rounded-full bg-brand-blue/10 px-2 py-0.5 text-xs font-semibold text-brand-blue">NEXT</span>
  );

export const LunchBreakCard = ({ lunchBreak }: Props) => {
  if (!lunchBreak) {
    return (
      <section aria-label="Break" className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100">
            <CalendarClock className="h-5 w-5 text-gray-500" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-gray-900">No upcoming breaks</h2>
            <p className="text-sm text-gray-600">The next break will show up here.</p>
          </div>
        </div>
      </section>
    );
  }

  const Icon = BREAK_ICONS[getBreakType(lunchBreak.title)];
  const isNow = lunchBreak.isOngoing;
  const start = lunchBreak.startTime.toISOString();
  const end = lunchBreak.endTime.toISOString();

  return (
    <section aria-label="Break" className="rounded-2xl border border-gray-200 bg-white p-4 shadow-md">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue/10">
          <Icon className="h-5 w-5 text-brand-blue" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="line-clamp-2 font-semibold text-gray-900 break-words">{lunchBreak.title}</h2>
            <StatusBadge isNow={isNow} />
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-600">
            <Clock className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            <span className="break-words">
              {formatDayTime(start)} – {formatTime(end)}
            </span>
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-gray-600">
            <MapPin className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            <span className="min-w-0 break-words">{lunchBreak.location}</span>
          </p>
          <p className="mt-2 text-xs font-medium text-brand-blue">
            {isNow ? `Ends ${timeUntil(lunchBreak.endTime)}` : `Starts ${timeUntil(lunchBreak.startTime)}`}
          </p>
        </div>
      </div>
    </section>
  );
};
