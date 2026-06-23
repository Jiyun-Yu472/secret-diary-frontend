import React from "react";
import { Plus } from "lucide-react";
import { AuthActions } from "./AuthActions.jsx";

export function HeaderActions({ onCreateEntry }) {
  return (
    <div className="header-actions">
      <button className="primary-button" type="button" onClick={onCreateEntry}>
        <Plus size={18} />
        <span>새 일기</span>
      </button>
      <AuthActions />
    </div>
  );
}
