
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import type { RootState } from "../../../store/store";
import type { StaffMember } from "../../../store/slices/userManagementSlice";

function UserList() {
  const navigate = useNavigate();

  // Get staff records from Redux
  const staffList = useSelector(
    (state: RootState) => state.userManagement.staff
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  // Filter staff members
  const filteredStaff = useMemo(() => {
    return staffList.filter((staff: StaffMember) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        staff.name.toLowerCase().includes(search) ||
        staff.email.toLowerCase().includes(search) ||
        staff.employeeId.toLowerCase().includes(search);

      const matchesRole =
        selectedRole === "All Roles" ||
        staff.role === selectedRole;

      const matchesStatus =
        selectedStatus === "All Status" ||
        staff.status === selectedStatus;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [staffList, searchTerm, selectedRole, selectedStatus]);

  // Summary counts from Redux
  const activeCount = staffList.filter(
    (staff) => staff.status === "Active"
  ).length;

  const inactiveCount = staffList.filter(
    (staff) => staff.status === "Inactive"
  ).length;

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedRole("All Roles");
    setSelectedStatus("All Status");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <button
                onClick={() => navigate("/user-management")}
                className="hover:text-blue-600"
              >
                User Management
              </button>

              <span>/</span>

              <span className="font-medium text-slate-800">
                All Users
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Staff Accounts
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all staff accounts in your organization.
            </p>
          </div>

          <button
            onClick={() => navigate("/user-management/users/create")}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <span className="text-lg">+</span>
            Create Staff Account
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Summary Cards */}
        <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Staff</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {staffList.length}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              All registered accounts
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Active Staff</p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {activeCount}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Currently active accounts
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Inactive Staff</p>

            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {inactiveCount}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Currently inactive accounts
            </p>
          </div>
        </div>

        {/* Staff List */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 p-5">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                All Staff Members
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage staff information, roles and account status.
              </p>
            </div>

            {/* Search and Filters */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="relative md:col-span-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  ⌕
                </span>

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search name, email or employee ID..."
                  className="w-full rounded-lg border border-slate-200 py-3 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-3 text-sm text-slate-600 outline-none focus:border-blue-500"
              >
                <option>All Roles</option>
                <option>Super Admin</option>
                <option>Finance Staff</option>
                <option>Chit Fund Staff</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-3 text-sm text-slate-600 outline-none focus:border-blue-500"
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4 font-semibold">
                    Staff Member
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Employee ID
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Role
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Department
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Status
                  </th>

                  <th className="px-5 py-4 text-center font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredStaff.length > 0 ? (
                  filteredStaff.map((staff) => (
                    <tr
                      key={staff.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                            {getInitials(staff.name)}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {staff.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              {staff.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-600">
                        {staff.employeeId}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                          {staff.role}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {staff.department}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                            staff.status === "Active"
                              ? "bg-green-50 text-green-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              staff.status === "Active"
                                ? "bg-green-500"
                                : "bg-slate-400"
                            }`}
                          />

                          {staff.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            title="View Staff"
                            onClick={() =>
                              navigate(
                                `/user-management/users/${staff.id}`
                              )
                            }
                            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
                          >
                            View
                          </button>

                          <button
                            title="Manage Staff"
                            onClick={() =>
                              navigate(
                                `/user-management/users/${staff.id}/manage`
                              )
                            }
                            className="rounded-lg border border-blue-200 px-3 py-2 text-xs font-medium text-blue-600 transition hover:bg-blue-50"
                          >
                            Manage
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-5 py-14 text-center">
                      <div className="text-3xl">🔍</div>

                      <p className="mt-3 font-semibold text-slate-700">
                        No staff members found
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Try changing your search or filter criteria.
                      </p>

                      <button
                        onClick={clearFilters}
                        className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
                      >
                        Clear all filters
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-4">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredStaff.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-700">
                {staffList.length}
              </span>{" "}
              staff members
            </p>

            <button
              onClick={() => navigate("/user-management")}
              className="text-sm font-medium text-slate-600 hover:text-blue-600"
            >
              Back to User Management
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default UserList;
