
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import type { RootState } from "../../../store/store";

function ViewUser() {
  const navigate = useNavigate();
  const { userId } = useParams<{ userId: string }>();

  const staff = useSelector((state: RootState) =>
    state.userManagement.staff.find((user) => user.id === userId)
  );

  if (!staff) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <div className="text-4xl">👤</div>

        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Staff Member Not Found
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          The requested staff account could not be found.
        </p>

        <button
          onClick={() => navigate("/user-management/users")}
          className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to All Users
        </button>
      </div>
    );
  }

  const details = [
    { label: "Full Name", value: staff.name },
    { label: "Email Address", value: staff.email },
    { label: "Phone Number", value: staff.phone },
    { label: "Employee ID", value: staff.employeeId },
    { label: "Role", value: staff.role },
    { label: "Department", value: staff.department },
    { label: "Account Status", value: staff.status },
  ];

  const initials = staff.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
          <button
            onClick={() => navigate("/user-management")}
            className="hover:text-blue-600"
          >
            User Management
          </button>

          <span>/</span>

          <button
            onClick={() => navigate("/user-management/users")}
            className="hover:text-blue-600"
          >
            All Users
          </button>

          <span>/</span>

          <span className="font-medium text-slate-800">
            View Staff
          </span>
        </div>

        <h2 className="text-2xl font-bold text-slate-800">
          Staff Information
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          View the details of this staff account.
        </p>
      </div>

      {/* Staff Profile */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 p-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-xl font-bold text-blue-700">
            {initials}
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-800">
              {staff.name}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {staff.email}
            </p>

            <span
              className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                staff.status === "Active"
                  ? "bg-green-50 text-green-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {staff.status}
            </span>
          </div>
        </div>

        {/* Staff Details */}
        <div className="p-6">
          <h3 className="mb-5 text-lg font-semibold text-slate-800">
            Personal & Account Details
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="rounded-lg border border-slate-100 bg-slate-50 p-4"
              >
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  {detail.label}
                </p>

                <p className="mt-2 break-words text-sm font-semibold text-slate-700">
                  {detail.value || "Not available"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-between gap-3 border-t border-slate-200 p-6">
          <button
            onClick={() => navigate("/user-management/users")}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Back to All Users
          </button>

          <button
            onClick={() =>
              navigate(`/user-management/users/${staff.id}/manage`)
            }
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Manage Staff
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewUser;
