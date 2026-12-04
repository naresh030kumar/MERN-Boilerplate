
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";

type ActionFilter =
  | "All"
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "ACTIVATE"
  | "DEACTIVATE";

function AuditLogs() {
  const logs = useSelector(
    (state: RootState) => state.auditLogs.logs
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] =
    useState<ActionFilter>("All");

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        log.entityName.toLowerCase().includes(search) ||
        log.performedBy.toLowerCase().includes(search) ||
        log.description.toLowerCase().includes(search) ||
        log.entityType.toLowerCase().includes(search);

      const matchesAction =
        actionFilter === "All" ||
        log.action === actionFilter;

      return matchesSearch && matchesAction;
    });
  }, [logs, searchTerm, actionFilter]);

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getActionStyle = (action: string) => {
    switch (action) {
      case "CREATE":
        return "bg-green-100 text-green-700";
      case "UPDATE":
        return "bg-blue-100 text-blue-700";
      case "DELETE":
        return "bg-red-100 text-red-700";
      case "ACTIVATE":
        return "bg-emerald-100 text-emerald-700";
      case "DEACTIVATE":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Audit Logs
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Monitor and review user and role management activities.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">
            Total Activities
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-gray-900">
            {logs.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">
            Filtered Activities
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-gray-900">
            {filteredLogs.length}
          </h2>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
        <input
          type="text"
          placeholder="Search by user, activity or description..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500 sm:flex-1"
        />

        <select
          value={actionFilter}
          onChange={(event) =>
            setActionFilter(event.target.value as ActionFilter)
          }
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="All">All Activities</option>
          <option value="CREATE">Create</option>
          <option value="UPDATE">Update</option>
          <option value="DELETE">Delete</option>
          <option value="ACTIVATE">Activate</option>
          <option value="DEACTIVATE">Deactivate</option>
        </select>
      </div>

      {/* Activity Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            Activity History
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Latest activities appear first.
          </p>
        </div>

        {filteredLogs.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <div className="text-3xl">📋</div>
            <h3 className="mt-3 font-medium text-gray-900">
              No activity records found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {logs.length === 0
                ? "Activities will appear here when staff or role management actions are performed."
                : "Try changing your search or activity filter."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-3 font-medium">Activity</th>
                  <th className="px-5 py-3 font-medium">Entity</th>
                  <th className="px-5 py-3 font-medium">Record</th>
                  <th className="px-5 py-3 font-medium">Performed By</th>
                  <th className="px-5 py-3 font-medium">Description</th>
                  <th className="px-5 py-3 font-medium">Date & Time</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getActionStyle(
                          log.action
                        )}`}
                      >
                        {log.action}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {log.entityType}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-900">
                        {log.entityName}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {log.entityId}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-700">
                      {log.performedBy}
                    </td>

                    <td className="max-w-xs px-5 py-4 text-gray-600">
                      {log.description}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                      {formatDate(log.timestamp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500">
        Currently, audit records are maintained in frontend Redux state.
        They will reset when the application is refreshed. Persistent
        audit history requires backend integration.
      </p>
    </div>
  );
}

export default AuditLogs;
