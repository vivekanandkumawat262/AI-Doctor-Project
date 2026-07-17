import { BrowserRouter, Routes, Route } from "react-router-dom";

// Landing Page
import Home from "../pages/Home";

// Authentication
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ForgotPassword from "../pages/Auth/ForgotPassword";

// Dashboards
import PatientDashboard from "../pages/Patient/Dashboard";
import DoctorDashboard from "../pages/Doctor/Dashboard";
import AdminDashboard from "../pages/Admin/Dashboard";

// Protected Route
import ProtectedRoute from "./ProtectedRoute";

import NotFound from "../pages/Error/NotFound";

export default function AppRoutes() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                <Route
                    path="/patient/dashboard"
                    element={
                        <ProtectedRoute roles={["PATIENT"]}>
                            <PatientDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/doctor/dashboard"
                    element={
                        <ProtectedRoute roles={["DOCTOR"]}>
                            <DoctorDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute roles={["ADMIN"]}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Routes>

        </BrowserRouter>
    );
}