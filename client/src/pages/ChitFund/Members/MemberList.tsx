
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function MemberList() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedScheme, setSelectedScheme] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  // Temporary sample data
  const members = [
    {
      id: "MEM001",
      name: "Arun Kumar",
      phone: "9876543210",
      scheme: "Monthly Gold Scheme",
      joinDate: "01 Jan 2026",
      status: "Active",
    },
    {
      id: "MEM002",
      name: "Priya Devi",
      phone: "9876543211",
      scheme: "Premium Savings Scheme",
      joinDate: "05 Feb 2026",
      status: "Active",
    },
    {
      id: "MEM003",
      name: "Karthik Raj",
      phone: "9876543212",
      scheme: "Monthly Gold Scheme",
      joinDate: "10 Jan 2026",
      status: "Inactive",
    },
    {
      id: "MEM004",
      name: "Divya Lakshmi",
      phone: "9876543213",
      scheme: "Standard Chit Scheme",
      joinDate: "15 Mar 2025",
      status: "Active",
    },
  ];

  const schemes = [
    "Monthly Gold Scheme",
    "Premium Savings Scheme",
    "Standard Chit Scheme",
  ];

  // Search and filter members
  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        member.id.toLowerCase().includes(search) ||
        member.name.toLowerCase().includes(search) ||
        member.phone.includes(search);

      const matchesScheme =
        selectedScheme === "All" ||
        member.scheme === selectedScheme;

      const matchesStatus =
        selectedStatus === "All" ||
        member.status === selectedStatus;

      return matchesSearch && matchesScheme && matchesStatus;
    });
  }, [searchTerm, selectedScheme, selectedStatus]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedScheme("All");
    setSelectedStatus("All");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Member Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              View and manage chit fund scheme members.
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
              All Members
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredMembers.length} of {members.length} members
            </p>
          </div>

          <button
            onClick={() => navigate("/chit-fund/members/add")}
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + Add New Member
          </button>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-slate-800">
              Search and Filters
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Find members using their details, scheme, or status.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Search */}
            <div>
              <label
                htmlFor="memberSearch"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Search Member
              </label>

              <input
                id="memberSearch"
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search ID, name, or phone..."
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Scheme Filter */}
            <div>
              <label
                htmlFor="schemeFilter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Filter by Scheme
              </label>

              <select
                id="schemeFilter"
                value={selectedScheme}
                onChange={(event) => setSelectedScheme(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="All">All Schemes</option>

                {schemes.map((scheme) => (
                  <option key={scheme} value={scheme}>
                    {scheme}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label
                htmlFor="statusFilter"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Filter by Status
              </label>

              <select
                id="statusFilter"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Member Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold">Member ID</th>
                  <th className="px-6 py-4 font-semibold">Member Name</th>
                  <th className="px-6 py-4 font-semibold">Phone Number</th>
                  <th className="px-6 py-4 font-semibold">Scheme</th>
                  <th className="px-6 py-4 font-semibold">Join Date</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredMembers.length > 0 ? (
                  filteredMembers.map((member) => (
                    <tr
                      key={member.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 font-medium text-slate-700">
                        {member.id}
                      </td>

                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {member.name}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {member.phone}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {member.scheme}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {member.joinDate}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            member.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {member.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center"
                    >
                      <p className="font-semibold text-slate-700">
                        No members found
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        Try changing your search or filter criteria.
                      </p>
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

export default MemberList;
