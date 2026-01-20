import React from "react";

export default function FilterControls({ filter, setFilter }) {
  return (
    <div className="filter-buttons">
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Watched")}>Watched</button>
      <button onClick={() => setFilter("Unwatched")}>Unwatched</button>
    </div>
  );
}