import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DetailsPanel } from "../components/DetailsPanel.jsx";
import { DiaryEditor } from "../components/DiaryEditor.jsx";
import { WritingPageHeader } from "../components/header/WritingPageHeader.jsx";
import { Sidebar } from "../components/Sidebar.jsx";
import { filters } from "../constants/diaryOptions.js";
import { ROUTES } from "../constants/routes.js";
import { useDiary } from "../context/DiaryContext.jsx";
import { useFilteredEntries } from "../hooks/useFilteredEntries.js";

export function WritingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { entries, openCount, privateCount, createEntry, updateEntry, togglePrivacy } = useDiary();
  const [selectedId, setSelectedId] = useState(() => location.state?.selectedId ?? entries[0]?.id ?? "");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const selectedEntry = entries.find((entry) => entry.id === selectedId) ?? entries[0];
  const visibleEntries = useFilteredEntries(entries, { filter, selectedDate, query });

  useEffect(() => {
    if (visibleEntries.length === 0) return;
    if (!visibleEntries.some((entry) => entry.id === selectedId)) {
      setSelectedId(visibleEntries[0].id);
    }
  }, [selectedId, visibleEntries]);

  useEffect(() => {
    const routedSelectedId = location.state?.selectedId;
    if (!routedSelectedId || selectedId === routedSelectedId) return;
    if (entries.some((entry) => entry.id === routedSelectedId)) {
      setSelectedId(routedSelectedId);
    }
  }, [entries, location.state, selectedId]);

  function handleCreateEntry() {
    const nextEntry = createEntry();
    setSelectedId(nextEntry.id);
    setFilter("all");
    setSelectedDate("");
    setQuery("");
  }

  function handleChangeEntry(changes) {
    if (!selectedEntry) return;
    updateEntry(selectedEntry.id, changes);
  }

  function handleTogglePrivacy() {
    if (!selectedEntry) return;
    togglePrivacy(selectedEntry.id);
  }

  if (!selectedEntry) {
    return null;
  }

  return (
    <div className="app-shell">
      <WritingPageHeader
        entryCount={entries.length}
        query={query}
        onQueryChange={setQuery}
        onCreateEntry={handleCreateEntry}
        onNavigateHome={() => navigate(ROUTES.main)}
      />

      <div className="workspace">
        <Sidebar
          entries={visibleEntries}
          allEntries={entries}
          filters={filters}
          selectedEntryId={selectedEntry.id}
          activeFilter={filter}
          selectedDate={selectedDate}
          onFilterChange={setFilter}
          onDateChange={setSelectedDate}
          onSelectEntry={setSelectedId}
        />

        <DiaryEditor entry={selectedEntry} onChangeEntry={handleChangeEntry} onTogglePrivacy={handleTogglePrivacy} />

        <DetailsPanel
          entry={selectedEntry}
          openCount={openCount}
          privateCount={privateCount}
          onChangeEntry={handleChangeEntry}
        />
      </div>
    </div>
  );
}
