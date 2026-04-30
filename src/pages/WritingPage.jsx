import React from "react";
import { DetailsPanel } from "../components/DetailsPanel.jsx";
import { DiaryEditor } from "../components/DiaryEditor.jsx";
import { DiaryHeader } from "../components/DiaryHeader.jsx";
import { Sidebar } from "../components/Sidebar.jsx";

export function WritingPage({
  entries,
  filters,
  selectedEntry,
  selectedEntryId,
  visibleEntries,
  activeFilter,
  selectedDate,
  query,
  openCount,
  privateCount,
  onNavigateHome,
  onQueryChange,
  onCreateEntry,
  onFilterChange,
  onDateChange,
  onSelectEntry,
  onChangeEntry,
  onTogglePrivacy
}) {
  return (
    <div className="app-shell">
      <DiaryHeader
        entryCount={entries.length}
        query={query}
        onQueryChange={onQueryChange}
        onCreateEntry={onCreateEntry}
        onNavigateHome={onNavigateHome}
        showBrandCopy
        searchPlaceholder="내 일기 검색"
      />

      <div className="workspace">
        <Sidebar
          entries={visibleEntries}
          allEntries={entries}
          filters={filters}
          selectedEntryId={selectedEntryId}
          activeFilter={activeFilter}
          selectedDate={selectedDate}
          onFilterChange={onFilterChange}
          onDateChange={onDateChange}
          onSelectEntry={onSelectEntry}
        />

        <DiaryEditor entry={selectedEntry} onChangeEntry={onChangeEntry} onTogglePrivacy={onTogglePrivacy} />

        <DetailsPanel
          entry={selectedEntry}
          openCount={openCount}
          privateCount={privateCount}
          onChangeEntry={onChangeEntry}
        />
      </div>
    </div>
  );
}
