import { useMemo } from "react";

export function useFilteredEntries(entries, { filter, selectedDate, query }) {
  return useMemo(() => {
    const textQuery = query.trim().toLowerCase();

    return entries.filter((entry) => {
      const matchesFilter = filter === "all" || entry.privacy === filter;
      const matchesDate = !selectedDate || entry.date === selectedDate;
      const text = `${entry.title} ${entry.content} ${entry.tags.join(" ")}`.toLowerCase();
      const matchesQuery = !textQuery || text.includes(textQuery);

      return matchesFilter && matchesDate && matchesQuery;
    });
  }, [entries, filter, selectedDate, query]);
}
