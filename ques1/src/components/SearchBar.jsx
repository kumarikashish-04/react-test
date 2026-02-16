import React from "react";

const SearchBar = ({ query, setQuery }) => {
  return (
    <input
      type="text"
      placeholder="Search users..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{ padding: "8px", width: "100%", marginBottom: "20px" }}
    />
  );
};

export default SearchBar;
