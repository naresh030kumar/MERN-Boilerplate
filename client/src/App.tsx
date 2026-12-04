
import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";
import AuthInitializer from "./components/common/AuthInitializer";
import MainLayout from "./components/layout/MainLayout";

// Existing pages
const Home = lazy(() => import("./pages/Home/Home"));
const Login = lazy(() => import("./pages/Login/Login"));
const Register = lazy(() => import("./pages/Register/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));
const VerifyOtp = lazy(() => import("./pages/VerifyOtp/VerifyOtp"));

// Chit Fund pages
const ChitFund = lazy(() => import("./pages/ChitFund/ChitFund"));

// Scheme pages
const SchemeList = lazy(
  () => import("./pages/ChitFund/Schemes/SchemeList")
);

const CreateScheme = lazy(
  () => import("./pages/ChitFund/Schemes/CreateScheme")
);

const SchemeDetails = lazy(
  () => import("./pages/ChitFund/Schemes/SchemeDetails")
);

// Member pages
const MemberList = lazy(
  () => import("./pages/ChitFund/Members/MemberList")
);

const AddMember = lazy(
  () => import("./pages/ChitFund/Members/AddMember")
);

// Installment pages
const InstallmentList = lazy(
  () => import("./pages/ChitFund/Installments/InstallmentList")
);

// Scheme member pages
const SchemeMembers = lazy(
  () => import("./pages/ChitFund/Schemes/SchemeMembers")
);

const AddExistingMember = lazy(
  () => import("./pages/ChitFund/Schemes/AddExistingMember")
);

// User Management pages
const UserManagement = lazy(
  () => import("./pages/UserManagement/UserManagement")
);

const UserList = lazy(
  () => import("./pages/UserManagement/Users/UserList")
);

const CreateUser = lazy(
  () => import("./pages/UserManagement/Users/CreateUser")
);

const ManageUser = lazy(
  () => import("./pages/UserManagement/Users/ManageUser")
);

const RoleManagement = lazy(
  () => import("./pages/UserManagement/Roles/RoleManagement")
);

const AuditLogs = lazy(
  () => import("./pages/UserManagement/AuditLogs/AuditLogs")
);

const ViewUser = lazy(
  () => import("./pages/UserManagement/Users/ViewUser")
);

function App() {
  return (
    <AuthInitializer>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center">
            <p className="font-body text-b2 text-oxford-by-night">
              Loading...
            </p>
          </div>
        }
      >
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            {/* Shared Application Layout */}
            <Route element={<MainLayout />}>
              {/* Dashboard */}
              <Route path="/dashboard" element={<Dashboard />} />

              {/* Chit Fund */}
              <Route path="/chit-fund" element={<ChitFund />} />

              {/* Scheme Management */}
              <Route path="/chit-fund/schemes" element={<SchemeList />} />

              <Route
                path="/chit-fund/schemes/create"
                element={<CreateScheme />}
              />

              <Route
                path="/chit-fund/schemes/:schemeId"
                element={<SchemeDetails />}
              />

              {/* Member Management */}
              <Route path="/chit-fund/members" element={<MemberList />} />

              <Route
                path="/chit-fund/members/add"
                element={<AddMember />}
              />

              {/* Installment Management */}
              <Route
                path="/chit-fund/installments"
                element={<InstallmentList />}
              />

              {/* Scheme Members */}
              <Route
                path="/chit-fund/schemes/:schemeId/members"
                element={<SchemeMembers />}
              />

              <Route
                path="/chit-fund/schemes/:schemeId/members/add"
                element={<AddExistingMember />}
              />

              {/* User & Role Management */}
              <Route
                path="/user-management"
                element={<UserManagement />}
              />

              <Route
                path="/user-management/users"
                element={<UserList />}
              />

              <Route
                path="/user-management/users/create"
                element={<CreateUser />}
              />

              <Route
                path="/user-management/users/:userId/manage"
                element={<ManageUser />}
              />

              <Route
                path="/user-management/roles"
                element={<RoleManagement />}
              />

              <Route
                path="/user-management/audit-logs"
                element={<AuditLogs />}
              />

              <Route
                path="/user-management/users/:userId"
                element={<ViewUser />}
              />

            </Route>
          </Route>

          {/* Unknown Routes */}
          <Route path="/not-found" element={<NotFound />} />

          <Route
            path="*"
            element={<Navigate to="/not-found" replace />}
          />
        </Routes>
      </Suspense>
    </AuthInitializer>
  );
}

export default App;
