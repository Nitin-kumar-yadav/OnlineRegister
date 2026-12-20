import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineKey,
  HiOutlineQuestionMarkCircle,
  HiOutlineArrowLeft,
} from "react-icons/hi2";
import { useAuthStore } from "../store/useAuthStore";
import { useTheme } from "../context/ThemeContext";
import { CUSTOM_QUESTION_VALUE, FAVORITE_QUESTIONS } from "../constants/securityQuestions";
import toast from "react-hot-toast";

const ChangePassword = () => {
  const navigate = useNavigate();
  const { authUser, changePassword } = useAuthStore();
  const { theme } = useTheme();

  const [verifyMode, setVerifyMode] = useState("password"); // "password" | "question"
  const [currentPassword, setCurrentPassword] = useState("");
  const [favoriteAnswer, setFavoriteAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [updateQuestion, setUpdateQuestion] = useState(false);
  const [selectedNewQuestion, setSelectedNewQuestion] = useState(FAVORITE_QUESTIONS[0]);
  const [customNewQuestion, setCustomNewQuestion] = useState("");
  const [newFavoriteAnswer, setNewFavoriteAnswer] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!authUser) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center pt-24 pb-12 px-4">
        <div className="glass-panel rounded-2xl p-8 max-w-md w-full text-center">
          <div
            className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4 border"
            style={{
              backgroundColor: "var(--accent-dim)",
              borderColor: "var(--accent-glow)",
              color: "var(--accent)",
            }}
          >
            <HiOutlineKey className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Login Required
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Please log in to change your password, or use Forgot Password if you cannot sign in.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              Login
            </Link>
            <Link
              to="/forgot-password"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              Forgot Password
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const resolvedNewQuestion =
    selectedNewQuestion === CUSTOM_QUESTION_VALUE
      ? customNewQuestion.trim()
      : selectedNewQuestion;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (verifyMode === "password" && !currentPassword) {
      toast.error("Please enter your current password");
      return;
    }
    if (verifyMode === "question" && !favoriteAnswer.trim()) {
      toast.error("Please enter your favorite question answer");
      return;
    }
    if (!newPassword) {
      toast.error("Please enter a new password");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    if (updateQuestion && (!resolvedNewQuestion || !newFavoriteAnswer.trim())) {
      toast.error("Please complete both the new favorite question and answer");
      return;
    }

    const payload = { newPassword };
    if (verifyMode === "password") {
      payload.currentPassword = currentPassword;
    } else {
      payload.favoriteAnswer = favoriteAnswer.trim();
    }
    if (updateQuestion) {
      payload.newFavoriteQuestion = resolvedNewQuestion;
      payload.newFavoriteAnswer = newFavoriteAnswer.trim();
    }

    setIsSubmitting(true);
    try {
      const res = await changePassword(payload);
      if (res?.success) {
        setCurrentPassword("");
        setFavoriteAnswer("");
        setNewPassword("");
        setConfirmPassword("");
        setCustomNewQuestion("");
        setNewFavoriteAnswer("");
        setUpdateQuestion(false);
        navigate("/dashboard");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center pt-28 pb-16 px-4">
      <div className="w-full max-w-md">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent)] mb-5"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="glass-panel rounded-2xl p-8 relative overflow-hidden">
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
              Change Password
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Account: <span className="font-semibold text-[var(--text-secondary)]">{authUser.username}</span>
            </p>
          </div>

          {/* Verification Mode Switch */}
          <div
            className="grid grid-cols-2 gap-1 p-1 rounded-xl border mb-5"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
            }}
          >
            <button
              type="button"
              onClick={() => setVerifyMode("password")}
              className="py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all"
              style={
                verifyMode === "password"
                  ? {
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-contrast)",
                    }
                  : {
                      color: "var(--text-muted)",
                    }
              }
            >
              Current Password
            </button>
            <button
              type="button"
              onClick={() => setVerifyMode("question")}
              className="py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all"
              style={
                verifyMode === "question"
                  ? {
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-contrast)",
                    }
                  : {
                      color: "var(--text-muted)",
                    }
              }
            >
              Favorite Question
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {verifyMode === "password" ? (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                  Current Password
                </label>
                <div className="relative">
                  <HiOutlineLockClosed className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="ui-input pl-10 pr-4 py-2.5 text-sm"
                    required
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div
                  className="p-3 rounded-xl border"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: "var(--accent)" }}>
                    <HiOutlineQuestionMarkCircle className="w-3.5 h-3.5" />
                    Your Favorite Question
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {authUser.favoriteQuestion || "No favorite question set for this account."}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                    Security Answer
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
                    />
                  </div>
                </div>
              </div>
            )}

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

            {/* Optional: Update Favorite Question */}
            <div className="pt-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={updateQuestion}
                  onChange={(e) => setUpdateQuestion(e.target.checked)}
                  className="accent-[var(--accent)] w-4 h-4 rounded cursor-pointer"
                />
                Also update my favorite question &amp; answer
              </label>

              {updateQuestion && (
                <div className="mt-3 flex flex-col gap-3">
                  <select
                    value={selectedNewQuestion}
                    onChange={(e) => setSelectedNewQuestion(e.target.value)}
                    className="ui-input px-3.5 py-2.5 text-sm cursor-pointer"
                  >
                    {FAVORITE_QUESTIONS.map((q) => (
                      <option
                        key={q}
                        value={q}
                        style={{
                          backgroundColor: theme === "dark" ? "#0f1726" : "#ffffff",
                          color: theme === "dark" ? "#f1f5f9" : "#0f172a",
                        }}
                      >
                        {q}
                      </option>
                    ))}
                    <option
                      value={CUSTOM_QUESTION_VALUE}
                      style={{
                        backgroundColor: theme === "dark" ? "#0f1726" : "#ffffff",
                        color: theme === "dark" ? "#f1f5f9" : "#0f172a",
                      }}
                    >
                      Write my own question...
                    </option>
                  </select>

                  {selectedNewQuestion === CUSTOM_QUESTION_VALUE && (
                    <input
                      type="text"
                      placeholder="Enter your custom favorite question"
                      value={customNewQuestion}
                      onChange={(e) => setCustomNewQuestion(e.target.value)}
                      className="ui-input px-3.5 py-2.5 text-sm"
                      required
                    />
                  )}

                  <input
                    type="text"
                    placeholder="Enter new security answer"
                    value={newFavoriteAnswer}
                    onChange={(e) => setNewFavoriteAnswer(e.target.value)}
                    className="ui-input px-3.5 py-2.5 text-sm"
                    required
                  />
                </div>
              )}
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
              {isSubmitting ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
