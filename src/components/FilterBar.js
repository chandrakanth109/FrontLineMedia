import React, { useState, useEffect } from "react";

export default function FilterBar({ companies, onFilter }) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");

  const uniqueLocations = [...new Set(companies.map((c) => c.location))];
  const uniqueIndustries = [...new Set(companies.map((c) => c.industry))];

  useEffect(() => {
    onFilter(search, location, industry);
  }, [search, location, industry]);

  const handleReset = () => {
    setSearch("");
    setLocation("");
    setIndustry("");
  };

  return (
    <div className="flex flex-wrap gap-4 justify-center mb-6">
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 rounded w-60"
      />
      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border px-3 py-2 rounded w-40"
      >
        <option value="">All Locations</option>
        {uniqueLocations.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>

      <select
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        className="border px-3 py-2 rounded w-40"
      >
        <option value="">All Industries</option>
        {uniqueIndustries.map((i) => (
          <option key={i} value={i}>{i}</option>
        ))}
      </select>

      <button
        onClick={handleReset}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Reset
      </button>
    </div>
  );
}
