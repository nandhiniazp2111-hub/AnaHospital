import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VisitorDashboard from "./pages/VisitorDashboard";
import AppointmentBooking from "./pages/AppointmentBooking";
import TokenTracking from "./pages/TokenTracking";
import AdminDashboard from "./pages/AdminDashboard";
import ManageVisitors from "./pages/ManageVisitors";
import ManageDoctors from "./pages/ManageDoctors";
import ManageTokens from "./pages/ManageTokens";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/visitor"
          element={
            <ProtectedRoute allowedRoles={["visitor"]}>
              <VisitorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointment"
          element={
            <ProtectedRoute allowedRoles={["visitor"]}>
              <AppointmentBooking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/token"
          element={
            <ProtectedRoute allowedRoles={["visitor"]}>
              <TokenTracking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/visitors"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageVisitors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/doctors"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageDoctors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/tokens"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageTokens />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Analytics />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <div className="container section">
              <h2>404 - Page not found</h2>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;