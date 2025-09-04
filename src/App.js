import { Routes, Route, Navigate } from "react-router-dom";
import UserSignIn from "./pages/UserSignIn";
import AdminSignIn from "./pages/AdminSignIn";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import "./App.css";

export default function App() {
  return (
    <div className="appBg"> {/* global gradient background on ALL pages */}
      <Routes>
        <Route path="/" element={<Navigate to="/user-signin" />} />
        <Route path="/user-signin" element={<UserSignIn />} />
        <Route path="/admin-signin" element={<AdminSignIn />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/user/*" element={<UserDashboard />} />
        <Route path="*" element={<Navigate to="/user-signin" />} />
      </Routes>
    </div>
  );
}
