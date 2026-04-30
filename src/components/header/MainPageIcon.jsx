import React from "react";
import { BookOpen } from "lucide-react";

export function MainPageIcon({ onNavigateHome }) {
  return (
    <button className="brand-mark" type="button" aria-label="메인 페이지로 이동" title="메인 페이지" onClick={onNavigateHome}>
      <BookOpen size={22} />
    </button>
  );
}
