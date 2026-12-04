
import { useNavigate, useParams } from "react-router-dom";

function SchemeDetails() {
  const navigate = useNavigate();
  const { schemeId } = useParams();

  // Temporary sample data
  const schemes = [
    {
      id: "SCH001",
      name: "Monthly Gold Scheme",
      contribution: 5000,
      members: 20,
      duration: "20 Months",
      frequency: "Monthly",
      startDate: "01 Jan 2026",
      endDate: "01 Aug 2027",
      status: "Active",
      rules: "Monthly contribution must be paid before the due date.",
    },
    {
      id: "SCH002",
      name: "Premium Savings Scheme",
      contribution: 10000,
      members: 25,
      duration: "25 Months",
      frequency: "Monthly",
      startDate: "01 Feb 2026",
      endDate: "01 Mar 2028",
      status: "Active",
      rules: "Members should complete their monthly contributions.",
    },
    {
      id: "SCH003",
      name: "Standard Chit Scheme",
      contribution: 3000,
      members: 15,
      duration: "15 Months",
      frequency: "Monthly",
      startDate: "01 Mar 2025",
      endDate: "01 May 2026",
      status: "Inactive",
      rules: "Scheme currently inactive.",
    },
  ];

  const scheme = schemes.find((item) => item.id === schemeId);

  if (!scheme) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Scheme Not Found
        </h2>

        <p className="mt-2 text-slate-500">
          The requested scheme does not exist.
        </p>

        <button
          onClick={() => navigate("/chit-fund/schemes")}
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Back to Schemes
        </button>
      </div>
    );
  }

  const details = [
    { label: "Scheme ID", value: scheme.id },
    { label: "Scheme Name", value: scheme.name },
    {
      label: "Contribution Amount",
      value: `₹${scheme.contribution.toLocaleString("en-IN")}`,
    },
    { label: "Maximum Members", value: scheme.members },
    { label: "Contribution Frequency", value: scheme.frequency },
    { label: "Duration", value: scheme.duration },
    { label: "Start Date", value: scheme.startDate },
    { label: "End Date", value: scheme.endDate },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Scheme Details
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View complete information about this scheme.
            </p>
          </div>

          <button
            onClick={() => navigate("/chit-fund/schemes")}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            ← Back to Schemes
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Scheme Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {scheme.name}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Scheme ID: {scheme.id}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
              scheme.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-slate-200 text-slate-600"
            }`}
          >
            {scheme.status}
          </span>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Contribution Amount
            </p>

            <h3 className="mt-2 text-2xl font-bold text-slate-800">
              ₹{scheme.contribution.toLocaleString("en-IN")}
            </h3>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Maximum Members
            </p>

            <h3 className="mt-2 text-2xl font-bold text-slate-800">
              {scheme.members}
            </h3>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Scheme Duration
            </p>

            <h3 className="mt-2 text-2xl font-bold text-slate-800">
              {scheme.duration}
            </h3>
          </div>
        </div>

        {/* Scheme Information */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-6 text-lg font-semibold text-slate-800">
            Scheme Information
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {details.map((detail) => (
              <div key={detail.label}>
                <p className="text-sm text-slate-500">
                  {detail.label}
                </p>

                <p className="mt-2 font-semibold text-slate-800">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Scheme Rules */}
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-3 text-lg font-semibold text-slate-800">
            Scheme Rules / Notes
          </h3>

          <p className="text-sm leading-7 text-slate-600">
            {scheme.rules}
          </p>
        </section>

        {/* Scheme Members */}
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">
                Scheme Members
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                View and manage members registered under this scheme.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() =>
                  navigate(`/chit-fund/schemes/${scheme.id}/members`)
                }
                className="rounded-lg border border-blue-600 px-5 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                View Scheme Members
              </button>

              <button
                onClick={() =>
                  navigate(`/chit-fund/schemes/${scheme.id}/members/add`)
                }
                disabled={scheme.status !== "Active"}
                className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                + Add Existing Member
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default SchemeDetails;
