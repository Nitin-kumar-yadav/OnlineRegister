import lcaTejas from "../assets/LCATejas.png";
import alhDhruv from "../assets/ALHDhruv.png";
import lchPrachand from "../assets/LCHPrachand.png";

const platforms = [
  {
    image: lcaTejas,
    code: "AIR-01",
    name: "LCA Tejas",
    role: "Multirole Light Combat Aircraft",
    specs: [
      { label: "MAX SPEED", value: "Mach 1.8" },
      { label: "CEILING", value: "16,500 m" },
      { label: "COMBAT RADIUS", value: "500 km" },
    ],
  },
  {
    image: lchPrachand,
    code: "ROT-02",
    name: "LCH Prachand",
    role: "High-Altitude Light Combat Helicopter",
    specs: [
      { label: "SERVICE ALT.", value: "5,000 m" },
      { label: "MAX SPEED", value: "268 km/h" },
      { label: "PAYLOAD", value: "700 kg" },
    ],
  },
  {
    image: alhDhruv,
    code: "UTL-03",
    name: "ALH Dhruv",
    role: "Advanced Light Utility Helicopter",
    specs: [
      { label: "RANGE", value: "630 km" },
      { label: "MAX SPEED", value: "280 km/h" },
      { label: "CREW + TROOPS", value: "2 + 12" },
    ],
  },
];

const Fleet = () => {
  return (
    <section id="fleet" className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p
              className="text-xs font-bold tracking-[0.22em] uppercase mb-2"
              style={{ color: "var(--accent)" }}
            >
              01 // Fleet Profiles
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Operational Platforms
            </h2>
          </div>
          <p className="md:max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
            Live capability profiles for indigenous combat and utility platforms currently
            in active series production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {platforms.map((p) => (
            <article
              key={p.name}
              className="group relative flex flex-col rounded-2xl overflow-hidden glass-panel transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--border-hover)]"
            >
              {/* Top accent bar on hover */}
              <div
                className="h-0.5 w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ backgroundColor: "var(--accent)" }}
              />

              {/* Platform Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-[0.16em] uppercase bg-black/55 text-white border border-white/25 backdrop-blur-md">
                    Indigenous
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-black/55 text-sky-300 border border-white/15 backdrop-blur-md">
                    {p.code}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {p.role}
                </p>

                <div
                  className="my-5 h-px w-full"
                  style={{ backgroundColor: "var(--border-subtle)" }}
                />

                <dl className="flex flex-col gap-3 mt-auto">
                  {p.specs.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between text-sm px-3 py-2 rounded-lg"
                      style={{ backgroundColor: "var(--bg-surface)" }}
                    >
                      <dt className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--text-muted)]">
                        {s.label}
                      </dt>
                      <dd
                        className="font-semibold tabular-nums"
                        style={{ color: "var(--accent)" }}
                      >
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
