import { Coffee, Croissant, Soup, Timer, Utensils, type LucideIcon } from 'lucide-react';

export type BreakType = 'coffee' | 'breakfast' | 'lunch' | 'dinner' | 'other';

// Tip pauze se izvodi iz naziva, jer lunch_breaks tabela nema posebnu kolonu za tip.
// Obroci imaju prednost nad kafom ("Breakfast & Coffee" je doručak).
const KEYWORDS: [BreakType, string][] = [
  ['breakfast', 'breakfast'],
  ['lunch', 'lunch'],
  ['dinner', 'dinner'],
  ['coffee', 'coffee'],
];

export function getBreakType(title: string): BreakType {
  const normalized = title.toLowerCase();
  return KEYWORDS.find(([, keyword]) => normalized.includes(keyword))?.[0] ?? 'other';
}

export const BREAK_ICONS: Record<BreakType, LucideIcon> = {
  coffee: Coffee,
  breakfast: Croissant,
  lunch: Utensils,
  dinner: Soup,
  other: Timer,
};
