
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import type { RootState } from "../../store/store";

function UserManagement() {
  const navigate = useNavigate();

  const [expandedSections, setExpandedSections] = useState<number[]>([]);

  // Redux data
  const staffList = useSelector(
    (state: RootState) => state.userManagement.staff
  );

  const roles = useSelector(
    (state: RootState) => state.roles.roles
  );

  const auditLogs = useSelector(
    (state: RootState) => state.auditLogs.logs
  );

  // Staff statistics
  const totalStaff = staffList.length;

  const activeStaff = staffList.filter(
    (staff) => staff.status === "Active"
  ).length;

  const inactiveStaff = staffList.filter(
    (staff) => staff.status === "Inactive"
  ).length;

  // Role statistics
  const totalRoles = roles.length;

  const systemRoles = roles.filter(
    (role) => role.isSystem
  ).length;

  const customRoles = roles.filter(
    (role) => !role.isSystem
  ).length;

  // Audit statistics
  const totalActivities = auditLogs.length;

  const managementSections = [
    {
      id: 1,
      title: "All Users",
      subtitle: "Staff Account Management",
      description:
        "Information about staff accounts, their status and account management features.",
      icon: "👥",
      count: `${totalStaff} Staff Accounts`,
      features: [
        `Total Staff Accounts: ${totalStaff}`,
        `Active Staff: ${activeStaff}`,
        `Inactive Staff: ${inactiveStaff}`,
        "Create and manage staff accounts",
        "Maintain staff information",
        "Assign staff roles",
      ],
    },
    {
      id: 2,
      title: "Roles & Permissions",
      subtitle: "Access Control Management",
      description:
        "Information about available roles and permissions used to control application access.",
      icon: "🛡️",
      count: `${totalRoles} Configured Roles`,
      features: [
        `Total Configured Roles: ${totalRoles}`,
        `System Roles: ${systemRoles}`,
        `Custom Roles: ${customRoles}`,
        "Create custom roles",
        "Configure access permissions",
        "Manage existing roles",
      ],
    },
    {
      id: 3,
      title: "Audit Logs",
      subtitle: "User Activity Monitoring",
      description:
        "Information about activities recorded when staff accounts and roles are managed.",
      icon: "📋",
      count: `${totalActivities} Recorded Activities`,
      features: [
        `Total Recorded Activities: ${totalActivities}`,
        "Track staff account creation",
        "Monitor staff information updates",
        "Track role changes",
        "Monitor account activation and deactivation",
        "Maintain activity history",
      ],
    },
  ];

  const toggleSection = (sectionId: number) => {
    setExpandedSections((previous) =>
      previous.includes(sectionId)
        ? previous.filter((id) => id !== sectionId)
        : [...previous, sectionId]
    );
  };

  return (
    <div className="w-full">
      {/* Page Introduction */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Administration
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-800">
          Manage Your Team
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Manage staff accounts, control system access through roles and
          permissions, and keep track of activities performed by users.
        </p>
      </div>

      {/* Manage Your Team - Navigation */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-800">
          Manage Your Team
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Navigate to the section you want to manage.
        </p>
      </div>

      {/* Navigation Cards */}
      <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">

        {/* All Users Navigation */}
        <button
          type="button"
          onClick={() => navigate("/user-management/users")}
          className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-xl">
                👥
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Staff Management
                </p>

                <h3 className="font-semibold text-slate-800">
                  All Users
                </h3>
              </div>
            </div>

            <span className="text-xl font-bold text-slate-800">
              {totalStaff}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-4 text-sm">
            <span className="font-medium text-green-600">
              {activeStaff} Active
            </span>

            <span className="font-medium text-red-500">
              {inactiveStaff} Inactive
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-sm text-slate-500">
              Total Staff Members
            </span>

            <span className="text-sm font-medium text-blue-600">
              Manage Users →
            </span>
          </div>
        </button>

        {/* Roles Navigation */}
        <button
          type="button"
          onClick={() => navigate("/user-management/roles")}
          className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-purple-300 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-purple-50 text-xl">
                🛡️
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Access Management
                </p>

                <h3 className="font-semibold text-slate-800">
                  Roles & Permissions
                </h3>
              </div>
            </div>

            <span className="text-xl font-bold text-slate-800">
              {totalRoles}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-4 text-sm">
            <span className="font-medium text-purple-600">
              {systemRoles} System
            </span>

            <span className="font-medium text-green-600">
              {customRoles} Custom
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-sm text-slate-500">
              Total Configured Roles
            </span>

            <span className="text-sm font-medium text-purple-600">
              Manage Roles →
            </span>
          </div>
        </button>

        {/* Audit Logs Navigation */}
        <button
          type="button"
          onClick={() => navigate("/user-management/audit-logs")}
          className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-xl">
                📋
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Activity Monitoring
                </p>

                <h3 className="font-semibold text-slate-800">
                  Audit Logs
                </h3>
              </div>
            </div>

            <span className="text-xl font-bold text-slate-800">
              {totalActivities}
            </span>
          </div>

          <div className="mt-5 text-sm text-slate-500">
            {totalActivities > 0
              ? `${totalActivities} activities recorded in the system.`
              : "No activities recorded yet."}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-sm text-slate-500">
              Recorded Activities
            </span>

            <span className="text-sm font-medium text-amber-600">
              View Audit Logs →
            </span>
          </div>
        </button>
      </div>

      {/* Management Modules - Information Only */}
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-800">
          Management Modules
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Explore the information and capabilities available in each
          management area.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {managementSections.map((section) => {
          const isExpanded = expandedSections.includes(section.id);

          return (
            <div
              key={section.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              {/* Information Icon */}
              <div className="mb-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={isExpanded}
                  aria-label={`${
                    isExpanded ? "Collapse" : "Expand"
                  } ${section.title} information`}
                  title="Click to view information"
                  className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-2xl transition hover:bg-blue-50 hover:ring-2 hover:ring-blue-200"
                >
                  {section.icon}
                </button>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {section.count}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {section.title}
              </h3>

              <p className="mt-1 text-sm font-medium text-blue-600">
                {section.subtitle}
              </p>

              <p className="mt-4 text-sm leading-6 text-slate-500">
                {section.description}
              </p>

              {/* Expandable Information */}
              {isExpanded && (
                <div className="mt-5 rounded-lg border border-slate-100 bg-slate-50 p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Information & Features
                  </p>

                  <ul className="space-y-3">
                    {section.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <span className="mt-0.5 text-green-600">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Expand / Collapse */}
              <button
                type="button"
                onClick={() => toggleSection(section.id)}
                aria-expanded={isExpanded}
                className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-medium text-slate-600 transition hover:text-blue-600"
              >
                <span>
                  {isExpanded ? "Hide Information" : "View Information"}
                </span>

                <span>{isExpanded ? "⌃" : "⌄"}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Workflow Information */}
      <div className="mt-10 rounded-xl border border-blue-100 bg-blue-50/50 p-6">
        <h3 className="font-semibold text-slate-800">
          User Management Workflow
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Create staff accounts, assign appropriate roles and permissions,
          manage existing staff members, and monitor their activities
          through audit logs.
        </p>
      </div>
    </div>
  );
}

export default UserManagement;
