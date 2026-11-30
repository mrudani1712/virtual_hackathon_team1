
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";

import "./App.css";

function DashboardPlaceholder({ role }) {
  return (
    <div style={{ padding: "60px", textAlign: "center" }}>

      <h1>{role} Dashboard</h1>

      <p style={{ marginTop: "15px" }}>
        Welcome to DesignAssess AI.
      </p>

      <p style={{ margin: "20px" }}>
        Dashboard development coming next.
      </p>

      <Link to="/" className="primary-btn">
        Back to Home
      </Link>

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing Page */}
        <Route
          path="/"
          element={<Landing />}
        />

        {/* Login Page */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Student Dashboard */}
        <Route
          path="/student/dashboard"
          element={<DashboardPlaceholder role="Student" />}
        />

        {/* Teacher Dashboard */}
        <Route
          path="/facilitator/dashboard"
          element={<DashboardPlaceholder role="Teacher" />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={<DashboardPlaceholder role="Admin" />}
        />

        {/* Invalid URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}
