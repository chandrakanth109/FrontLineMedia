import React from "react";

export default function CompanyTable({ companies }) {
  if (!companies.length)
    return <p className="text-center text-gray-500">No companies found.</p>;

  return (
    <div className="overflow-x-auto mb-4">
      <table className="min-w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Industry</th>
            <th className="border px-4 py-2">Location</th>
            <th className="border px-4 py-2">Employees</th>
            <th className="border px-4 py-2">Founded</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c) => (
            <tr key={c.id} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{c.name}</td>
              <td className="border px-4 py-2">{c.industry}</td>
              <td className="border px-4 py-2">{c.location}</td>
              <td className="border px-4 py-2">{c.employees}</td>
              <td className="border px-4 py-2">{c.founded}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
