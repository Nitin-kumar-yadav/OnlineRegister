import { useRegisterStore } from "../store/useRegisterStore";
import { useAuthStore } from "../store/useAuthStore";
import { useEffect, useState } from "react";
import Loader from "./Loader";
import { useNavigate, Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import {
  HiOutlineArrowRight,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineDocumentText,
  HiOutlineHashtag,
  HiOutlinePlus,
} from "react-icons/hi2";
import toast from "react-hot-toast";

const Card = ({ searchQuery = "" }) => {
  const { getAllRegister, register, deleteRegister } = useRegisterStore();
  const { authUser } = useAuthStore();
  const navigate = useNavigate();
  const [deletingId, setDeletingId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);

  const isLoggedIn = Boolean(authUser);

  useEffect(() => {
    getAllRegister();
  }, [getAllRegister]);

  if (!register || !Array.isArray(register)) {
    return (
      <div className="col-span-full py-20 flex justify-center">
        <Loader />
      </div>
    );
  }

  const filtered = register.filter((item) =>
    (item.registerName || "").toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const viewRegister = (id) => {
    navigate(`/viewregister/${id}`);
  };

  const handleDelete = async (e, id, name) => {
    e.stopPropagation();

    if (!isLoggedIn) {
      toast.error("Please log in to delete registers");
      return;
    }

    if (confirmId !== id) {
      setConfirmId(id);
      return;
    }

    setDeletingId(id);
    setConfirmId(null);
    try {
      await deleteRegister(id);
      toast.success(`"${name}" and all its entries deleted`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete register");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCancelConfirm = (e) => {
    e.stopPropagation();
    setConfirmId(null);
  };

  if (register.length === 0) {
    return (
      <div className="col-span-full">
        <div className="glass-panel rounded-2xl p-12 flex flex-col items-center justify-center text-center max-w-md mx-auto">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 border"
            style={{
              backgroundColor: "var(--accent-dim)",
              borderColor: "var(--accent-glow)",
              color: "var(--accent)",
            }}
          >
            <HiOutlineDocumentText className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[var(--text-primary)]">No registers yet</h3>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Create your first custom digital register to start logging structured records.
          </p>
          <Link
            to="/createregister"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            <HiOutlinePlus className="w-4 h-4" />
            Create First Register
          </Link>
        </div>
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="col-span-full">
        <div className="glass-panel rounded-2xl p-10 text-center max-w-md mx-auto">
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            No registers match &ldquo;{searchQuery}&rdquo;
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {filtered.map((item) => {
        const initial = (item.registerName || "R").charAt(0).toUpperCase();
        const isConfirming = confirmId === item._id;
        const startLetter = item.startLetterNumber ?? item.startSerialNumber ?? 1;
        const nextLetter = item.nextLetterNumber ?? item.nextSerialNumber ?? startLetter;

        return (
          <div
            key={item._id}
            onClick={() => viewRegister(item._id)}
            className="group relative flex flex-col rounded-2xl p-5 glass-panel cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-[var(--border-hover)]"
          >
            {/* Top Header Row */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-base font-bold shrink-0 border"
                style={{
                  backgroundColor: "var(--accent-dim)",
                  borderColor: "var(--accent-glow)",
                  color: "var(--accent)",
                }}
              >
                {initial}
              </div>

              {/* Delete Action — Logged-in Users Only */}
              {isLoggedIn && (
                <div onClick={(e) => e.stopPropagation()}>
                  {isConfirming ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => handleDelete(e, item._id, item.registerName)}
                        disabled={deletingId === item._id}
                        className="px-2.5 py-1 text-xs font-semibold rounded-lg cursor-pointer disabled:opacity-50"
                        style={{
                          color: "var(--danger)",
                          backgroundColor: "var(--danger-dim)",
                          border: "1px solid var(--danger)",
                        }}
                      >
                        {deletingId === item._id ? "..." : "Delete"}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelConfirm}
                        className="px-2.5 py-1 text-xs font-medium rounded-lg cursor-pointer border"
                        style={{
                          color: "var(--text-secondary)",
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
                      onClick={(e) => handleDelete(e, item._id, item.registerName)}
                      title="Delete register"
                      aria-label={`Delete ${item.registerName}`}
                      className="p-2 rounded-lg text-[var(--text-muted)] sm:opacity-0 sm:group-hover:opacity-100 hover:text-[var(--danger)] hover:bg-[var(--danger-dim)] transition-all cursor-pointer"
                    >
                      <FaTrash size={12} />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Register Name */}
            <h3 className="text-lg font-bold text-[var(--text-primary)] tracking-tight break-words line-clamp-2 mb-4">
              {item.registerName}
            </h3>

            {/* Metadata Rows */}
            <div
              className="mt-auto pt-4 border-t flex flex-col gap-2 text-xs"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-center justify-between text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineHashtag className="w-3.5 h-3.5" />
                  Start Letter No.
                </span>
                <span className="font-mono font-semibold tabular-nums text-[var(--text-secondary)]">
                  #{startLetter}
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineHashtag className="w-3.5 h-3.5" />
                  Next Letter No.
                </span>
                <span className="font-mono font-semibold tabular-nums" style={{ color: "var(--accent)" }}>
                  #{nextLetter}
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineCalendar className="w-3.5 h-3.5" />
                  Created
                </span>
                <span className="font-medium text-[var(--text-secondary)] tabular-nums">
                  {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "N/A"}
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineClock className="w-3.5 h-3.5" />
                  Updated
                </span>
                <span className="font-medium text-[var(--text-secondary)] tabular-nums">
                  {item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : "N/A"}
                </span>
              </div>
            </div>

            {/* Footer Link Hint */}
            <div
              className="mt-4 pt-3 border-t flex items-center justify-between text-xs font-semibold"
              style={{ borderColor: "var(--border-subtle)", color: "var(--accent)" }}
            >
              <span>Open Register</span>
              <HiOutlineArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Card;
