import React from "react";
import { CalendarDays, Eye, EyeOff, LockKeyhole, LockKeyholeOpen, PenLine, Smile } from "lucide-react";
import { moods } from "../data/diaryData.js";
import {
  BlockDiaryEditor,
  getBlocksText,
  getMediaFromBlocks,
  normalizeDiaryBlocks
} from "./editor/BlockDiaryEditor.jsx";

export function DiaryEditor({ entry, onChangeEntry, onTogglePrivacy }) {
  const blocks = normalizeDiaryBlocks(entry);

  function handleBlocksChange(nextBlocks) {
    onChangeEntry({
      blocks: nextBlocks,
      content: getBlocksText(nextBlocks),
      media: getMediaFromBlocks(nextBlocks)
    });
  }

  return (
    <main className="editor-panel">
      <div className="editor-header">
        <div>
          <span className={`privacy-pill ${entry.privacy}`}>
            {entry.privacy === "open" ? <LockKeyholeOpen size={15} /> : <LockKeyhole size={15} />}
            {entry.privacy === "open" ? "공개" : "비공개"}
          </span>
          <input
            className="title-input"
            value={entry.title}
            onChange={(event) => onChangeEntry({ title: event.target.value })}
            aria-label="일기 제목"
          />
        </div>
        <button className="status-button" type="button" onClick={onTogglePrivacy}>
          {entry.privacy === "open" ? <EyeOff size={18} /> : <Eye size={18} />}
          <span>{entry.privacy === "open" ? "비공개로 변경" : "공개로 변경"}</span>
        </button>
      </div>

      <div className="meta-grid">
        <label className="meta-control">
          <CalendarDays size={18} />
          <span>날짜</span>
          <input value={entry.date} onChange={(event) => onChangeEntry({ date: event.target.value })} type="date" />
        </label>

        <label className="meta-control">
          <Smile size={18} />
          <span>기분</span>
          <select value={entry.mood} onChange={(event) => onChangeEntry({ mood: event.target.value })}>
            {moods.map((mood) => (
              <option key={mood} value={mood}>
                {mood}
              </option>
            ))}
          </select>
        </label>
      </div>

      <section className="writing-area">
        <span>
          <PenLine size={18} />
          일기 내용
        </span>
        <BlockDiaryEditor
          blocks={blocks}
          onChange={handleBlocksChange}
          placeholder="오늘 마음속에 남은 일을 자유롭게 적어보세요."
        />
      </section>
    </main>
  );
}
