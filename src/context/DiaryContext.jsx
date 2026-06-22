import React, { createContext, useContext, useMemo, useReducer } from "react";
import { initialEntries } from "../data/initialEntries.js";

const DiaryContext = createContext(null);

function createNewEntry() {
  const today = new Date().toISOString().slice(0, 10);

  return {
    id: `entry-${Date.now()}`,
    title: "제목 없는 일기",
    date: today,
    mood: "차분함",
    privacy: "private",
    tags: ["임시저장"],
    content: "",
    html: "<p></p>",
    media: [],
    accent: "violet"
  };
}

function diaryReducer(state, action) {
  switch (action.type) {
    case "create":
      return [action.entry, ...state];
    case "update":
      return state.map((entry) => (entry.id === action.entryId ? { ...entry, ...action.changes } : entry));
    case "togglePrivacy":
      return state.map((entry) =>
        entry.id === action.entryId ? { ...entry, privacy: entry.privacy === "open" ? "private" : "open" } : entry
      );
    default:
      return state;
  }
}

export function DiaryProvider({ children }) {
  const [entries, dispatch] = useReducer(diaryReducer, initialEntries);

  function createEntry() {
    const nextEntry = createNewEntry();
    dispatch({ type: "create", entry: nextEntry });
    return nextEntry;
  }

  function updateEntry(entryId, changes) {
    dispatch({ type: "update", entryId, changes });
  }

  function togglePrivacy(entryId) {
    dispatch({ type: "togglePrivacy", entryId });
  }

  const value = useMemo(() => {
    const openCount = entries.filter((entry) => entry.privacy === "open").length;

    return {
      entries,
      openCount,
      privateCount: entries.length - openCount,
      createEntry,
      updateEntry,
      togglePrivacy
    };
  }, [entries]);

  return <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>;
}

export function useDiary() {
  const context = useContext(DiaryContext);

  if (!context) {
    throw new Error("useDiary must be used inside DiaryProvider");
  }

  return context;
}
