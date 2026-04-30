import React from "react";

export function WritingPageBrandCopy({ entryCount }) {
  return (
    <div className="brand-copy">
      <span>비밀 일기</span>
      <strong>일기 {entryCount}개</strong>
    </div>
  );
}
