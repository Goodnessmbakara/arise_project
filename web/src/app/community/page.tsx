import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Community — ARISE ICT Hub",
};

const stories = [
  {
    name: "Emeka O.",
    origin: "From Anambra — lives in Uyo",
    track: "Full-Stack Development",
    quote:
      "I came here for work five years ago. This state has been good to me. ARISE ICT Hub gave me the skills to stop depending on a single employer. I built my first app in week 4.",
    initials: "EO",
    color: "var(--color-akwa-orange)",
  },
  {
    name: "Habiba M.",
    origin: "From Kano — lives in Eket",
    track: "Web Fundamentals",
    quote:
      "I always thought coding was not for people like me. Now I have a portfolio and three clients. The instructors never made me feel like an outsider.",
    initials: "HM",
    color: "var(--color-akwa-green)",
  },
  {
    name: "Chisom A.",
    origin: "Akwa-Ibom indigene, Uyo",
    track: "Full-Stack Development",
    quote:
      "What surprised me was how diverse the cohort was. We had people from Rivers, Anambra, even one person from Plateau State. We all graduated together. That felt right.",
    initials: "CA",
    color: "var(--color-ocean)",
  },
  {
    name: "Tunde B.",
    origin: "From Lagos — lives in Uyo",
    track: "Digital Skills Essentials",
    quote:
      "I was skeptical about a free program. But the government takes this seriously. Governor Eno came to our graduation. That tells you everything.",
    initials: "TB",
    color: "var(--color-akwa-brown)",
  },
];

export default function Community() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--color-akwa-green)] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
            Community
          </p>
          <h1 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl mb-4 max-w-2xl">
            Akwa-Ibom is diverse.
            <br />
            <span className="text-white/70">So is our cohort.</span>
          </h1>
          <p className="text-white/70 max-w-lg leading-relaxed">
            Every ethnic nationality, every background — when you graduate from
            the ARISE ICT Hub, you graduate together.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--color-border)] rounded-2xl overflow-hidden shadow-sm">
          {[
            { val: "135+", label: "Cohort 1 graduates" },
            { val: "20+", label: "States of origin represented" },
            { val: "31", label: "LGAs reached" },
            { val: "Feb 2026", label: "First graduation" },
          ].map(({ val, label }) => (
            <div key={label} className="bg-white px-6 py-8 text-center">
              <p className="font-[family-name:var(--font-display)] font-extrabold text-2xl text-[var(--color-akwa-orange)] mb-1">
                {val}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Grad stories */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="font-[family-name:var(--font-display)] font-bold text-3xl text-[var(--color-text)] mb-10 text-center">
          Voices from the cohort
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {stories.map(({ name, origin, track, quote, initials, color }) => (
            <div
              key={name}
              className="p-8 rounded-2xl bg-white border border-[var(--color-border)] flex flex-col gap-5"
            >
              <p className="text-sm text-[var(--color-text)] leading-relaxed italic">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold font-[family-name:var(--font-display)] shrink-0"
                  style={{ backgroundColor: color }}
                >
                  {initials}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[var(--color-text)]">{name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{origin}</p>
                  <p className="text-xs mt-0.5 font-medium" style={{ color }}>
                    {track}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-text)] text-white py-20 px-6 text-center">
        <h2 className="font-[family-name:var(--font-display)] font-extrabold text-3xl mb-4">
          Be part of Cohort 2
        </h2>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          Your story belongs here too. Apply and join a cohort that looks like all of Nigeria.
        </p>
        <Link
          href="/apply"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-akwa-orange)] text-white font-semibold hover:bg-[var(--color-akwa-orange-dark)] transition-colors"
        >
          Apply Now <ChevronRight size={18} />
        </Link>
      </section>
    </>
  );
}
