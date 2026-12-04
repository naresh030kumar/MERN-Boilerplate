
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import userManagementReducer from "./slices/userManagementSlice";
import rolesReducer from "./slices/rolesSlice";
import auditLogReducer from "./slices/auditLogSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    userManagement: userManagementReducer,
    roles: rolesReducer,
    auditLogs: auditLogReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
