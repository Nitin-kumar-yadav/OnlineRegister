import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  HiOutlineUser,
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineQuestionMarkCircle,
  HiOutlineKey,
} from "react-icons/hi2";
import { useAuthStore } from "../store/useAuthStore";
import { useTheme } from "../context/ThemeContext";
import { CUSTOM_QUESTION_VALUE, FAVORITE_QUESTIONS } from "../constants/securityQuestions";
import toast from "react-hot-toast";

const Signup = () => {
  const navigate = useNavigate();
  const { signup, logout, authUser } = useAuthStore();
  const { theme } = useTheme();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState(FAVORITE_QUESTIONS[0]);
  const [customQuestion, setCustomQuestion] = useState("");
  const [favoriteAnswer, setFavoriteAnswer] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resolvedQuestion =
    selectedQuestion === CUSTOM_QUESTION_VALUE ? customQuestion.trim() : selectedQuestion;

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!formData.username.trim()) {
      toast.error("Username is required");
      return;
    }
    if (formData.password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (!resolvedQuestion) {
      toast.error("Please select or enter a favorite question");
      return;
    }
    if (!favoriteAnswer.trim()) {
      toast.error("Please provide an answer to your favorite question");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await signup({
        username: formData.username.trim(),
        password: formData.password,
        favoriteQuestion: resolvedQuestion,
        favoriteAnswer: favoriteAnswer.trim(),
      });
      if (res?.success) {
        setFormData({ username: "", password: "" });
        setConfirmPassword("");
        setCustomQuestion("");
        setFavoriteAnswer("");
        navigate("/dashboard");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authUser) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center pt-24 pb-12 px-4">
        <div className="w-full max-w-md glass-panel rounded-2xl p-8 text-center">
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Already signed in as {authUser.username}
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Role: {authUser.role === "admin" ? "Admin" : "Operator"}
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
            <button
              type="button"
              onClick={logout}
              className="w-full py-2.5 rounded-xl text-sm font-semibold border cursor-pointer text-[var(--text-secondary)] hover:text-[var(--danger)] hover:border-[var(--danger)]"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-color)",
              }}
            >
              Logout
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
            Request Access
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Create an operator account (maximum 2 user accounts allowed)
          </p>
        </div>

        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Username
            </label>
            <div className="relative">
              <HiOutlineUser className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              <input
                type="text"
                placeholder="Choose username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="ui-input pl-10 pr-4 py-2.5 text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
              Password
            </label>
            <div className="relative">
              <HiOutlineLockClosed className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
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
              Confirm Password
            </label>
            <div className="relative">
              <HiOutlineLockClosed className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="ui-input pl-10 pr-4 py-2.5 text-sm"
                required
              />
            </div>
          </div>

          {/* Security / Favorite Question */}
          <div
            className="pt-3 border-t flex flex-col gap-3"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
              Choose a favorite question below — it will be used if you ever need to reset or change your password.
            </p>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                Favorite Question
              </label>
              <div className="relative">
                <HiOutlineQuestionMarkCircle className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                <select
                  value={selectedQuestion}
                  onChange={(e) => setSelectedQuestion(e.target.value)}
                  className="ui-input pl-10 pr-4 py-2.5 text-sm cursor-pointer"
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
              </div>
            </div>

            {selectedQuestion === CUSTOM_QUESTION_VALUE && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                  Custom Question
                </label>
                <input
                  type="text"
                  placeholder="Enter your custom security question"
                  value={customQuestion}
                  onChange={(e) => setCustomQuestion(e.target.value)}
                  className="ui-input px-4 py-2.5 text-sm"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5">
                Security Answer
              </label>
              <div className="relative">
                <HiOutlineKey className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Enter your answer (not case-sensitive)"
                  value={favoriteAnswer}
                  onChange={(e) => setFavoriteAnswer(e.target.value)}
                  className="ui-input pl-10 pr-4 py-2.5 text-sm"
                  required
                />
              </div>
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
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div
          className="mt-6 pt-5 border-t flex items-center justify-center gap-4 text-xs"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <Link to="/" className="text-[var(--text-muted)] hover:text-[var(--accent)]">
            Return Home
          </Link>
          <span className="text-[var(--text-disabled)]">|</span>
          <Link to="/login" className="text-[var(--text-muted)] hover:text-[var(--accent)]">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
