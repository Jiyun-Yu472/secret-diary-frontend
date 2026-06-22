import React from "react";
import { CalendarDays, Eye, EyeOff, LockKeyhole, LockKeyholeOpen, PenLine, Smile } from "lucide-react";
import { moods } from "../constants/diaryOptions.js";
import { TiptapDiaryEditor } from "./editor/TiptapDiaryEditor.jsx";
import { getEditorHtmlFromEntry } from "../utils/editorContent.js";

export function DiaryEditor({ entry, onChangeEntry, onTogglePrivacy }) {
  function handleEditorChange(nextContent) {
    onChangeEntry(nextContent);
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
          <input
            list="mood-options"
            value={entry.mood}
            onChange={(event) => onChangeEntry({ mood: event.target.value })}
            aria-label="기분"
            placeholder="오늘의 기분"
          />
          <datalist id="mood-options">
            {moods.map((mood) => (
              <option key={mood} value={mood} />
            ))}
          </datalist>
        </label>
      </div>

      <section className="writing-area">
        <span>
          <PenLine size={18} />
          일기 내용
        </span>
        <TiptapDiaryEditor key={entry.id} initialContent={getEditorHtmlFromEntry(entry)} onChange={handleEditorChange} />
      </section>
    </main>
  );
}
