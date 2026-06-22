import React, { useEffect, useState } from "react";
import { LockKeyhole, LockKeyholeOpen, Smile, Tag, X } from "lucide-react";

function parseTags(value) {
  return Array.from(
    new Set(
      value
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)
    )
  );
}

export function DetailsPanel({ entry, openCount, privateCount, onChangeEntry }) {
  const tags = entry.tags ?? [];
  const [tagText, setTagText] = useState(tags.join(", "));

  useEffect(() => {
    setTagText((entry.tags ?? []).join(", "));
  }, [entry.id, entry.tags]);

  function handleTagTextChange(value) {
    setTagText(value);
    onChangeEntry({ tags: parseTags(value) });
  }

  function removeTag(targetTag) {
    const nextTags = tags.filter((tag) => tag !== targetTag);
    setTagText(nextTags.join(", "));
    onChangeEntry({ tags: nextTags });
  }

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
        <label className="tag-edit-field">
          <Tag size={15} />
          <input
            value={tagText}
            onChange={(event) => handleTagTextChange(event.target.value)}
            aria-label="태그 편집"
            placeholder="예: 아침, 생각, 산책"
          />
        </label>
        <div className="tag-list tag-preview">
          {tags.length === 0 ? (
            <span className="tag-placeholder">태그 없음</span>
          ) : (
            tags.map((tag) => (
              <span key={tag}>
                <Tag size={14} />
                {tag}
                <button type="button" onClick={() => removeTag(tag)} aria-label={`${tag} 태그 삭제`}>
                  <X size={13} />
                </button>
              </span>
            ))
          )}
        </div>
      </div>

      <div className="reflection-box">
        <div className="mood-icon" aria-hidden="true">
          <Smile size={22} />
        </div>
        <div>
          <h2>오늘의 기분</h2>
          <strong>{entry.mood || "아직 입력하지 않음"}</strong>
          <p>이 일기는 {entry.content.length || 0}자로 저장되어 있습니다.</p>
        </div>
      </div>
    </section>
  );
}
