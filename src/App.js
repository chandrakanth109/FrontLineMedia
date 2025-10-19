import React, { useEffect, useState } from "react";
import CompanyTable from "./components/CompanyTable";
import FilterBar from "./components/FilterBar";
import Pagination from "./components/Pagination";
import "./index.css";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const perPage = 3;

  // Fetch data from mock JSON
  useEffect(() => {
    fetch("/companies.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load data");
        return res.json();
      })
      .then((data) => {
        setCompanies(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Filtering logic
  const handleFilter = (search, location, industry) => {
    let data = companies.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );
    if (location) data = data.filter((c) => c.location === location);
    if (industry) data = data.filter((c) => c.industry === industry);
    setFiltered(data);
    setPage(1);
  };

  // Pagination
  const start = (page - 1) * perPage;
  const end = start + perPage;
  const paged = filtered.slice(start, end);

  // UI render
  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-4">Company Directory</h1>

      <FilterBar companies={companies} onFilter={handleFilter} />

      {loading && <p className="text-center text-blue-500">Loading companies...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          <CompanyTable companies={paged} />
          <Pagination
            currentPage={page}
            total={filtered.length}
            perPage={perPage}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}

export default App;
