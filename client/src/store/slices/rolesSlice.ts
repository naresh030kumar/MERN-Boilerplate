
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Permission = "View" | "Create" | "Edit" | "Delete";

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  isSystem: boolean;
}

interface RolesState {
  roles: Role[];
}

const initialState: RolesState = {
  roles: [
    {
      id: "ROLE001",
      name: "Super Admin",
      description: "Complete access to all system modules.",
      permissions: ["View", "Create", "Edit", "Delete"],
      isSystem: true,
    },
    {
      id: "ROLE002",
      name: "Finance Staff",
      description: "Access to finance and payment operations.",
      permissions: ["View", "Create", "Edit"],
      isSystem: true,
    },
    {
      id: "ROLE003",
      name: "Chit Fund Staff",
      description: "Access to chit fund and member operations.",
      permissions: ["View", "Create"],
      isSystem: true,
    },
  ],
};

const rolesSlice = createSlice({
  name: "roles",
  initialState,
  reducers: {
    addRole: (state, action: PayloadAction<Role>) => {
      state.roles.push(action.payload);
    },

    updateRole: (state, action: PayloadAction<Role>) => {
      const index = state.roles.findIndex(
        (role) => role.id === action.payload.id
      );

      if (index !== -1) {
        state.roles[index] = action.payload;
      }
    },

    deleteRole: (state, action: PayloadAction<string>) => {
      state.roles = state.roles.filter(
        (role) => role.id !== action.payload
      );
    },
  },
});

export const { addRole, updateRole, deleteRole } = rolesSlice.actions;

export default rolesSlice.reducer;
