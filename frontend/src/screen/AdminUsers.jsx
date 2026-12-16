import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import Loader from "../components/Loader";
import { FaTrash } from "react-icons/fa";
import {
  HiOutlineArrowLeft,
  HiOutlineArrowPath,
  HiOutlineMagnifyingGlass,
  HiOutlineShieldCheck,
  HiOutlineUser,
  HiOutlineUsers,
} from "react-icons/hi2";

const AdminUsers = () => {
  const { authUser, users, isLoadingUsers, getAllUsers, deleteUser } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const isAdmin = authUser?.role === "admin";

  useEffect(() => {
    if (isAdmin) {
      getAllUsers();
    }
  }, [isAdmin, getAllUsers]);

  if (!isAdmin) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center pt-24 pb-12 px-4">
        <div className="glass-panel rounded-2xl p-8 max-w-md w-full text-center">
          <div
            className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4 border"
            style={{
              backgroundColor: "var(--danger-dim)",
              borderColor: "color-mix(in srgb, var(--danger) 35%, transparent)",
              color: "var(--danger)",
            }}
          >
            <HiOutlineShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-[var(--text-primary)]">
            Admin Access Required
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Only Admin accounts can view all users and remove unknown users.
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
              Admin Login
            </Link>
            <Link
              to="/dashboard"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const filteredUsers = users.filter((u) =>
    (u.username || "").toLowerCase().includes(searchQuery.trim().toLowerCase())
  );
  const regularUserCount = users.filter((u) => u.role !== "admin").length;

  const handleDelete = async (userId) => {
    if (confirmId !== userId) {
      setConfirmId(userId);
      return;
    }
    setDeletingId(userId);
    setConfirmId(null);
    try {
      await deleteUser(userId);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen w-full pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent)] mb-5"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.18em] uppercase mb-3 border"
              style={{
                backgroundColor: "var(--accent-dim)",
                borderColor: "var(--accent-glow)",
                color: "var(--accent)",
              }}
            >
              <HiOutlineUsers className="w-3.5 h-3.5" />
              <span>Admin Directory</span>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
                Registered Users
              </h1>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-secondary)",
                }}
              >
                {users.length} {users.length === 1 ? "user" : "users"}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums border"
                style={{
                  backgroundColor: regularUserCount > 2 ? "var(--warning-dim)" : "var(--accent-dim)",
                  borderColor:
                    regularUserCount > 2
                      ? "color-mix(in srgb, var(--warning) 40%, transparent)"
                      : "var(--accent-glow)",
                  color: regularUserCount > 2 ? "var(--warning)" : "var(--accent)",
                }}
              >
                User Limit: {regularUserCount} / 2
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Review all registered accounts and delete unknown or unauthorized users.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative min-w-[230px]">
              <HiOutlineMagnifyingGlass className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search username..."
                className="ui-input pl-10 pr-4 py-2.5 text-sm"
              />
            </div>
            <button
              type="button"
              onClick={getAllUsers}
              disabled={isLoadingUsers}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border cursor-pointer hover:border-[var(--border-hover)] disabled:opacity-50"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            >
              <HiOutlineArrowPath className={`w-4 h-4 ${isLoadingUsers ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="glass-panel rounded-2xl overflow-hidden">
          {isLoadingUsers && users.length === 0 ? (
            <div className="py-16">
              <Loader />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="py-16 px-6 text-center">
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                {searchQuery ? `No users match "${searchQuery}"` : "No users found"}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr
                    className="border-b"
                    style={{
                      backgroundColor: "var(--bg-table-head)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      #
                    </th>
                    <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Username
                    </th>
                    <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Role
                    </th>
                    <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Created
                    </th>
                    <th className="px-5 py-4 text-right text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                  {filteredUsers.map((user, index) => {
                    const isSelf = user._id === authUser?._id;
                    const isUserAdmin = user.role === "admin";
                    const isConfirming = confirmId === user._id;

                    return (
                      <tr
                        key={user._id}
                        className="transition-colors hover:bg-[var(--bg-table-row-hover)]"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <td className="px-5 py-3.5 text-xs font-mono tabular-nums text-[var(--text-muted)]">
                          {index + 1}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-8 h-8 rounded-lg flex items-center justify-center border shrink-0"
                              style={{
                                backgroundColor: isUserAdmin ? "var(--success-dim)" : "var(--bg-surface)",
                                borderColor: isUserAdmin
                                  ? "color-mix(in srgb, var(--success) 30%, transparent)"
                                  : "var(--border-color)",
                                color: isUserAdmin ? "var(--success)" : "var(--text-secondary)",
                              }}
                            >
                              {isUserAdmin ? (
                                <HiOutlineShieldCheck className="w-4 h-4" />
                              ) : (
                                <HiOutlineUser className="w-4 h-4" />
                              )}
                            </span>
                            <span className="text-sm font-semibold text-[var(--text-primary)]">
                              {user.username}
                            </span>
                            {isSelf && (
                              <span
                                className="px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                                style={{
                                  backgroundColor: "var(--accent-dim)",
                                  borderColor: "var(--accent-glow)",
                                  color: "var(--accent)",
                                }}
                              >
                                You
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider border"
                            style={
                              isUserAdmin
                                ? {
                                    backgroundColor: "var(--success-dim)",
                                    borderColor: "color-mix(in srgb, var(--success) 35%, transparent)",
                                    color: "var(--success)",
                                  }
                                : {
                                    backgroundColor: "var(--bg-surface)",
                                    borderColor: "var(--border-color)",
                                    color: "var(--text-secondary)",
                                  }
                            }
                          >
                            {user.role || "user"}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-xs whitespace-nowrap text-[var(--text-muted)]">
                          {user.createdAt
                            ? new Date(user.createdAt).toLocaleString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })
                            : "—"}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          {isSelf ? (
                            <span className="text-xs text-[var(--text-disabled)]">Protected</span>
                          ) : isConfirming ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDelete(user._id)}
                                disabled={deletingId === user._id}
                                className="px-2.5 py-1 text-xs font-semibold rounded-lg cursor-pointer disabled:opacity-50"
                                style={{
                                  color: "var(--danger)",
                                  backgroundColor: "var(--danger-dim)",
                                  border: "1px solid var(--danger)",
                                }}
                              >
                                {deletingId === user._id ? "Deleting..." : "Confirm"}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmId(null)}
                                className="px-2.5 py-1 text-xs font-medium rounded-lg border cursor-pointer text-[var(--text-secondary)]"
                                style={{
                                  backgroundColor: "var(--bg-surface)",
                                  borderColor: "var(--border-color)",
                                }}
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleDelete(user._id)}
                              title={`Delete ${user.username}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer hover:opacity-90"
                              style={{
                                color: "var(--danger)",
                                backgroundColor: "var(--danger-dim)",
                                borderColor: "color-mix(in srgb, var(--danger) 30%, transparent)",
                              }}
                            >
                              <FaTrash size={11} />
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
