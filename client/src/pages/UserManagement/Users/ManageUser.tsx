
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  updateStaff,
  type StaffMember,
} from "../../../store/slices/userManagementSlice";

import { addAuditLog } from "../../../store/slices/auditLogSlice";

import type { RootState, AppDispatch } from "../../../store/store";

function ManageUser() {
  const navigate = useNavigate();
  const { userId } = useParams();

  const dispatch = useDispatch<AppDispatch>();

  const staffList = useSelector(
    (state: RootState) => state.userManagement.staff
  );

  const loggedInUser = useSelector(
    (state: RootState) => state.auth.user
  );

  const staff = staffList.find((item) => item.id === userId);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    employeeId: "",
    department: "",
    role: "",
    status: "Active" as "Active" | "Inactive",
  });

  useEffect(() => {
    if (staff) {
      setFormData({
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        employeeId: staff.employeeId,
        department: staff.department,
        role: staff.role,
        status: staff.status,
      });
    }
  }, [staff]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!staff) return;

    const updatedStaff: StaffMember = {
      id: staff.id,
      ...formData,
    };

    const statusChanged = staff.status !== updatedStaff.status;

    const action = statusChanged
      ? updatedStaff.status === "Active"
        ? "ACTIVATE"
        : "DEACTIVATE"
      : "UPDATE";

    const description = statusChanged
      ? `${updatedStaff.name}'s staff account was ${updatedStaff.status.toLowerCase()}.`
      : `Updated the staff account details for ${updatedStaff.name}.`;

    dispatch(updateStaff(updatedStaff));

    dispatch(
      addAuditLog({
        id: `LOG${Date.now()}`,
        action,
        entityType: "Staff",
        entityId: updatedStaff.id,
        entityName: updatedStaff.name,
        performedBy: loggedInUser?.name || "Unknown User",
        timestamp: new Date().toISOString(),
        description,
      })
    );

    navigate("/user-management/users");
  };

  if (!staff) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-3xl rounded-xl border border-gray-200 bg-white p-8 text-center">
          <h2 className="text-xl font-semibold text-gray-900">
            Staff Member Not Found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            The staff account you are trying to manage does not exist.
          </p>

          <button
            type="button"
            onClick={() => navigate("/user-management/users")}
            className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Back to Staff List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/user-management/users")}
            className="mb-4 text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            ← Back to Staff List
          </button>

          <h1 className="text-2xl font-semibold text-gray-900">
            Manage Staff
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Update staff information, assigned role, and account status.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 border-b border-gray-100 pb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Staff Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Staff ID: {staff.id}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Employee ID */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Employee ID
              </label>

              <input
                type="text"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Department */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Department
              </label>

              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select Department</option>
                <option value="Administration">Administration</option>
                <option value="Finance">Finance</option>
                <option value="Chit Fund">Chit Fund</option>
              </select>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Assigned Role
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select Role</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Finance Staff">Finance Staff</option>
                <option value="Chit Fund Staff">Chit Fund Staff</option>
              </select>
            </div>

            {/* Account Status */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Account Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={() => navigate("/user-management/users")}
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ManageUser;
