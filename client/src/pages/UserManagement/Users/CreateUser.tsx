
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { addStaff } from "../../../store/slices/userManagementSlice";
import { addAuditLog } from "../../../store/slices/auditLogSlice";
import type { StaffMember } from "../../../store/slices/userManagementSlice";
import type { AppDispatch, RootState } from "../../../store/store";

interface StaffForm {
  name: string;
  email: string;
  phone: string;
  employeeId: string;
  department: string;
  role: string;
}

const initialForm: StaffForm = {
  name: "",
  email: "",
  phone: "",
  employeeId: "",
  department: "",
  role: "",
};

const roles = [
  {
    name: "Super Admin",
    description: "Full access to manage the application and staff.",
  },
  {
    name: "Finance Staff",
    description: "Access to financial records, payments and reports.",
  },
  {
    name: "Chit Fund Staff",
    description: "Access to chit schemes, members and installments.",
  },
];

function CreateUser() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const loggedInUser = useSelector(
    (state: RootState) => state.auth.user
  );

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<StaffForm>(initialForm);
  const [created, setCreated] = useState(false);
  const [error, setError] = useState("");

  const updateField = (field: keyof StaffForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
    setError("");
  };

  const handleDetailsSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setStep(2);
  };

  const handleRoleSubmit = () => {
    if (!form.role) return;
    setStep(3);
  };

  const handleCreate = () => {
    const newStaff: StaffMember = {
      id: `USR${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      employeeId: form.employeeId.trim(),
      department: form.department,
      role: form.role,
      status: "Active",
    };

    dispatch(addStaff(newStaff));

    dispatch(
      addAuditLog({
        id: `LOG${Date.now()}`,
        action: "CREATE",
        entityType: "Staff",
        entityId: newStaff.id,
        entityName: newStaff.name,
        performedBy: loggedInUser?.name || "Unknown User",
        timestamp: new Date().toISOString(),
        description: `Created a staff account for ${newStaff.name} with the role ${newStaff.role}.`,
      })
    );

    setCreated(true);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-700";

  if (created) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
            ✓
          </div>

          <h1 className="text-2xl font-bold text-slate-800">
            Staff Account Created!
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            The staff member has been successfully added to the
            application state.
          </p>

          <div className="my-6 rounded-xl bg-slate-50 p-5 text-left">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Staff Information
            </p>

            <p className="mt-3 font-semibold text-slate-800">
              {form.name}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              {form.email}
            </p>

            <p className="mt-2 text-sm text-slate-600">
              Employee ID: {form.employeeId}
            </p>

            <p className="mt-1 text-sm text-slate-600">
              Role: {form.role}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => navigate("/user-management/users")}
              className="flex-1 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View Staff List
            </button>

            <button
              onClick={() => {
                setForm(initialForm);
                setStep(1);
                setCreated(false);
              }}
              className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Create Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => navigate("/user-management/users")}
          className="mb-6 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          ← Back to Staff List
        </button>

        <div className="mb-7">
          <h1 className="text-2xl font-bold text-slate-800">
            Create Staff Account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Enter staff information and assign the appropriate role.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8 grid grid-cols-3 gap-3">
          {["Staff Details", "Assign Role", "Review"].map(
            (label, index) => {
              const number = index + 1;
              const active = step >= number;

              return (
                <div key={label}>
                  <div
                    className={`mb-2 h-1.5 rounded-full ${
                      active ? "bg-blue-600" : "bg-slate-200"
                    }`}
                  />

                  <p
                    className={`text-xs font-medium sm:text-sm ${
                      active ? "text-blue-600" : "text-slate-400"
                    }`}
                  >
                    {number}. {label}
                  </p>
                </div>
              );
            }
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {/* Step 1: Staff Details */}
          {step === 1 && (
            <form onSubmit={handleDetailsSubmit}>
              <h2 className="mb-1 text-lg font-semibold text-slate-800">
                Enter Staff Details
              </h2>

              <p className="mb-6 text-sm text-slate-500">
                Provide the basic information of the staff member.
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input
                    className={inputClass}
                    placeholder="Enter full name"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Email Address *</label>
                  <input
                    type="email"
                    className={inputClass}
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <input
                    type="tel"
                    className={inputClass}
                    placeholder="Enter phone number"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Employee ID *</label>
                  <input
                    className={inputClass}
                    placeholder="Example: EMP007"
                    value={form.employeeId}
                    onChange={(e) =>
                      updateField("employeeId", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Department *</label>
                  <select
                    className={inputClass}
                    value={form.department}
                    onChange={(e) =>
                      updateField("department", e.target.value)
                    }
                    required
                  >
                    <option value="">Select department</option>
                    <option value="Administration">Administration</option>
                    <option value="Finance">Finance</option>
                    <option value="Chit Fund">Chit Fund</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Continue to Role →
                </button>
              </div>
            </form>
          )}

          {/* Step 2: Assign Role */}
          {step === 2 && (
            <div>
              <h2 className="mb-1 text-lg font-semibold text-slate-800">
                Assign Role
              </h2>

              <p className="mb-6 text-sm text-slate-500">
                Select the role and access level for this staff member.
              </p>

              <div className="space-y-4">
                {roles.map((role) => (
                  <button
                    type="button"
                    key={role.name}
                    onClick={() => updateField("role", role.name)}
                    className={`w-full rounded-xl border p-5 text-left transition ${
                      form.role === role.name
                        ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-800">
                          {role.name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {role.description}
                        </p>
                      </div>

                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          form.role === role.name
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {form.role === role.name ? "✓" : ""}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex justify-between gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  ← Back
                </button>

                <button
                  onClick={handleRoleSubmit}
                  disabled={!form.role}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Review Details →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div>
              <h2 className="mb-1 text-lg font-semibold text-slate-800">
                Review Staff Details
              </h2>

              <p className="mb-6 text-sm text-slate-500">
                Verify the information before creating the account.
              </p>

              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                {[
                  ["Full Name", form.name],
                  ["Email Address", form.email],
                  ["Phone Number", form.phone],
                  ["Employee ID", form.employeeId],
                  ["Department", form.department],
                  ["Assigned Role", form.role],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-sm text-slate-500">
                      {label}
                    </span>

                    <span className="text-sm font-semibold text-slate-800">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {error && (
                <p className="mt-4 text-sm text-red-600">{error}</p>
              )}

              <div className="mt-5 rounded-xl bg-blue-50 p-4">
                <p className="text-sm text-blue-800">
                  Please verify all details. Confirming will add this
                  staff member to the frontend Redux store.
                </p>
              </div>

              <div className="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row">
                <button
                  onClick={() => setStep(2)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  ← Back
                </button>

                <button
                  onClick={handleCreate}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Confirm & Save
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateUser;
