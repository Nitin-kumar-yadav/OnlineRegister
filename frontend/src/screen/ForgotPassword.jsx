import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineQuestionMarkCircle,
  HiOutlineKey,
  HiOutlineArrowLeft,
} from "react-icons/hi2";
import { useAuthStore } from "../store/useAuthStore";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { getFavoriteQuestion, resetPassword } = useAuthStore();

  const [step, setStep] = useState(1);
  const [username, setUsername] = useState("");
  const [favoriteQuestion, setFavoriteQuestion] = useState("");
  const [favoriteAnswer, setFavoriteAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFindAccount = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      toast.error("Please enter your username");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await getFavoriteQuestion(username.trim());
      if (res?.success) {
        setUsername(res.data.username);
        setFavoriteQuestion(res.data.favoriteQuestion);
        setStep(2);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (!favoriteAnswer.trim()) {
      toast.error("Please answer your favorite question");
      return;
    }
    if (!newPassword) {
      toast.error("Please enter a new password");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await resetPassword({
        username: username.trim(),
        favoriteAnswer: favoriteAnswer.trim(),
        newPassword,
      });
      if (res?.success) {
        navigate("/login");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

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

        <div className="flex flex-col items-center text-center mb-6">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border"
            style={{
              backgroundColor: "var(--accent-dim)",
              borderColor: "var(--accent-glow)",
              color: "var(--accent)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            <HiOutlineKey className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">
            Forgot Password
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {step === 1
              ? "Enter your username to load your favorite question"
              : "Answer your favorite question to reset your password"}
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 mb-6 text-[11px] font-semibold">
          <span
            className="px-3 py-1 rounded-full border"
            style={
              step === 1
                ? {
                    backgroundColor: "var(--accent-dim)",
                    borderColor: "var(--accent-glow)",
                    color: "var(--accent)",
                  }
                : {
                    backgroundColor: "var(--success-dim)",
                    borderColor: "color-mix(in srgb, var(--success) 35%, transparent)",
                    color: "var(--success)",
                  }
            }
          >
            1. Find Account
          </span>
          <span className="text-[var(--text-disabled)]">→</span>
          <span
            className="px-3 py-1 rounded-full border"
            style={
              step === 2
                ? {
                    backgroundColor: "var(--accent-dim)",
                    borderColor: "var(--accent-glow)",
                    color: "var(--accent)",
                  }
                : {
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-muted)",
                  }
            }
          >
            2. Reset Password
          </span>
        </div>

        {step === 1 ? (
          <form onSubmit={handleFindAccount} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                Username
              </label>
              <div className="relative">
                <HiOutlineUser className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="ui-input pl-10 pr-4 py-2.5 text-sm"
                  required
                  autoFocus
                />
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
              {isSubmitting ? "Searching..." : "Continue"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="flex flex-col gap-4">
            <div
              className="p-3.5 rounded-xl border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  <HiOutlineQuestionMarkCircle className="w-4 h-4" />
                  Favorite Question
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setFavoriteAnswer("");
                    setNewPassword("");
                    setConfirmPassword("");
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
                >
                  <HiOutlineArrowLeft className="w-3 h-3" />
                  Change user
                </button>
              </div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {favoriteQuestion}
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                Account: <span className="font-semibold text-[var(--text-secondary)]">{username}</span>
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                Your Answer
              </label>
              <div className="relative">
                <HiOutlineKey className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Enter your answer"
                  value={favoriteAnswer}
                  onChange={(e) => setFavoriteAnswer(e.target.value)}
                  className="ui-input pl-10 pr-4 py-2.5 text-sm"
                  required
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                New Password
              </label>
              <div className="relative">
                <HiOutlineLockClosed className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="ui-input pl-10 pr-10 py-2.5 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {showPassword ? (
                    <HiOutlineEyeSlash className="w-4 h-4" />
                  ) : (
                    <HiOutlineEye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <HiOutlineLockClosed className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="ui-input pl-10 pr-4 py-2.5 text-sm"
                  required
                />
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
              {isSubmitting ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        <div
          className="mt-6 pt-5 border-t flex items-center justify-center gap-4 text-xs"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <Link to="/login" className="text-[var(--text-muted)] hover:text-[var(--accent)]">
            Back to Login
          </Link>
          <span className="text-[var(--text-disabled)]">|</span>
          <Link to="/" className="text-[var(--text-muted)] hover:text-[var(--accent)]">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
