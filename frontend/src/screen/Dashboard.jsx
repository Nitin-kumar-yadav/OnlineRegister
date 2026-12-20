import { useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { useRegisterStore } from "../store/useRegisterStore";
import { useAuthStore } from "../store/useAuthStore";
import {
  HiOutlineMagnifyingGlass,
  HiOutlinePlus,
  HiOutlineFolderOpen,
  HiOutlineShieldCheck,
  HiOutlineLockClosed,
  HiOutlineUsers,
} from "react-icons/hi2";

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { register } = useRegisterStore();
  const { authUser } = useAuthStore();
  const totalCount = Array.isArray(register) ? register.length : 0;
  const isLoggedIn = Boolean(authUser);
  const isAdmin = authUser?.role === "admin";

  return (
    <div className="min-h-screen w-full pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Command Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.18em] uppercase border"
                style={{
                  backgroundColor: "var(--accent-dim)",
                  borderColor: "var(--accent-glow)",
                  color: "var(--accent)",
                }}
              >
                <HiOutlineFolderOpen className="w-3.5 h-3.5" />
                <span>Workspace Directory</span>
              </div>

              {isLoggedIn ? (
                <>
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border"
                    style={{
                      backgroundColor: "var(--success-dim)",
                      borderColor: "color-mix(in srgb, var(--success) 35%, transparent)",
                      color: "var(--success)",
                    }}
                  >
                    <HiOutlineShieldCheck className="w-3.5 h-3.5" />
                    Signed in as {authUser.username} · Delete Enabled
                  </span>
                  {isAdmin && (
                    <Link
                      to="/admin/users"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border hover:border-[var(--border-hover)]"
                      style={{
                        backgroundColor: "var(--accent-dim)",
                        borderColor: "var(--accent-glow)",
                        color: "var(--accent)",
                      }}
                    >
                      <HiOutlineUsers className="w-3.5 h-3.5" />
                      Manage Users
                    </Link>
                  )}
                </>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border hover:border-[var(--border-hover)]"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-muted)",
                  }}
                >
                  <HiOutlineLockClosed className="w-3.5 h-3.5" />
                  Login required to delete registers
                </Link>
              )}
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
                My Registers
              </h1>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-secondary)",
                }}
              >
                {totalCount} {totalCount === 1 ? "register" : "registers"}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Select a digital register to inspect records, add entries, or export reports.
            </p>
          </div>

          {/* Search + Action Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative min-w-[240px]">
              <HiOutlineMagnifyingGlass className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search registers..."
                className="ui-input pl-10 pr-4 py-2.5 text-sm"
              />
            </div>
            <Link
              to="/createregister"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap hover:opacity-95"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
                boxShadow: "var(--shadow-glow)",
              }}
            >
              <HiOutlinePlus className="w-4 h-4 stroke-[2.5]" />
              Create Register
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-8"
          style={{ backgroundColor: "var(--border-subtle)" }}
        />

        {/* Register Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <Card searchQuery={searchQuery} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
