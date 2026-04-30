import React from "react";
import { LockKeyhole, LockKeyholeOpen, Sparkles, Tag } from "lucide-react";

export function DetailsPanel({ entry, openCount, privateCount, onChangeEntry }) {
  return (
    <section className="details-panel" aria-label="일기 상세 정보">
      <div className="stat-row">
        <div>
          <span>공개</span>
          <strong>{openCount}</strong>
        </div>
        <div>
          <span>비공개</span>
          <strong>{privateCount}</strong>
        </div>
      </div>

      <div className="access-box">
        <h2>공개 설정</h2>
        <div className="privacy-toggle" role="group" aria-label="공개 범위 설정">
          <button
            className={entry.privacy === "private" ? "active" : ""}
            type="button"
            onClick={() => onChangeEntry({ privacy: "private" })}
          >
            <LockKeyhole size={17} />
            비공개
          </button>
          <button
            className={entry.privacy === "open" ? "active" : ""}
            type="button"
            onClick={() => onChangeEntry({ privacy: "open" })}
          >
            <LockKeyholeOpen size={17} />
            공개
          </button>
        </div>
      </div>

      <div className="tag-box">
        <h2>태그</h2>
        <div className="tag-list">
          {entry.tags.map((tag) => (
            <span key={tag}>
              <Tag size={14} />
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="reflection-box">
        <Sparkles size={20} />
        <div>
          <h2>{entry.mood}</h2>
          <p>이 일기에 {entry.content.length || 0}자가 저장되어 있습니다.</p>
        </div>
      </div>
    </section>
  );
}
