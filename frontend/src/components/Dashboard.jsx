import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-4">
      <div className="glass-panel p-8 rounded-2xl max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-3">
          Dashboard
        </h1>
        <p className="text-sm text-[var(--text-muted)] mb-8">
          Welcome back! Manage your registers and operational records.
        </p>
        <div className="space-y-3">
          <Link
            to="/dashboard"
            className="block w-full py-2.5 px-4 rounded-xl text-sm font-semibold"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            Open Registers
          </Link>
          <Link
            to="/createregister"
            className="block w-full py-2.5 px-4 rounded-xl text-sm font-semibold border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            Create Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
