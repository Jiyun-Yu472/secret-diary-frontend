import React from "react";
import { HeaderActions } from "./HeaderActions.jsx";
import { HeaderSearch } from "./HeaderSearch.jsx";
import { MainPageIcon } from "./MainPageIcon.jsx";

export function MainPageHeader({ query, onQueryChange, onCreateEntry, onNavigateHome }) {
  return (
    <header className="topbar topbar-main">
      <MainPageIcon onNavigateHome={onNavigateHome} />
      <HeaderSearch query={query} onQueryChange={onQueryChange} placeholder="공개 일기 검색" />
      <HeaderActions onCreateEntry={onCreateEntry} />
    </header>
  );
}
