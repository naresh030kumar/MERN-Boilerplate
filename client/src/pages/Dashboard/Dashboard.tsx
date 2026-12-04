
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";
import { clearCredentials } from "../../store/slices/authSlice";
import authService from "../../services/authService";

function Dashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const staffList = useSelector(
    (state: RootState) => state.userManagement.staff
  );
  const roles = useSelector(
    (state: RootState) => state.roles.roles
  );
  const auditLogs = useSelector(
    (state: RootState) => state.auditLogs.logs
  );

  const activeStaff = staffList.filter(
    (staff) => staff.status === "Active"
  ).length;

  const recentActivities = auditLogs.slice(0, 5);

  const handleLogout = async () => {
    try {
      await authService.logout();
    } finally {
      dispatch(clearCredentials());
      navigate("/login", { replace: true });
    }
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const modules = [
    {
      title: "Chit Fund Management",
      description:
        "Manage chit fund schemes, members and installment activities.",
      icon: "💰",
      color: "bg-blue-50 text-blue-700",
      features: ["Schemes", "Members", "Installments"],
      path: "/chit-fund",
    },
    {
      title: "User & Role Management",
      description:
        "Manage staff accounts, configure permissions and monitor activities.",
      icon: "🛡️",
      color: "bg-purple-50 text-purple-700",
      features: ["All Users", "Roles & Permissions", "Audit Logs"],
      path: "/user-management",
    },
  ];

  const user = useSelector((state: RootState) => state.auth.user);

  const userRole =
    user?.role === "admin"
      ? "Admin"
      : user?.role === "user"
        ? "Staff"
        : user?.role || "Unknown";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Dashboard Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              {userRole}'s
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-800">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-slate-500">
                {user?.role || "Staff"}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] space-y-8 px-6 py-8 lg:px-10">
        {/* Welcome Section */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Welcome back, {user?.name || "User"}!
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Here's an overview of your finance management system.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            <p className="text-xs text-slate-500">
              Signed in as
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {user?.role || "Staff"}
            </p>
          </div>
        </section>

        {/* Overview Statistics */}
        <section>
          <div className="mb-5">
            <h3 className="text-lg font-bold text-slate-800">
              Overview
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Current application statistics.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {/* Total Staff */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-xl">
                  👥
                </div>
                <span className="text-xs font-medium text-slate-400">
                  USER MANAGEMENT
                </span>
              </div>

              <h4 className="mt-5 text-3xl font-bold text-slate-800">
                {staffList.length}
              </h4>
              <p className="mt-1 text-sm text-slate-500">
                Total Staff Members
              </p>
            </div>

            {/* Active Staff */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-xl">
                  ✓
                </div>
                <span className="text-xs font-medium text-slate-400">
                  USER MANAGEMENT
                </span>
              </div>

              <h4 className="mt-5 text-3xl font-bold text-slate-800">
                {activeStaff}
              </h4>
              <p className="mt-1 text-sm text-slate-500">
                Active Staff Members
              </p>
            </div>

            {/* Total Roles */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-50 text-xl">
                  🛡️
                </div>
                <span className="text-xs font-medium text-slate-400">
                  ACCESS CONTROL
                </span>
              </div>

              <h4 className="mt-5 text-3xl font-bold text-slate-800">
                {roles.length}
              </h4>
              <p className="mt-1 text-sm text-slate-500">
                Configured Roles
              </p>
            </div>

            {/* Audit Activities */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-xl">
                  📋
                </div>
                <span className="text-xs font-medium text-slate-400">
                  AUDIT LOGS
                </span>
              </div>

              <h4 className="mt-5 text-3xl font-bold text-slate-800">
                {auditLogs.length}
              </h4>
              <p className="mt-1 text-sm text-slate-500">
                Recorded Activities
              </p>
            </div>
          </div>
        </section>


        {/* Recent Activities */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-5">
            <div>
              <h3 className="font-bold text-slate-800">
                Recent Activities
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Latest recorded user and role management activities.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/user-management/audit-logs")}
              className="text-sm font-semibold text-blue-600 transition hover:text-blue-800"
            >
              View All →
            </button>
          </div>

          {recentActivities.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <div className="text-3xl">📋</div>
              <p className="mt-3 font-medium text-slate-700">
                No recent activities
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Activities will appear here when staff or role actions are performed.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-lg">
                      {activity.entityType === "Staff" ? "👤" : "🛡️"}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {activity.description}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        By {activity.performedBy} · {activity.entityType}
                      </p>
                    </div>
                  </div>

                  <span className="whitespace-nowrap text-xs text-slate-400">
                    {formatDate(activity.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
