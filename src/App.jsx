import React, { useEffect, useMemo, useState } from "react";
import { MainPage } from "./pages/MainPage.jsx";
import { WritingPage } from "./pages/WritingPage.jsx";
import { communityEntries, filters, initialEntries } from "./data/diaryData.js";

function App() {
  const [route, setRoute] = useState(() => window.location.pathname);
  const [entries, setEntries] = useState(initialEntries);
  const [selectedId, setSelectedId] = useState(initialEntries[0].id);
  const [filter, setFilter] = useState("all");
  const [writeQuery, setWriteQuery] = useState("");
  const [publicQuery, setPublicQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    function handlePopState() {
      setRoute(window.location.pathname);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigate(path) {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setRoute(path);
  }

  const selectedEntry = entries.find((entry) => entry.id === selectedId) ?? entries[0];

  const visibleEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesFilter = filter === "all" || entry.privacy === filter;
      const matchesDate = !selectedDate || entry.date === selectedDate;
      const text = `${entry.title} ${entry.content} ${entry.tags.join(" ")}`.toLowerCase();
      return matchesFilter && matchesDate && text.includes(writeQuery.toLowerCase());
    });
  }, [entries, filter, selectedDate, writeQuery]);

  useEffect(() => {
    if (route !== "/write" || visibleEntries.length === 0) return;
    if (!visibleEntries.some((entry) => entry.id === selectedId)) {
      setSelectedId(visibleEntries[0].id);
    }
  }, [route, selectedId, visibleEntries]);

  const publicEntries = useMemo(() => {
    const myPublicEntries = entries
      .filter((entry) => entry.privacy === "open")
      .map((entry) => ({
        ...entry,
        author: "나",
        authorNote: "내가 공개한 일기"
      }));

    const textQuery = publicQuery.toLowerCase();
    return [...myPublicEntries, ...communityEntries].filter((entry) => {
      const text = `${entry.title} ${entry.content} ${entry.tags.join(" ")} ${entry.author}`.toLowerCase();
      return text.includes(textQuery);
    });
  }, [entries, publicQuery]);

  const openCount = entries.filter((entry) => entry.privacy === "open").length;
  const privateCount = entries.length - openCount;

  function updateSelectedEntry(changes) {
    setEntries((current) =>
      current.map((entry) => (entry.id === selectedEntry.id ? { ...entry, ...changes } : entry))
    );
  }

  function createEntry() {
    const today = new Date().toISOString().slice(0, 10);
    const nextEntry = {
      id: `entry-${Date.now()}`,
      title: "제목 없는 일기",
      date: today,
      mood: "차분함",
      privacy: "private",
      tags: ["임시저장"],
      content: "",
      media: [],
      accent: "violet"
    };

    setEntries((current) => [nextEntry, ...current]);
    setSelectedId(nextEntry.id);
    setFilter("all");
    setSelectedDate("");
    setWriteQuery("");
    navigate("/write");
  }

  function togglePrivacy() {
    updateSelectedEntry({
      privacy: selectedEntry.privacy === "open" ? "private" : "open"
    });
  }

  if (route === "/write") {
    return (
      <WritingPage
        entries={entries}
        filters={filters}
        selectedEntry={selectedEntry}
        selectedEntryId={selectedEntry.id}
        visibleEntries={visibleEntries}
        activeFilter={filter}
        selectedDate={selectedDate}
        query={writeQuery}
        openCount={openCount}
        privateCount={privateCount}
        onNavigateHome={() => navigate("/")}
        onQueryChange={setWriteQuery}
        onCreateEntry={createEntry}
        onFilterChange={setFilter}
        onDateChange={setSelectedDate}
        onSelectEntry={setSelectedId}
        onChangeEntry={updateSelectedEntry}
        onTogglePrivacy={togglePrivacy}
      />
    );
  }

  return (
    <MainPage
      entries={publicEntries}
      query={publicQuery}
      onQueryChange={setPublicQuery}
      onCreateEntry={createEntry}
      onNavigateHome={() => navigate("/")}
      onNavigateWrite={() => navigate("/write")}
    />
  );
}

export default App;
