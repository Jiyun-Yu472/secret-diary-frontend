import React from "react";
import { HeaderActions } from "./header/HeaderActions.jsx";
import { HeaderSearch } from "./header/HeaderSearch.jsx";
import { MainPageIcon } from "./header/MainPageIcon.jsx";
import { WritingPageBrandCopy } from "./header/WritingPageBrandCopy.jsx";

export function DiaryHeader({
  entryCount,
  query,
  onQueryChange,
  onCreateEntry,
  onNavigateHome,
  showBrandCopy = false,
  searchPlaceholder = "일기 검색"
}) {
  return (
    <header className={`topbar ${showBrandCopy ? "" : "topbar-main"}`}>
      <MainPageIcon onNavigateHome={onNavigateHome} />
      {showBrandCopy && <WritingPageBrandCopy entryCount={entryCount} />}
      <HeaderSearch query={query} onQueryChange={onQueryChange} placeholder={searchPlaceholder} />
      <HeaderActions onCreateEntry={onCreateEntry} />
    </header>
  );
}
