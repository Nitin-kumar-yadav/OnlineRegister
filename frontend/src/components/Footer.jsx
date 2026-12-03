import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

const Footer = () => {
  return (
    <footer
      className="w-full mt-12 border-t"
      style={{
        borderColor: "var(--border-color)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-extrabold tracking-wider"
                style={{
                  backgroundColor: "var(--accent-dim)",
                  border: "1px solid var(--accent-glow)",
                  color: "var(--accent)",
                }}
              >
                HAL
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  Hindustan Aeronautics
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Online Register System
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed max-w-sm text-[var(--text-muted)]">
              Design, manufacture and lifecycle support of combat aircraft, rotary
              platforms and aero-engines — engineered in India.
            </p>
            <span
              className="inline-block mt-4 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
              style={{
                backgroundColor: "var(--accent-dim)",
                border: "1px solid var(--accent-glow)",
                color: "var(--accent)",
              }}
            >
              Atmanirbhar Bharat
            </span>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-4 text-[var(--text-secondary)]">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent)]"
                >
                  Command Home
                  <HiArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent)]"
                >
                  Dashboard
                  <HiArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link
                  to="/createregister"
                  className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent)]"
                >
                  Create Register
                  <HiArrowUpRight size={12} />
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent)]"
                >
                  Operator Login
                  <HiArrowUpRight size={12} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Developer */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-3">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--text-muted)]">
              Developed by
            </p>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              Nitin Kumar Yadav
            </p>
            <a
              href="https://github.com/Nitin-kumar-yadav"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border hover:border-[var(--border-hover)] hover:text-[var(--accent)]"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <FaGithub size={14} />
              GitHub Profile
            </a>
          </div>
        </div>

        <div
          className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)]"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <p>© {new Date().getFullYear()} Hindustan Aeronautics Limited. All rights reserved.</p>
          <p>Engineered in India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
