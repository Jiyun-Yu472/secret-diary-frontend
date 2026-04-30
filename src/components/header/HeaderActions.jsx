import React from "react";
import { Plus } from "lucide-react";

export function HeaderActions({ onCreateEntry }) {
  return (
    <button className="primary-button" type="button" onClick={onCreateEntry}>
      <Plus size={18} />
      <span>새 일기</span>
    </button>
  );
}
