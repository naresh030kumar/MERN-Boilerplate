
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function SchemeList() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedScheme, setSelectedScheme] = useState("All");

  // Temporary sample data
  const schemes = [
    {
      id: "SCH001",
      name: "Monthly Gold Scheme",
      contribution: 5000,
      members: 20,
      duration: "20 Months",
      status: "Active",
    },
    {
      id: "SCH002",
      name: "Premium Savings Scheme",
      contribution: 10000,
      members: 25,
      duration: "25 Months",
      status: "Active",
    },
    {
      id: "SCH003",
      name: "Standard Chit Scheme",
      contribution: 3000,
      members: 15,
      duration: "15 Months",
      status: "Inactive",
    },
  ];

  // Search and dropdown filtering
  const filteredSchemes = useMemo(() => {
    return schemes.filter((scheme) => {
      const matchesSearch =
        scheme.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scheme.name.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSelection =
        selectedScheme === "All" || scheme.id === selectedScheme;

      return matchesSearch && matchesSelection;
    });
  }, [searchTerm, selectedScheme]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedScheme("All");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Scheme Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              View and manage your chit fund schemes.
            </p>
          </div>

          <button
            onClick={() => navigate("/chit-fund")}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            ← Chit Fund
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Page Actions */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              All Schemes
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Total schemes: {schemes.length}
            </p>
          </div>

          <button
            onClick={() => navigate("/chit-fund/schemes/create")}
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + Create New Scheme
          </button>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">
            Search / Select Existing Scheme
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Search Input */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Search Scheme
              </label>

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by Scheme ID or Name"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500"
              />
            </div>

            {/* Existing Scheme Dropdown */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Select Existing Scheme
              </label>

              <select
                value={selectedScheme}
                onChange={(e) => setSelectedScheme(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500"
              >
                <option value="All">All Schemes</option>

                {schemes.map((scheme) => (
                  <option key={scheme.id} value={scheme.id}>
                    {scheme.id} - {scheme.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-500">
              Showing {filteredSchemes.length} of {schemes.length} schemes
            </p>

            <button
              onClick={clearFilters}
              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Scheme Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold">Scheme ID</th>
                  <th className="px-6 py-4 font-semibold">Scheme Name</th>
                  <th className="px-6 py-4 font-semibold">Contribution</th>
                  <th className="px-6 py-4 font-semibold">Members</th>
                  <th className="px-6 py-4 font-semibold">Duration</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredSchemes.length > 0 ? (
                  filteredSchemes.map((scheme) => (
                    <tr
                      key={scheme.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 font-medium text-slate-700">
                        {scheme.id}
                      </td>

                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {scheme.name}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        ₹{scheme.contribution.toLocaleString("en-IN")}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {scheme.members}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {scheme.duration}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            scheme.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {scheme.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() =>
                            navigate(`/chit-fund/schemes/${scheme.id}`)
                          }
                          className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                          View Details →
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      No schemes found. Try changing your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default SchemeList;
