import React from "react";
import { Search } from "lucide-react";

export function HeaderSearch({ query, onQueryChange, placeholder }) {
  return (
    <label className="search-field">
      <Search size={18} aria-hidden="true" />
      <input
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder={placeholder}
        type="search"
      />
    </label>
  );
}
