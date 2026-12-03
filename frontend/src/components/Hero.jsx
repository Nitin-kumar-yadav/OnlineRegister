import { Link } from "react-router-dom";
import heroBg from "../assets/hero.png";
import { useTheme } from "../context/ThemeContext";
import { HiArrowRight, HiOutlineShieldCheck, HiOutlineDocumentArrowDown, HiOutlineTableCells } from "react-icons/hi2";

const capabilities = [
  { icon: HiOutlineTableCells, label: "Dynamic Custom Schemas" },
  { icon: HiOutlineShieldCheck, label: "IP & Timestamp Audit Trail" },
  { icon: HiOutlineDocumentArrowDown, label: "One-Click Excel Export" },
];

const Hero = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="relative w-full overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8">
      {/* Subtle atmospheric backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(circle at 75% 30%, rgba(56,189,248,0.14), transparent 55%)"
            : "radial-gradient(circle at 75% 30%, rgba(2,132,199,0.10), transparent 55%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div
          className="lg:col-span-7 flex flex-col items-start"
          style={{ animation: "fadeInUp 0.6s ease both" }}
        >
          {/* Eyebrow Pill */}
          <div
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full mb-6 border"
            style={{
              backgroundColor: "var(--accent-dim)",
              borderColor: "var(--accent-glow)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <span
              className="text-[11px] font-bold tracking-[0.2em] uppercase"
              style={{ color: "var(--accent)" }}
            >
              Hindustan Aeronautics Limited
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]">
            Leading the Skies
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: isDark
                  ? "linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)"
                  : "linear-gradient(135deg, #0284c7 0%, #4f46e5 100%)",
              }}
            >
              with Precision Registers
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-2xl text-[var(--text-secondary)]">
            Design, manufacture and lifecycle support of combat aircraft, rotary platforms
            and aero-engines — engineered in India and backed by structured, real-time
            digital logbooks across every operational unit.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:translate-y-[-1px]"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
                boxShadow: "var(--shadow-glow)",
              }}
            >
              Open Command Dashboard
              <HiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/createregister"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border hover:border-[var(--border-hover)] hover:bg-[var(--bg-surface-hover)]"
              style={{
                backgroundColor: "var(--bg-card)",
                borderColor: "var(--border-color)",
                color: "var(--text-primary)",
              }}
            >
              Create New Register
            </Link>
          </div>

          {/* Capability Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {capabilities.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border"
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-secondary)",
                }}
              >
                <Icon className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Showcase Visual Card */}
        <div
          className="lg:col-span-5"
          style={{ animation: "fadeInUp 0.8s ease 0.12s both" }}
        >
          <div
            className="relative rounded-3xl overflow-hidden border p-2.5 glass-panel"
            style={{
              borderColor: "var(--border-color)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4]">
              <img
                src={heroBg}
                alt="HAL Aerospace Operations"
                className="w-full h-full object-cover"
                style={{ animation: "kenBurns 18s ease-in-out infinite alternate" }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: isDark
                    ? "linear-gradient(to top, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.2) 55%, transparent 100%)"
                    : "linear-gradient(to top, rgba(15,23,42,0.82) 0%, rgba(15,23,42,0.12) 55%, transparent 100%)",
                }}
              />

              {/* Top Telemetry Pill */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.18em] uppercase bg-black/50 text-white border border-white/20 backdrop-blur-md">
                  8 Decades · Active Fleet
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  SYSTEM ONLINE
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/45 border border-white/15 backdrop-blur-md text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">
                  Digital Logbook Architecture
                </p>
                <p className="mt-1 text-sm font-medium text-white/90">
                  Structured field schemas, instant date filtering, and audit-ready Excel exports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
