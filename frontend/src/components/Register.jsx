import { Link } from "react-router-dom";
import { HiOutlineTableCells, HiArrowRight } from "react-icons/hi2";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4">
      <div className="glass-panel rounded-2xl p-10 max-w-md w-full text-center flex flex-col items-center">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border"
          style={{
            backgroundColor: "var(--accent-dim)",
            borderColor: "var(--accent-glow)",
            color: "var(--accent)",
          }}
        >
          <HiOutlineTableCells className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Registers</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Browse existing registers or create a new custom register schema.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            Dashboard
            <HiArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/createregister"
            className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            Create New
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
