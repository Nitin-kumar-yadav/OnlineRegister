import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./screen/Navbar";
import Home from "./screen/Home";
import Register from "./components/Register";
import Entries from "./components/Entries";
import { Toaster } from "react-hot-toast";
import Dashboard from "./screen/Dashboard";
import CreateRegister from "./components/CreateRegister";
import ViewRegister from "./components/ViewRegister";
import Login from "./screen/Login";
import Signup from "./screen/Signup";
import ForgotPassword from "./screen/ForgotPassword";
import ChangePassword from "./screen/ChangePassword";
import AdminUsers from "./screen/AdminUsers";
import { useAuthStore } from "./store/useAuthStore";

const App = () => {
  const checkAuth = useAuthStore((state) => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <div className="min-h-screen flex flex-col bg-tech-grid text-[var(--text-primary)]">
      <Navbar />
      <div className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/entries" element={<Entries />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/createregister" element={<CreateRegister />} />
          <Route path="/viewregister/:id" element={<ViewRegister />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/admin/users" element={<AdminUsers />} />
        </Routes>
      </div>
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3200,
          style: {
            background: "var(--bg-card-solid)",
            color: "var(--text-primary)",
            border: "1px solid var(--border-color)",
            boxShadow: "var(--shadow-md)",
            borderRadius: "12px",
            fontSize: "0.875rem",
            fontFamily: "var(--font-inter)",
          },
          success: {
            iconTheme: {
              primary: "var(--success)",
              secondary: "#ffffff",
            },
          },
          error: {
            iconTheme: {
              primary: "var(--danger)",
              secondary: "#ffffff",
            },
          },
        }}
      />
    </div>
  );
};

export default App;
