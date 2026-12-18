import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";

import LoginLanding from "./pages/LoginLanding";
import LoginForm from "./components/LoginForm";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
// import Students from "./pages/Students";
// import Settings from "./pages/Settings";
// import Attendance from "./pages/Attendance";

import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/login" element={<LoginLanding />} />
        <Route
          path="/login/admin"
          element={
            <LoginForm
              role="admin"
              title="Admin Portal"
              subtitle="Sign in to manage the organization"
            />
          }
        />
        <Route
          path="/login/trainer"
          element={
            <LoginForm
              role="trainer"
              title="Trainer Portal"
              subtitle="Sign in to login as trainer"
            />
          }
        />

        <Route
          path="/login/student"
          element={
            <LoginForm
              role="student"
              title="Student Portal"
              subtitle="Sign in to access your account"
            />
          }
        />

        <Route
          element={
            <ProtectedRoute allowedRoles={["ADMIN", "TRAINER", "STUDENT"]} />
          }
        >
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
};

export default App;
