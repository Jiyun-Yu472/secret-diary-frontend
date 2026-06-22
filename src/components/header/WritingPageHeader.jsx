import React from "react";
import { HeaderActions } from "./HeaderActions.jsx";
import { HeaderSearch } from "./HeaderSearch.jsx";
import { MainPageIcon } from "./MainPageIcon.jsx";
import { WritingPageBrandCopy } from "./WritingPageBrandCopy.jsx";

export function WritingPageHeader({ entryCount, query, onQueryChange, onCreateEntry, onNavigateHome }) {
  return (
    <header className="topbar">
      <MainPageIcon onNavigateHome={onNavigateHome} />
      <WritingPageBrandCopy entryCount={entryCount} />
      <HeaderSearch query={query} onQueryChange={onQueryChange} placeholder="내 일기 검색" />
      <HeaderActions onCreateEntry={onCreateEntry} />
    </header>
  );
}
