import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useFontSize } from "../context/FontSizeContext";
import { useAuthStore } from "../store/useAuthStore";
import { useState } from "react";
import {
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlinePlus,
  HiOutlineShieldCheck,
  HiOutlineArrowRightOnRectangle,
  HiOutlineKey,
} from "react-icons/hi2";

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { theme, toggleTheme } = useTheme();
  const { fontSize, increase, decrease, reset, MIN_SIZE, MAX_SIZE } = useFontSize();
  const { authUser, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname === path;
  const isAdmin = authUser?.role === "admin";

  const scrollToSection = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        className="pointer-events-auto max-w-7xl mx-auto h-16 px-4 sm:px-6 rounded-2xl backdrop-blur-xl flex items-center justify-between gap-4"
        style={{
          backgroundColor: "var(--nav-bg)",
          border: "1px solid var(--nav-border)",
          boxShadow: "var(--shadow-md)",
        }}
      >
        {/* Left: Brand + Primary Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl border transition-all hover:border-[var(--border-hover)]"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
            }}
          >
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold tracking-wider"
              style={{
                backgroundColor: "var(--accent-dim)",
                color: "var(--accent)",
                border: "1px solid var(--accent-glow)",
              }}
            >
              HAL
            </span>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="text-xs font-bold tracking-wide text-[var(--text-primary)]">
                Online Register
              </span>
              <span className="text-[10px] font-medium text-[var(--text-muted)]">
                Command Suite
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1">
            <li>
              <Link
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="px-3.5 py-2 rounded-xl text-sm font-medium transition-colors"
                style={{
                  color: isActive("/") ? "var(--accent)" : "var(--text-secondary)",
                  backgroundColor: isActive("/") ? "var(--accent-dim)" : "transparent",
                }}
              >
                Home
              </Link>
            </li>
            {isHome && (
              <>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection("fleet")}
                    className="px-3.5 py-2 rounded-xl text-sm font-medium cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                  >
                    Fleet
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection("imperatives")}
                    className="px-3.5 py-2 rounded-xl text-sm font-medium cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                  >
                    Imperatives
                  </button>
                </li>
              </>
            )}
            <li>
              <Link
                to="/dashboard"
                className="px-3.5 py-2 rounded-xl text-sm font-medium transition-colors"
                style={{
                  color: isActive("/dashboard") ? "var(--accent)" : "var(--text-secondary)",
                  backgroundColor: isActive("/dashboard") ? "var(--accent-dim)" : "transparent",
                }}
              >
                Dashboard
              </Link>
            </li>
            {isAdmin && (
              <li>
                <Link
                  to="/admin/users"
                  className="px-3.5 py-2 rounded-xl text-sm font-medium transition-colors"
                  style={{
                    color: isActive("/admin/users") ? "var(--accent)" : "var(--text-secondary)",
                    backgroundColor: isActive("/admin/users") ? "var(--accent-dim)" : "transparent",
                  }}
                >
                  Users
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Right: Utilities + Auth + CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Font Size Controls */}
          <div
            className="hidden sm:flex items-center rounded-xl overflow-hidden h-9"
            style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-color)",
            }}
          >
            <button
              id="font-size-decrease-btn"
              type="button"
              onClick={decrease}
              disabled={fontSize <= MIN_SIZE}
              title="Decrease font size"
              aria-label="Decrease font size"
              className="px-2.5 h-full text-xs font-bold hover:bg-[var(--bg-surface-hover)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer text-[var(--text-primary)]"
            >
              A−
            </button>
            <button
              id="font-size-reset-btn"
              type="button"
              onClick={reset}
              title="Reset font size (16px)"
              aria-label="Reset font size"
              className="px-2.5 h-full text-[11px] font-semibold border-x hover:bg-[var(--bg-surface-hover)] cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-primary)] tabular-nums"
              style={{ borderColor: "var(--border-color)" }}
            >
              {fontSize}px
            </button>
            <button
              id="font-size-increase-btn"
              type="button"
              onClick={increase}
              disabled={fontSize >= MAX_SIZE}
              title="Increase font size"
              aria-label="Increase font size"
              className="px-2.5 h-full text-xs font-bold hover:bg-[var(--bg-surface-hover)] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer text-[var(--text-primary)]"
            >
              A+
            </button>
          </div>

          {/* Theme Toggle Switch */}
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="h-9 px-3 rounded-xl flex items-center gap-2 text-xs font-semibold cursor-pointer border hover:border-[var(--border-hover)]"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            {theme === "dark" ? (
              <>
                <HiOutlineSun className="w-4 h-4 text-amber-400" />
                <span className="hidden lg:inline">Light</span>
              </>
            ) : (
              <>
                <HiOutlineMoon className="w-4 h-4 text-[var(--accent)]" />
                <span className="hidden lg:inline">Dark</span>
              </>
            )}
          </button>

          {/* Admin / Auth Status */}
          {authUser ? (
            <div className="hidden md:flex items-center gap-1.5">
              <span
                className="h-9 px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-semibold border"
                style={{
                  backgroundColor: isAdmin ? "var(--success-dim)" : "var(--bg-surface)",
                  borderColor: isAdmin
                    ? "color-mix(in srgb, var(--success) 35%, transparent)"
                    : "var(--border-color)",
                  color: isAdmin ? "var(--success)" : "var(--text-secondary)",
                }}
              >
                <HiOutlineShieldCheck className="w-4 h-4" />
                <span>{isAdmin ? "Admin" : authUser.username}</span>
              </span>
              <Link
                to="/change-password"
                title="Change Password"
                aria-label="Change Password"
                className="h-9 w-9 rounded-xl flex items-center justify-center border hover:border-[var(--border-hover)]"
                style={{
                  backgroundColor: isActive("/change-password")
                    ? "var(--accent-dim)"
                    : "var(--bg-surface)",
                  borderColor: isActive("/change-password")
                    ? "var(--accent-glow)"
                    : "var(--border-color)",
                  color: isActive("/change-password")
                    ? "var(--accent)"
                    : "var(--text-secondary)",
                }}
              >
                <HiOutlineKey className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={logout}
                title="Logout"
                aria-label="Logout"
                className="h-9 w-9 rounded-xl flex items-center justify-center border cursor-pointer text-[var(--text-muted)] hover:text-[var(--danger)] hover:border-[var(--danger)]"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-color)",
                }}
              >
                <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold border hover:border-[var(--border-hover)]"
              style={{
                backgroundColor: isActive("/login") ? "var(--accent-dim)" : "var(--bg-surface)",
                borderColor: isActive("/login") ? "var(--accent-glow)" : "var(--border-color)",
                color: isActive("/login") ? "var(--accent)" : "var(--text-secondary)",
              }}
            >
              <HiOutlineShieldCheck className="w-4 h-4" />
              <span>Admin</span>
            </Link>
          )}

          {/* Create Register CTA */}
          <Link
            to="/createregister"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-xl text-xs font-semibold tracking-wide uppercase shadow-sm hover:opacity-95 active:scale-[0.98]"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            <HiOutlinePlus className="w-4 h-4 stroke-[2.5]" />
            <span>New Register</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden h-9 w-9 rounded-xl flex items-center justify-center border cursor-pointer"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            {mobileOpen ? <HiOutlineXMark className="w-5 h-5" /> : <HiOutlineBars3 className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          className="pointer-events-auto md:hidden max-w-7xl mx-auto mt-2 p-4 rounded-2xl backdrop-blur-xl flex flex-col gap-2"
          style={{
            backgroundColor: "var(--nav-bg)",
            border: "1px solid var(--nav-border)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="px-3.5 py-2.5 rounded-xl text-sm font-medium"
            style={{
              color: isActive("/") ? "var(--accent)" : "var(--text-primary)",
              backgroundColor: isActive("/") ? "var(--accent-dim)" : "transparent",
            }}
          >
            Home
          </Link>
          {isHome && (
            <>
              <button
                type="button"
                onClick={() => scrollToSection("fleet")}
                className="text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]"
              >
                Fleet
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("imperatives")}
                className="text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]"
              >
                Imperatives
              </button>
            </>
          )}
          <Link
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="px-3.5 py-2.5 rounded-xl text-sm font-medium"
            style={{
              color: isActive("/dashboard") ? "var(--accent)" : "var(--text-primary)",
              backgroundColor: isActive("/dashboard") ? "var(--accent-dim)" : "transparent",
            }}
          >
            Dashboard
          </Link>
          {isAdmin && (
            <Link
              to="/admin/users"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-xl text-sm font-medium"
              style={{
                color: isActive("/admin/users") ? "var(--accent)" : "var(--text-primary)",
                backgroundColor: isActive("/admin/users") ? "var(--accent-dim)" : "transparent",
              }}
            >
              Manage Users
            </Link>
          )}
          {authUser ? (
            <>
              <Link
                to="/change-password"
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-sm font-medium"
                style={{
                  color: isActive("/change-password")
                    ? "var(--accent)"
                    : "var(--text-primary)",
                  backgroundColor: isActive("/change-password")
                    ? "var(--accent-dim)"
                    : "transparent",
                }}
              >
                Change Password
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-[var(--danger)] hover:bg-[var(--danger-dim)]"
              >
                Logout ({isAdmin ? "Admin" : authUser.username})
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[var(--accent)] border text-center"
              style={{ borderColor: "var(--accent-glow)", backgroundColor: "var(--accent-dim)" }}
            >
              Admin
            </Link>
          )}
          <div className="pt-2 mt-1 border-t flex items-center justify-between gap-3" style={{ borderColor: "var(--border-color)" }}>
            <div
              className="flex items-center rounded-xl overflow-hidden h-9"
              style={{
                backgroundColor: "var(--bg-surface)",
                border: "1px solid var(--border-color)",
              }}
            >
              <button
                type="button"
                onClick={decrease}
                disabled={fontSize <= MIN_SIZE}
                className="px-2.5 h-full text-xs font-bold disabled:opacity-35"
              >
                A−
              </button>
              <button
                type="button"
                onClick={reset}
                className="px-2.5 h-full text-[11px] font-semibold border-x text-[var(--text-muted)]"
                style={{ borderColor: "var(--border-color)" }}
              >
                {fontSize}px
              </button>
              <button
                type="button"
                onClick={increase}
                disabled={fontSize >= MAX_SIZE}
                className="px-2.5 h-full text-xs font-bold disabled:opacity-35"
              >
                A+
              </button>
            </div>
            <Link
              to="/createregister"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-xl text-xs font-semibold uppercase"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              <HiOutlinePlus className="w-4 h-4" />
              New Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
