import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MainPageHeader } from "../components/header/MainPageHeader.jsx";
import { PublicDiaryList } from "../components/main/PublicDiaryList.jsx";
import { ROUTES } from "../constants/routes.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useDiary } from "../context/DiaryContext.jsx";
import { usePublicEntries } from "../hooks/usePublicEntries.js";

export function MainPage() {
  const navigate = useNavigate();
  const { authenticated, login } = useAuth();
  const { entries, createEntry } = useDiary();
  const [query, setQuery] = useState("");
  const publicEntries = usePublicEntries(entries, query);

  function handleCreateEntry() {
    if (!authenticated) {
      login(`${window.location.origin}${ROUTES.write}`);
      return;
    }

    const nextEntry = createEntry();
    navigate(ROUTES.write, { state: { selectedId: nextEntry.id } });
  }

  return (
    <div className="app-shell">
      <MainPageHeader
        query={query}
        onQueryChange={setQuery}
        onCreateEntry={handleCreateEntry}
        onNavigateHome={() => navigate(ROUTES.main)}
      />

      <main className="main-page">
        <section className="main-heading">
          <div>
            <p>공개 일기 모아보기</p>
            <h1>다른 사람들의 공개 일기를 둘러보세요</h1>
          </div>
          <button className="secondary-button" type="button" onClick={() => navigate(ROUTES.write)}>
            내 일기장으로 이동
          </button>
        </section>

        <PublicDiaryList entries={publicEntries} />
      </main>
    </div>
  );
}
