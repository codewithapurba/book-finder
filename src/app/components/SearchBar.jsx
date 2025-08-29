import React, { useState } from "react";
import debounce from "../utils/debounce";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  const debouncedSearch = debounce((val) => {
    if (val.trim()) onSearch(val);
  }, 500);

  return (
    <div className="flex justify-center my-4">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search for books..."
        className="w-full sm:w-1/2 p-2 border rounded-lg shadow"
      />
    </div>
  );
};

export default SearchBar;
