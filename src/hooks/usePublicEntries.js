import { useMemo } from "react";
import { communityEntries } from "../data/communityEntries.js";

export function usePublicEntries(entries, query) {
  return useMemo(() => {
    const myPublicEntries = entries
      .filter((entry) => entry.privacy === "open")
      .map((entry) => ({
        ...entry,
        author: "나",
        authorNote: "내가 공개한 일기"
      }));

    const textQuery = query.trim().toLowerCase();
    const mergedEntries = [...myPublicEntries, ...communityEntries];

    if (!textQuery) {
      return mergedEntries;
    }

    return mergedEntries.filter((entry) => {
      const text = `${entry.title} ${entry.content} ${entry.tags.join(" ")} ${entry.author}`.toLowerCase();
      return text.includes(textQuery);
    });
  }, [entries, query]);
}
