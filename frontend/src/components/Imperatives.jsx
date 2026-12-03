const imperativeCards = [
  {
    id: "IMP-01",
    stat: "75%",
    label: "INDIGENOUS CONTENT",
    desc: "Domestic sourcing target across combat platform programmes.",
    progress: "75%",
  },
  {
    id: "IMP-02",
    stat: "8%",
    label: "R&D REINVESTMENT",
    desc: "Revenue committed to design bureaus and next-gen propulsion.",
    progress: "55%",
  },
  {
    id: "IMP-03",
    stat: "1,000+",
    label: "MSME PARTNERS",
    desc: "Tier-2 and Tier-3 vendors integrated into the supply chain.",
    progress: "88%",
  },
];

const Imperatives = () => {
  return (
    <section id="imperatives" className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <p
              className="text-xs font-bold tracking-[0.22em] uppercase mb-2"
              style={{ color: "var(--accent)" }}
            >
              02 // Strategic Imperatives
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[var(--text-primary)]">
              Atmanirbhar Bharat — Indigenization at Scale
            </h2>
          </div>

          <p className="md:max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
            Self-reliance measured in hardware: airframes, avionics stacks, propulsion and
            MRO capability developed and sustained on Indian soil.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {imperativeCards.map((c) => (
            <div
              key={c.id}
              className="group relative flex flex-col p-6 rounded-2xl glass-panel transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-hover)]"
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-[0.18em] uppercase"
                  style={{
                    backgroundColor: "var(--accent-dim)",
                    color: "var(--accent)",
                  }}
                >
                  {c.id}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    backgroundColor: "var(--accent)",
                    boxShadow: "0 0 8px var(--accent-glow)",
                  }}
                />
              </div>

              <span className="text-4xl sm:text-5xl font-black tracking-tight text-[var(--text-primary)] leading-none">
                {c.stat}
              </span>
              <span
                className="mt-3 text-xs font-bold tracking-[0.18em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                {c.label}
              </span>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] flex-1">
                {c.desc}
              </p>

              {/* Progress indicator bar */}
              <div
                className="mt-6 h-1.5 w-full rounded-full overflow-hidden"
                style={{ backgroundColor: "var(--bg-surface)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: c.progress,
                    backgroundColor: "var(--accent)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Imperatives;
