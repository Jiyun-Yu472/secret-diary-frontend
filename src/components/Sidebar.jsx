import React from "react";
import { CalendarDays, Eye, EyeOff } from "lucide-react";
import { formatDate } from "../data/diaryData.js";
import { DiaryDateFilter } from "./sidebar/DiaryDateFilter.jsx";

export function Sidebar({
  entries,
  allEntries,
  filters,
  selectedEntryId,
  activeFilter,
  selectedDate,
  onFilterChange,
  onDateChange,
  onSelectEntry
}) {
  return (
    <aside className="sidebar" aria-label="일기 목록">
      <DiaryDateFilter entries={allEntries} selectedDate={selectedDate} onDateChange={onDateChange} />

      <div className="filter-tabs" role="tablist" aria-label="일기 필터">
        {filters.map((item) => (
          <button
            key={item.id}
            className={activeFilter === item.id ? "active" : ""}
            type="button"
            onClick={() => onFilterChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="entry-list">
        {entries.length === 0 ? (
          <div className="entry-empty">
            <strong>일기를 찾을 수 없어요</strong>
            <span>검색어나 날짜 필터를 다시 확인해보세요.</span>
          </div>
        ) : (
          entries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              selected={selectedEntryId === entry.id}
              onSelect={() => onSelectEntry(entry.id)}
            />
          ))
        )}
      </div>
    </aside>
  );
}

function EntryCard({ entry, selected, onSelect }) {
  return (
    <button className={`entry-card ${selected ? "selected" : ""}`} type="button" onClick={onSelect}>
      <span className={`entry-accent ${entry.accent}`} aria-hidden="true" />
      <span className="entry-main">
        <span className="entry-title-row">
          <strong>{entry.title}</strong>
          {entry.privacy === "open" ? <Eye size={16} /> : <EyeOff size={16} />}
        </span>
        <span className="entry-excerpt">{entry.content || "작성 중인 일기"}</span>
        <span className="entry-meta">
          <CalendarDays size={14} />
          {formatDate(entry.date)}
        </span>
      </span>
    </button>
  );
}
