import React, { useState } from "react";

const AdvanceSearch = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    onSearch(searchTerm.toLowerCase()); // Pass search term to parent
  };

  return (
    <div className="advance-search">
      <input
        type="text"
        placeholder="Search Destination"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="form-control"
      />
      <button className="btn btn-primary mt-2" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
};

export default AdvanceSearch;
