import { Link } from "react-router-dom";
import { HiOutlineDocumentText, HiArrowRight } from "react-icons/hi2";

const Entries = () => {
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
          <HiOutlineDocumentText className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">Entries</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Select a register from your dashboard to inspect and manage its entries.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-contrast)",
            boxShadow: "var(--shadow-glow)",
          }}
        >
          Go to Dashboard
          <HiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default Entries;
