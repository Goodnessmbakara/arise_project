import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TestimonialScroller } from "@/components/testimonial-scroller";

export const metadata = {
  title: "Community — ARISE ICT Hub",
};

export default function Community() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--color-akwa-green)] text-white py-14 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
            Community
          </p>
          <h1 className="font-[family-name:var(--font-display)] font-extrabold text-3xl md:text-4xl lg:text-5xl mb-4 max-w-2xl">
            Akwa-Ibom is diverse.{" "}
            <span className="text-white/70">So is our cohort.</span>
          </h1>
          <p className="text-white/70 max-w-lg leading-relaxed">
            Every ethnic nationality, every background — when you graduate from
            the ARISE ICT Hub, you graduate together.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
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

      {/* Grad stories — auto-scrolling panel */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 md:pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-2xl md:text-3xl text-[var(--color-text)]">
            Voices from the cohort
          </h2>
          <p className="text-sm text-[var(--color-text-muted)]">Hover to pause</p>
        </div>
        <TestimonialScroller />
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-text)] text-white py-14 md:py-20 px-6 text-center">
        <h2 className="font-[family-name:var(--font-display)] font-extrabold text-2xl md:text-3xl mb-4">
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
