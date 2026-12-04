
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  employeeId: string;
  department: string;
  role: string;
  status: "Active" | "Inactive";
}

interface UserManagementState {
  staff: StaffMember[];
}

const initialState: UserManagementState = {
  staff: [
    {
      id: "USR001",
      name: "Arun Kumar",
      email: "arun@example.com",
      phone: "9876543210",
      employeeId: "EMP001",
      department: "Administration",
      role: "Super Admin",
      status: "Active",
    },
    {
      id: "USR002",
      name: "Priya Sharma",
      email: "priya@example.com",
      phone: "9876543211",
      employeeId: "EMP002",
      department: "Finance",
      role: "Finance Staff",
      status: "Active",
    },
    {
      id: "USR003",
      name: "Rahul Kumar",
      email: "rahul@example.com",
      phone: "9876543212",
      employeeId: "EMP003",
      department: "Chit Fund",
      role: "Chit Fund Staff",
      status: "Active",
    },
    {
      id: "USR004",
      name: "Sneha Raj",
      email: "sneha@example.com",
      phone: "9876543213",
      employeeId: "EMP004",
      department: "Finance",
      role: "Finance Staff",
      status: "Inactive",
    },
    {
      id: "USR005",
      name: "Vikram Singh",
      email: "vikram@example.com",
      phone: "9876543214",
      employeeId: "EMP005",
      department: "Chit Fund",
      role: "Chit Fund Staff",
      status: "Active",
    },
    {
      id: "USR006",
      name: "Divya M",
      email: "divya@example.com",
      phone: "9876543215",
      employeeId: "EMP006",
      department: "Finance",
      role: "Finance Staff",
      status: "Inactive",
    },
  ],
};

const userManagementSlice = createSlice({
  name: "userManagement",
  initialState,
  reducers: {
    addStaff: (state, action: PayloadAction<StaffMember>) => {
      state.staff.push(action.payload);
    },

    updateStaff: (state, action: PayloadAction<StaffMember>) => {
      const index = state.staff.findIndex(
        (staff) => staff.id === action.payload.id
      );

      if (index !== -1) {
        state.staff[index] = action.payload;
      }
    },

    updateStaffStatus: (
      state,
      action: PayloadAction<{
        id: string;
        status: "Active" | "Inactive";
      }>
    ) => {
      const staff = state.staff.find(
        (item) => item.id === action.payload.id
      );

      if (staff) {
        staff.status = action.payload.status;
      }
    },

    deleteStaff: (state, action: PayloadAction<string>) => {
      state.staff = state.staff.filter(
        (staff) => staff.id !== action.payload
      );
    },
  },
});

export const {
  addStaff,
  updateStaff,
  updateStaffStatus,
  deleteStaff,
} = userManagementSlice.actions;

export default userManagementSlice.reducer;
