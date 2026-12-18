import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import StudentDashboard from "./pages/student/Dashboard";
import ApplyHostel from "./pages/student/ApplyHostel";
import RoomAvailability from "./pages/student/RoomAvailability";
import MyAllocation from "./pages/student/MyAllocation";
import Complaints from "./pages/student/Complaints";
import LeaveApplication from "./pages/student/LeaveApplication";
import VisitorPass from "./pages/student/VisitorPass";
import Notices from "./pages/student/Notices";

import VacancyDashboard from "./pages/warden/VacancyDashboard";
import WardenApplications from "./pages/warden/Applications";
import WardenComplaints from "./pages/warden/Complaints";
import PostNotice from "./pages/warden/PostNotice";

// Renders the right home page depending on who is logged in
const HomeRoute = () => {
  const { user } = useAuth();
  if (user?.role === "warden" || user?.role === "admin") return <VacancyDashboard />;
  return <StudentDashboard />;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/" element={<ProtectedRoute><HomeRoute /></ProtectedRoute>} />

      {/* Student routes */}
      <Route path="/apply" element={<ProtectedRoute roles={["student"]}><ApplyHostel /></ProtectedRoute>} />
      <Route path="/rooms" element={<ProtectedRoute roles={["student"]}><RoomAvailability /></ProtectedRoute>} />
      <Route path="/allocation" element={<ProtectedRoute roles={["student"]}><MyAllocation /></ProtectedRoute>} />
      <Route path="/complaints" element={<ProtectedRoute roles={["student"]}><Complaints /></ProtectedRoute>} />
      <Route path="/leave" element={<ProtectedRoute roles={["student"]}><LeaveApplication /></ProtectedRoute>} />
      <Route path="/visitors" element={<ProtectedRoute roles={["student"]}><VisitorPass /></ProtectedRoute>} />
      <Route path="/notices" element={<ProtectedRoute roles={["student"]}><Notices /></ProtectedRoute>} />

      {/* Warden routes */}
      <Route path="/warden/applications" element={<ProtectedRoute roles={["warden", "admin"]}><WardenApplications /></ProtectedRoute>} />
      <Route path="/warden/complaints" element={<ProtectedRoute roles={["warden", "admin"]}><WardenComplaints /></ProtectedRoute>} />
      <Route path="/warden/notices" element={<ProtectedRoute roles={["warden", "admin"]}><PostNotice /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
