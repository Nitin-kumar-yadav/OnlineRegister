import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import { useAuthStore } from "../store/useAuthStore";

const Login = () => {
  const navigate = useNavigate();
  const { login, logout, authUser } = useAuthStore();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await login(formData);
      if (res?.success) {
        navigate("/dashboard");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authUser) {
    const isAdmin = authUser.role === "admin";
    return (
      <div className="min-h-screen w-full flex items-center justify-center pt-24 pb-12 px-4">
        <div className="w-full max-w-md glass-panel rounded-2xl p-8 text-center">
          <div
            className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4 border"
            style={{
              backgroundColor: isAdmin ? "var(--success-dim)" : "var(--accent-dim)",
              borderColor: isAdmin
                ? "color-mix(in srgb, var(--success) 35%, transparent)"
                : "var(--accent-glow)",
              color: isAdmin ? "var(--success)" : "var(--accent)",
            }}
          >
            <HiOutlineShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Signed in as {authUser.username}
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            You are signed in and can manage and delete registers.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              to="/dashboard"
              className="w-full py-2.5 rounded-xl text-sm font-semibold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              Go to Dashboard
            </Link>
            <Link
              to="/change-password"
              className="w-full py-2.5 rounded-xl text-sm font-semibold border text-[var(--text-primary)] hover:border-[var(--border-hover)]"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-color)",
              }}
            >
              Change Password
            </Link>
            <button
              type="button"
              onClick={logout}
              className="w-full py-2.5 rounded-xl text-sm font-semibold border cursor-pointer text-[var(--text-secondary)] hover:text-[var(--danger)] hover:border-[var(--danger)]"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-color)",
              }}
            >
              Switch Account (Logout)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center pt-24 pb-12 px-4">
      <div className="w-full max-w-md glass-panel rounded-2xl p-8 relative overflow-hidden">
        {/* Top Accent Line */}
        <div
          className="absolute top-0 inset-x-0 h-0.5"
          style={{
            background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
          }}
        />

        <div className="flex flex-col items-center text-center mb-7">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-extrabold tracking-wider mb-4 border"
            style={{
              backgroundColor: "var(--accent-dim)",
              borderColor: "var(--accent-glow)",
              color: "var(--accent)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            HAL
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">
            Account Login
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Sign in to manage and delete registers
          </p>
        </div>

        <div
          className="mb-5 px-3.5 py-2.5 rounded-xl border flex items-center gap-2.5 text-xs"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          <HiOutlineShieldCheck className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
          <span>Register deletion is restricted to logged-in users.</span>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Username
            </label>
            <div className="relative">
              <HiOutlineUser className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              <input
                type="text"
                placeholder="Enter username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="ui-input pl-10 pr-4 py-2.5 text-sm"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs font-medium hover:underline"
                style={{ color: "var(--accent)" }}
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <HiOutlineLockClosed className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="ui-input pl-10 pr-10 py-2.5 text-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                {showPassword ? <HiOutlineEyeSlash className="w-4 h-4" /> : <HiOutlineEye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full py-3 rounded-xl text-sm font-semibold tracking-wider uppercase cursor-pointer disabled:opacity-50"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            {isSubmitting ? "Authenticating..." : "Authenticate"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t flex items-center justify-center gap-4 text-xs" style={{ borderColor: "var(--border-subtle)" }}>
          <Link to="/" className="text-[var(--text-muted)] hover:text-[var(--accent)]">
            Return Home
          </Link>
          <span className="text-[var(--text-disabled)]">|</span>
          <Link to="/signup" className="text-[var(--text-muted)] hover:text-[var(--accent)]">
            Request Access
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
