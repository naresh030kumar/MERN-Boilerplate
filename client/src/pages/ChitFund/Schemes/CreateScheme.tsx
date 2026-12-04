
import { useNavigate } from "react-router-dom";

function CreateScheme() {
  const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Frontend demonstration only
    alert("Scheme form submitted successfully!");

    navigate("/chit-fund/schemes");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Create New Scheme
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Enter the details to create a chit fund scheme.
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

      {/* Form */}
      <main className="mx-auto max-w-4xl px-6 py-10">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-slate-800">
              Scheme Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Provide the basic information about the scheme.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Scheme Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Scheme Name
              </label>
              <input
                type="text"
                name="schemeName"
                placeholder="Enter scheme name"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Total Members */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Total Members
              </label>
              <input
                type="number"
                name="totalMembers"
                min="1"
                placeholder="Enter total members"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Contribution */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Contribution Amount (₹)
              </label>
              <input
                type="number"
                name="contribution"
                min="1"
                placeholder="Enter contribution amount"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Frequency */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Contribution Frequency
              </label>
              <select
                name="frequency"
                required
                defaultValue=""
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="" disabled>
                  Select frequency
                </option>
                <option value="Monthly">Monthly</option>
                <option value="Weekly">Weekly</option>
                <option value="Daily">Daily</option>
              </select>
            </div>

            {/* Duration */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Duration (Months)
              </label>
              <input
                type="number"
                name="duration"
                min="1"
                placeholder="Enter duration"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Start Date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* End Date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Status */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Scheme Status
              </label>
              <select
                name="status"
                defaultValue="Active"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Scheme Rules */}
          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Scheme Rules / Notes
            </label>
            <textarea
              name="rules"
              rows={4}
              placeholder="Enter approved scheme rules or additional notes"
              className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/chit-fund/schemes")}
              className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Create Scheme
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default CreateScheme;
