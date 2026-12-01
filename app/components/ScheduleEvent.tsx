import { formatDayTime, formatTime } from '@/lib/time';
import { ScheduleEvent } from '@/lib/types/schedule';
import {
  AlarmClock,
  BadgeCheck,
  Code,
  Coffee,
  GraduationCap,
  MapPin,
  Megaphone,
  Music,
  Presentation,
  Rocket,
  Sparkles,
  Users,
  Utensils,
  type LucideIcon,
} from 'lucide-react';

type EventType = ScheduleEvent['type'];

interface EventStyle {
  icon: LucideIcon;
  cardBg: string;
  iconColor: string;
}


const BLUE = { cardBg: 'bg-brand-blue/10', iconColor: 'text-brand-blue' };
const RED = { cardBg: 'bg-brand-red/10', iconColor: 'text-brand-red' };
const YELLOW = { cardBg: 'bg-brand-yellow/10', iconColor: 'text-brand-yellow' };
const GREEN = { cardBg: 'bg-brand-green/10', iconColor: 'text-brand-green' };
const GRAY = { cardBg: 'bg-gray-100', iconColor: 'text-gray-500' };

const eventStyles: Record<EventType, EventStyle> = {
  check_in: { icon: BadgeCheck, ...BLUE },
  ceremony: { icon: Megaphone, ...BLUE },
  lecture: { icon: GraduationCap, ...BLUE },
  workshop: { icon: Code, ...RED },
  hackathon: { icon: Rocket, ...RED },
  presentation: { icon: Presentation, ...RED },
  deadline: { icon: AlarmClock, ...RED },
  food: { icon: Utensils, ...YELLOW },
  meal: { icon: Utensils, ...YELLOW },
  break: { icon: Coffee, ...YELLOW },
  entertainment: { icon: Music, ...GREEN },
  networking: { icon: Users, ...GREEN },
  showcase: { icon: Sparkles, ...GREEN },
  other: { icon: MapPin, ...GRAY },
};

const DEFAULT_STYLE: EventStyle = { icon: MapPin, ...GRAY };


const getBelgradeDay = (time: string) =>
  new Date(time).toLocaleDateString('en-CA', { timeZone: 'Europe/Belgrade' });

const getBelgradeWeekday = (time: string) =>
  new Date(time).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'Europe/Belgrade' });

interface Props {
  event: ScheduleEvent;
  showDay?: boolean;
}

export const ScheduleEventCard = ({ event, showDay = false }: Props) => {
  const { icon: Icon, cardBg, iconColor } = eventStyles[event.type] ?? DEFAULT_STYLE;
  const start = formatTime(event.startTime);
  const end = formatTime(event.endTime);

  let timeLabel: string;
  if (event.startTime === event.endTime) {

    timeLabel = start;
  } else if (getBelgradeDay(event.startTime) === getBelgradeDay(event.endTime)) {
    timeLabel = `${start} – ${end}`;
  } else {

    timeLabel = `${start} – ${getBelgradeWeekday(event.endTime)} ${end}`;
  }

  return (
    <div className={`flex items-center gap-3 rounded-2xl p-4 shadow-sm text-gray-900 ${cardBg}`}>
      <Icon className={`h-6 w-6 shrink-0 ${iconColor}`} aria-hidden="true" />
      <div className="min-w-0">
        <p className="whitespace-nowrap text-xs font-semibold text-gray-600">
          {showDay ? formatDayTime(event.startTime) : timeLabel}
        </p>
        <h3 className="font-semibold break-words">{event.title}</h3>
        <p className="text-sm text-gray-600 break-words">({event.location})</p>
      </div>
    </div>
  );
};
