import React from "react";
import { DiaryHeader } from "../components/DiaryHeader.jsx";
import { PublicDiaryList } from "../components/main/PublicDiaryList.jsx";

export function MainPage({ entries, query, onQueryChange, onCreateEntry, onNavigateHome, onNavigateWrite }) {
  return (
    <div className="app-shell">
      <DiaryHeader
        query={query}
        onQueryChange={onQueryChange}
        onCreateEntry={onCreateEntry}
        onNavigateHome={onNavigateHome}
        searchPlaceholder="공개 일기 검색"
      />

      <main className="main-page">
        <section className="main-heading">
          <div>
            <p>공개 일기 모아보기</p>
            <h1>다른 사람들의 공개 일기를 둘러보세요</h1>
          </div>
          <button className="secondary-button" type="button" onClick={onNavigateWrite}>
            내 일기장으로 이동
          </button>
        </section>

        <PublicDiaryList entries={entries} />
      </main>
    </div>
  );
}
