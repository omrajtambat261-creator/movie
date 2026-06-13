import React, { useState } from "react";

function SearchBar({ searchShow }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    searchShow(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movie..."
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;