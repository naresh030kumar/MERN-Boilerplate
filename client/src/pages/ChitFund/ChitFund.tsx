
import { useNavigate } from "react-router-dom";

function ChitFund() {
  const navigate = useNavigate();

  const modules = [
    {
      title: "Scheme Management",
      description:
        "Create, view and manage chit fund schemes.",
      icon: "📋",
      path: "/chit-fund/schemes",
      action: "Manage Schemes",
    },
    {
      title: "Member Management",
      description:
        "Add members and manage their scheme memberships.",
      icon: "👥",
      path: "/chit-fund/members",
      action: "Manage Members",
    },
    {
      title: "Instalment Management",
      description:
        "Track instalments, payments and outstanding amounts.",
      icon: "💰",
      path: "/chit-fund/installments",
      action: "View Instalments",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Chit Fund Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage schemes, members and instalments.
            </p>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            ← Dashboard
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-slate-800">
            Chit Fund Overview
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Select a module below to manage your chit fund operations.
          </p>
        </section>

        {/* Module Cards */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <div
              key={module.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
                {module.icon}
              </div>

              <h3 className="text-lg font-semibold text-slate-800">
                {module.title}
              </h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                {module.description}
              </p>

              <button
                onClick={() => navigate(module.path)}
                className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                {module.action} →
              </button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default ChitFund;
