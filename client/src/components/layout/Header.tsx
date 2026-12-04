
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";
import { clearCredentials } from "../../store/slices/authSlice";
import authService from "../../services/authService";

function Header() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state: RootState) => state.auth.user);

  const [profileOpen, setProfileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const pageTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/chit-fund": "Chit Fund Management",
    "/chit-fund/schemes": "Scheme Management",
    "/chit-fund/members": "Member Management",
    "/chit-fund/installments": "Installment Management",
    "/user-management": "User & Role Management",
    "/user-management/users": "All Users",
    "/user-management/users/create": "Create User",
    "/user-management/roles": "Roles & Permissions",
    "/user-management/audit-logs": "Audit Logs",
  };

  const currentPath = location.pathname;

  const pageTitle =
    pageTitles[currentPath] ||
    (currentPath.includes("/manage")
      ? "Manage User"
      : "Finance Management");

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      dispatch(clearCredentials());
      navigate("/login", { replace: true });
    }
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchValue.trim().toLowerCase();

    if (!query) return;

    const searchablePages = [
      { keywords: ["dashboard", "home"], path: "/dashboard" },
      { keywords: ["chit fund", "chit"], path: "/chit-fund" },
      { keywords: ["scheme", "schemes"], path: "/chit-fund/schemes" },
      { keywords: ["member", "members"], path: "/chit-fund/members" },
      {
        keywords: ["installment", "installments"],
        path: "/chit-fund/installments",
      },
      {
        keywords: ["user management", "users", "staff"],
        path: "/user-management/users",
      },
      {
        keywords: ["role", "roles", "permissions"],
        path: "/user-management/roles",
      },
      {
        keywords: ["audit", "logs", "activity"],
        path: "/user-management/audit-logs",
      },
    ];

    const matchedPage = searchablePages.find((page) =>
      page.keywords.some((keyword) => keyword.includes(query) || query.includes(keyword))
    );

    if (matchedPage) {
      navigate(matchedPage.path);
      setSearchValue("");
    }
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-5 shadow-sm sm:px-8">
      {/* Page Title */}
      <div className="min-w-0">
        <p className="hidden text-xs text-slate-400 sm:block">
            Finance Apllication / Workspace
        </p>

        <h1 className="mt-1 truncate text-lg font-semibold text-slate-800 sm:text-xl">
          {pageTitle}
        </h1>
      </div>

      {/* Header Actions */}
      <div className="ml-4 flex items-center gap-3 sm:gap-5">
        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex"
        >
          <span className="text-lg text-slate-400">⌕</span>

          <input
            type="text"
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search pages..."
            className="w-36 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400 lg:w-48"
          />

          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">
            Enter
          </kbd>
        </form>

        {/* Notifications - UI placeholder */}
        <button
          type="button"
          title="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
        >
          ♧
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((previous) => !previous)}
            aria-expanded={profileOpen}
            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-100 sm:gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
              {initials}
            </div>

            <div className="hidden text-left sm:block">
              <p className="max-w-32 truncate text-xs font-semibold text-slate-800">
                {user?.name || "User"}
              </p>
              <p className="text-[10px] text-slate-400">
                {user?.role || "Staff"}
              </p>
            </div>

            <span className="hidden text-xs text-slate-400 sm:block">
              ▾
            </span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-14 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
              <div className="border-b border-slate-100 px-4 py-3">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {user?.name || "User"}
                </p>
                <p className="mt-1 truncate text-xs text-slate-400">
                  {user?.email || ""}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  handleLogout();
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-600 transition hover:bg-red-50"
              >
                <span>↪</span>
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
