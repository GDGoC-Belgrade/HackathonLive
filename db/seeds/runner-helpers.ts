export function filterNewAnnouncements<T extends { title: string }>(
  announcements: readonly T[],
  existingTitles: readonly string[],
): T[] {
  const titles = new Set(existingTitles);

  return announcements.filter(({ title }) => {
    if (titles.has(title)) {
      return false;
    }

    titles.add(title);
    return true;
  });
}

