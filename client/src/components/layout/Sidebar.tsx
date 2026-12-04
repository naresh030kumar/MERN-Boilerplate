
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type NavigationItem = {
  label: string;
  path: string;
  icon: string;
};

type NavigationModule = {
  label: string;
  path: string;
  icon: string;
  children: NavigationItem[];
};

const navigationModules: NavigationModule[] = [
  {
    label: "Chit Fund",
    path: "/chit-fund",
    icon: "◈",
    children: [
      {
        label: "Schemes",
        path: "/chit-fund/schemes",
        icon: "▤",
      },
      {
        label: "Members",
        path: "/chit-fund/members",
        icon: "♙",
      },
      {
        label: "Installments",
        path: "/chit-fund/installments",
        icon: "▣",
      },
    ],
  },
  {
    label: "User Management",
    path: "/user-management",
    icon: "♙",
    children: [
      {
        label: "All Users",
        path: "/user-management/users",
        icon: "♧",
      },
      {
        label: "Roles & Permissions",
        path: "/user-management/roles",
        icon: "♜",
      },
      {
        label: "Audit Logs",
        path: "/user-management/audit-logs",
        icon: "▤",
      },
    ],
  },
];

const futureModules = [
  { label: "Customer Management", icon: "♧" },
  { label: "Finance & Loans", icon: "₹" },
  { label: "Collections & Payments", icon: "⇄" },
  { label: "Reports & Analytics", icon: "▥" },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);

  const [expandedModules, setExpandedModules] = useState<string[]>(() => {
    return navigationModules
      .filter((module) =>
        location.pathname.startsWith(module.path)
      )
      .map((module) => module.label);
  });

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  const toggleModule = (moduleName: string) => {
    setExpandedModules((previous) =>
      previous.includes(moduleName)
        ? previous.filter((name) => name !== moduleName)
        : [...previous, moduleName]
    );
  };

  const isModuleExpanded = (moduleName: string) =>
    expandedModules.includes(moduleName);

  return (
    <aside
      className={`flex h-screen shrink-0 flex-col border-r border-slate-800 bg-[#071727] text-slate-300 transition-all duration-300 ${
        collapsed ? "w-[76px]" : "w-[270px]"
      }`}
    >
      {/* Brand and Collapse Button */}
      <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          title="Weblurex Finance"
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500 text-xl font-bold text-white shadow-lg shadow-blue-500/20">
            W
          </div>

          {!collapsed && (
            <div className="text-left">
              <h2 className="whitespace-nowrap text-sm font-bold tracking-wide text-white">
                FINTECH
              </h2>
              <p className="mt-0.5 whitespace-nowrap text-[10px] tracking-[2px] text-slate-400">
                APPLICATION
              </p>
            </div>
          )}
        </button>

        <button
          type="button"
          onClick={() => setCollapsed((previous) => !previous)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="ml-2 hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white lg:flex"
        >
          <span className="text-lg">
            {collapsed ? "»" : "«"}
          </span>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-6">
        {!collapsed && (
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-slate-500">
            Main Menu
          </p>
        )}

        {/* Dashboard */}
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          title={collapsed ? "Dashboard" : undefined}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
            isActive("/dashboard")
              ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
              : "text-slate-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center text-lg">
            ◫
          </span>

          {!collapsed && <span>Dashboard</span>}
        </button>

        {/* Implemented Modules */}
        {!collapsed && (
          <p className="mb-2 mt-7 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-slate-500">
            Modules
          </p>
        )}

        {navigationModules.map((module) => {
          const moduleActive = isActive(module.path);
          const moduleExpanded = isModuleExpanded(module.label);

          return (
            <div key={module.label}>
              <div
                className={`flex items-center rounded-lg transition ${
                  moduleActive
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => navigate(module.path)}
                  title={collapsed ? module.label : undefined}
                  className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left text-sm font-medium"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center text-lg">
                    {module.icon}
                  </span>

                  {!collapsed && (
                    <span className="truncate">{module.label}</span>
                  )}
                </button>

                {!collapsed && (
                  <button
                    type="button"
                    onClick={() => toggleModule(module.label)}
                    aria-label={`Toggle ${module.label} submenu`}
                    className="px-3 py-3 text-xs text-slate-400 transition hover:text-white"
                  >
                    {moduleExpanded ? "▾" : "▸"}
                  </button>
                )}
              </div>

              {/* Module Submenu */}
              {!collapsed && moduleExpanded && (
                <div className="ml-5 mt-1 space-y-1 border-l border-slate-700 pl-3">
                  {module.children.map((child) => (
                    <button
                      key={child.path}
                      type="button"
                      onClick={() => navigate(child.path)}
                      className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-xs transition ${
                        isActive(child.path)
                          ? "bg-blue-500/15 font-semibold text-blue-300"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="text-sm">{child.icon}</span>
                      <span>{child.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

      </nav>

      {/* Bottom Section */}
      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          title={collapsed ? "Settings" : undefined}
          disabled
          className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-500"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center text-lg">
            ⚙
          </span>

          {!collapsed && (
            <>
              <span className="flex-1 text-left">Settings</span>
              <span className="text-[9px]">Soon</span>
            </>
          )}
        </button>

        {!collapsed && (
          <p className="mt-3 px-3 pb-2 text-[10px] text-slate-600">
            Finance Management
          </p>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
