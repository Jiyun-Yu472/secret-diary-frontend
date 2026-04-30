import React from "react";
import { CalendarDays, Tag } from "lucide-react";
import { formatDate } from "../../data/diaryData.js";

export function PublicDiaryList({ entries }) {
  if (entries.length === 0) {
    return (
      <section className="empty-state">
        <h2>검색 결과가 없습니다</h2>
        <p>다른 검색어로 공개 일기를 찾아보세요.</p>
      </section>
    );
  }

  return (
    <section className="public-diary-list" aria-label="공개 일기 목록">
      {entries.map((entry) => (
        <PublicDiaryCard key={entry.id} entry={entry} />
      ))}
    </section>
  );
}

function PublicDiaryCard({ entry }) {
  const coverImage = entry.media?.[0];
  const plainContent = entry.content.replace(/\[\[media:[^\]]+\]\]/g, "").replace(/\n{3,}/g, "\n\n").trim();

  return (
    <article className="public-diary-card">
      <span className={`entry-accent ${entry.accent}`} aria-hidden="true" />
      <div className="public-diary-content">
        <div className="public-diary-top">
          <div>
            <strong>{entry.author}</strong>
            <span>{entry.authorNote}</span>
          </div>
        </div>

        {coverImage && (
          <div className="public-diary-cover">
            <img src={coverImage.src} alt={coverImage.name} />
          </div>
        )}

        <h2>{entry.title}</h2>
        <p>{plainContent}</p>

        <div className="public-diary-meta">
          <span>
            <CalendarDays size={14} />
            {formatDate(entry.date)}
          </span>
          <span>{entry.mood}</span>
        </div>

        <div className="tag-list">
          {entry.tags.map((tag) => (
            <span key={tag}>
              <Tag size={14} />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
