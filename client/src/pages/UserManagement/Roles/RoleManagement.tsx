
import { useMemo, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../../../store/store";

import {
  addRole,
  updateRole,
  deleteRole,
  type Role,
  type Permission,
} from "../../../store/slices/rolesSlice";

import { addAuditLog } from "../../../store/slices/auditLogSlice";

const availablePermissions: Permission[] = [
  "View",
  "Create",
  "Edit",
  "Delete",
];

function RoleManagement() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const roles = useSelector(
    (state: RootState) => state.roles.roles
  );

  const staffList = useSelector(
    (state: RootState) => state.userManagement.staff
  );

  const loggedInUser = useSelector(
    (state: RootState) => state.auth.user
  );

  const [showForm, setShowForm] = useState(false);
  const [editingRoleId, setEditingRoleId] = useState<string | null>(null);

  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState<Permission[]>([]);

  const [error, setError] = useState("");

  // Reference to the shared create/edit form
  const editFormRef = useRef<HTMLDivElement>(null);

  const roleCounts = useMemo(() => {
    return roles.map((role) => ({
      ...role,
      staffCount: staffList.filter(
        (staff) => staff.role === role.name
      ).length,
    }));
  }, [roles, staffList]);

  const resetForm = () => {
    setRoleName("");
    setDescription("");
    setPermissions([]);
    setEditingRoleId(null);
    setError("");
    setShowForm(false);
  };

  const openCreateForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (role: Role) => {
    setEditingRoleId(role.id);
    setRoleName(role.name);
    setDescription(role.description);
    setPermissions(role.permissions);
    setError("");
    setShowForm(true);
  };

  // Smoothly scroll to the form whenever it opens
  // or a different role is selected for editing.
  useEffect(() => {
    if (showForm) {
      editFormRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [showForm, editingRoleId]);

  const togglePermission = (permission: Permission) => {
    setPermissions((previous) =>
      previous.includes(permission)
        ? previous.filter((item) => item !== permission)
        : [...previous, permission]
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = roleName.trim();

    if (!trimmedName) {
      setError("Please enter a role name.");
      return;
    }

    if (permissions.length === 0) {
      setError("Select at least one permission.");
      return;
    }

    const duplicateRole = roles.some(
      (role) =>
        role.name.toLowerCase() === trimmedName.toLowerCase() &&
        role.id !== editingRoleId
    );

    if (duplicateRole) {
      setError("A role with this name already exists.");
      return;
    }

    if (editingRoleId) {
      const existingRole = roles.find(
        (role) => role.id === editingRoleId
      );

      if (!existingRole) return;

      const assignedStaff = staffList.filter(
        (staff) => staff.role === existingRole.name
      );

      if (
        assignedStaff.length > 0 &&
        existingRole.name !== trimmedName
      ) {
        setError(
          "This role is assigned to staff. Reassign those staff members before renaming it."
        );
        return;
      }

      const updatedRole: Role = {
        ...existingRole,
        name: trimmedName,
        description: description.trim(),
        permissions,
      };

      dispatch(updateRole(updatedRole));

      dispatch(
        addAuditLog({
          id: `LOG${Date.now()}`,
          action: "UPDATE",
          entityType: "Role",
          entityId: updatedRole.id,
          entityName: updatedRole.name,
          performedBy: loggedInUser?.name || "Unknown User",
          timestamp: new Date().toISOString(),
          description: `Updated the "${updatedRole.name}" role and its permissions.`,
        })
      );
    } else {
      const newRole: Role = {
        id: `ROLE${Date.now()}`,
        name: trimmedName,
        description: description.trim(),
        permissions,
        isSystem: false,
      };

      dispatch(addRole(newRole));

      dispatch(
        addAuditLog({
          id: `LOG${Date.now()}`,
          action: "CREATE",
          entityType: "Role",
          entityId: newRole.id,
          entityName: newRole.name,
          performedBy: loggedInUser?.name || "Unknown User",
          timestamp: new Date().toISOString(),
          description: `Created the "${newRole.name}" role with ${newRole.permissions.length} permissions.`,
        })
      );
    }

    resetForm();
  };

  const handleDelete = (role: Role) => {
    if (role.isSystem) {
      alert("Default system roles cannot be deleted.");
      return;
    }

    const assignedStaff = staffList.filter(
      (staff) => staff.role === role.name
    );

    if (assignedStaff.length > 0) {
      alert(
        `Cannot delete this role because ${assignedStaff.length} staff member(s) are assigned to it.`
      );
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete the "${role.name}" role?`
    );

    if (confirmed) {
      dispatch(deleteRole(role.id));

      dispatch(
        addAuditLog({
          id: `LOG${Date.now()}`,
          action: "DELETE",
          entityType: "Role",
          entityId: role.id,
          entityName: role.name,
          performedBy: loggedInUser?.name || "Unknown User",
          timestamp: new Date().toISOString(),
          description: `Deleted the "${role.name}" role.`,
        })
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <button
              type="button"
              onClick={() => navigate("/user-management")}
              className="mb-2 text-sm text-slate-500 hover:text-slate-800"
            >
              ← Back to User Management
            </button>

            <h1 className="text-2xl font-bold text-slate-800">
              Roles & Permissions
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage staff roles and control application access.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateForm}
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            + Create Role
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Roles</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-800">
              {roles.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Staff Members</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-800">
              {staffList.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">System Roles</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-800">
              {roles.filter((role) => role.isSystem).length}
            </h2>
          </div>
        </div>

        {showForm && (
          <div
            ref={editFormRef}
            className="mb-8 scroll-mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="mb-5 text-lg font-semibold text-slate-800">
              {editingRoleId ? "Edit Role" : "Create New Role"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Role Name
                  </label>

                  <input
                    type="text"
                    value={roleName}
                    onChange={(event) => setRoleName(event.target.value)}
                    placeholder="Enter role name"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>

                  <input
                    type="text"
                    value={description}
                    onChange={(event) =>
                      setDescription(event.target.value)
                    }
                    placeholder="Describe this role"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="mt-6">
                <h3 className="mb-3 text-sm font-semibold text-slate-700">
                  Assign Permissions
                </h3>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {availablePermissions.map((permission) => (
                    <label
                      key={permission}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-4 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={permissions.includes(permission)}
                        onChange={() => togglePermission(permission)}
                        className="h-4 w-4 accent-slate-900"
                      />
                      {permission}
                    </label>
                  ))}
                </div>
              </div>

              {error && (
                <p className="mt-4 text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
                >
                  {editingRoleId ? "Save Changes" : "Create Role"}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-lg font-semibold text-slate-800">
              Available Roles
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review and manage roles assigned to staff members.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Permissions</th>
                  <th className="px-6 py-4">Assigned Staff</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {roleCounts.map((role) => (
                  <tr key={role.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {role.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {role.description || "No description provided"}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {role.permissions.map((permission) => (
                          <span
                            key={permission}
                            className="rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700"
                          >
                            {permission}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-6 py-4 font-medium text-slate-700">
                      {role.staffCount}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          role.isSystem
                            ? "bg-purple-50 text-purple-700"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        {role.isSystem ? "System" : "Custom"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => openEditForm(role)}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(role)}
                          className={`font-medium ${
                            role.isSystem
                              ? "text-red-300 hover:text-red-200"
                              : "text-red-600 hover:text-red-800"
                          }`}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {roles.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-slate-500"
                    >
                      No roles available. Create your first role.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/50 p-5">
          <h3 className="font-semibold text-slate-800">
            Permission Information
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            View allows staff to see records, Create allows them to add
            records, Edit allows them to modify records, and Delete allows
            them to remove records. These are currently frontend
            configurations and do not enforce backend access restrictions.
          </p>
        </div>
      </main>
    </div>
  );
}

export default RoleManagement;
