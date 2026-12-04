
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AuditAction =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "ACTIVATE"
  | "DEACTIVATE";

export type AuditEntityType = "Staff" | "Role";

export interface AuditLog {
  id: string;
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  entityName: string;
  performedBy: string;
  timestamp: string;
  description: string;
}

interface AuditLogState {
  logs: AuditLog[];
}

const initialState: AuditLogState = {
  logs: [],
};

const auditLogSlice = createSlice({
  name: "auditLogs",
  initialState,
  reducers: {
    addAuditLog: (state, action: PayloadAction<AuditLog>) => {
      state.logs.unshift(action.payload);
    },
    clearAuditLogs: (state) => {
      state.logs = [];
    },
  },
});

export const { addAuditLog, clearAuditLogs } = auditLogSlice.actions;

export default auditLogSlice.reducer;
