import Link from "next/link";
import { ChevronRight, MapPin, Users2, Lightbulb } from "lucide-react";

export const metadata = {
  title: "About — ARISE ICT Hub",
};

const timeline = [
  {
    year: "2023",
    event: "Governor Umo Eno takes office, launches ARISE Agenda",
  },
  {
    year: "2024",
    event:
      "Ambassador Usikhifo appointed Personal Assistant on Volunteer Services; conceptualises the ARISE ICT Hub",
  },
  {
    year: "2025",
    event:
      "ARISE Plaza opens at No. 8 Etuk Street, off Aka Road, Uyo — providing a permanent operational base for the program",
  },
  {
    year: "Feb 2026",
    event:
      "First 135 graduates complete the ARISE ICT Hub bootcamp. Governor Eno attends the graduation ceremony.",
  },
  {
    year: "2026",
    event: "Cohort 2 opens — expanded curriculum, more LGAs reached",
  },
];

export default function About() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--color-akwa-orange-light)] border-b border-[var(--color-border)] py-14 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-akwa-orange)] mb-4">
            About
          </p>
          <h1 className="font-[family-name:var(--font-display)] font-extrabold text-3xl md:text-4xl lg:text-5xl text-[var(--color-text)] mb-6 max-w-2xl">
            Where you&apos;re from doesn&apos;t determine what you can build.
          </h1>
          <p className="text-[var(--color-text-muted)] max-w-xl leading-relaxed">
            ARISE ICT Hub was built on a simple belief: the Land of Promise
            keeps its promise — for everyone who calls Akwa-Ibom home.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20 grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        <div>
          <h2 className="font-[family-name:var(--font-display)] font-bold text-2xl md:text-3xl text-[var(--color-text)] mb-6">
            Our mission
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
            Akwa-Ibom State is home to hundreds of thousands of non-indigenous
            residents from across Nigeria and beyond — Igbo, Yoruba, Hausa,
            Efik, and more. They contribute to the state&apos;s economy, culture,
            and community every day.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
            The ARISE ICT Hub exists to ensure they also share in the state&apos;s
            digital future. Under Governor Umo Eno&apos;s ARISE Agenda — with its
            Education and Human Capital pillar — the Hub delivers free,
            practical tech skills to every resident, regardless of origin.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            We don&apos;t teach inspiration. We teach skills you can deploy.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {[
            {
              icon: Users2,
              title: "For all residents",
              body: "Indigenous and non-indigenous, young and adult — if you live in Akwa-Ibom, the Hub is for you.",
            },
            {
              icon: MapPin,
              title: "Rooted in Akwa-Ibom",
              body: "Run from ARISE Plaza, No. 8 Etuk Street off Aka Road, Uyo — with reach into all 31 LGAs under the ARISE Agenda.",
            },
            {
              icon: Lightbulb,
              title: "Government-backed",
              body: "Governor Eno personally attended our first graduation. This is state-level commitment to your future.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="flex gap-4 p-5 rounded-xl bg-white border border-[var(--color-border)]"
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--color-akwa-orange-light)] flex items-center justify-center shrink-0">
                <Icon size={18} className="text-[var(--color-akwa-orange)]" />
              </div>
              <div>
                <p className="font-semibold text-[var(--color-text)] text-sm mb-1">{title}</p>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coordinator */}
      <section className="bg-white border-y border-[var(--color-border)] py-14 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-8 md:mb-10">
            Leadership
          </p>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div className="flex items-start gap-5 sm:gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[var(--color-akwa-green)] flex items-center justify-center text-white font-extrabold font-[family-name:var(--font-display)] text-2xl shrink-0">
                SU
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] font-extrabold text-lg sm:text-xl text-[var(--color-text)] mb-1">
                  Amb. Sunday Usikhifo
                </p>
                <p className="text-sm text-[var(--color-akwa-orange)] font-medium">
                  Founder & Director of Studies
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1 leading-relaxed">
                  Personal Assistant to the Governor on Volunteer Services ·{" "}
                  Coordinator of Non-Indigenes, Akwa-Ibom State
                </p>
              </div>
            </div>

            <div>
              <p className="text-[var(--color-text-muted)] leading-relaxed text-sm mb-4">
                Ambassador Usikhifo leads with sacrifice before rhetoric. He
                established ARISE Plaza at No. 8 Etuk Street, off Aka Road,
                Uyo as the program&apos;s permanent home. He purchased and branded three buses for
                community outreach. He built the ARISE ICT Hub curriculum from
                conviction — that every resident of Akwa-Ibom deserves access to
                the digital economy.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed text-sm">
                His work sits at the intersection of civic inclusion, digital
                empowerment, and the ARISE Agenda&apos;s Education and Human Capital
                pillar. When the first 135 graduates crossed the stage in
                February 2026, Governor Umo Eno was there.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Governor endorsement */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="bg-[var(--color-text)] rounded-2xl md:rounded-3xl p-7 sm:p-10 md:p-14 text-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-6">
            From the Governor
          </p>
          <blockquote className="font-[family-name:var(--font-display)] font-bold text-xl sm:text-2xl md:text-3xl leading-snug text-white mb-8">
            &ldquo;One may have great ideas and visions, but when there are no men
            to drive such ideas, they die naturally. Ambassador Usikhifo has
            been working quietly and effortlessly — effectively translating the
            ARISE Agenda into practical outcomes in digital skills development
            and youth empowerment.&rdquo;
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[var(--color-akwa-orange)] flex items-center justify-center font-bold text-white font-[family-name:var(--font-display)] shrink-0">
              UE
            </div>
            <div>
              <p className="font-semibold text-sm">Pastor Umo Bassey Eno, PhD</p>
              <p className="text-xs text-white/50">Executive Governor, Akwa-Ibom State</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[var(--color-akwa-green-light)] py-14 md:py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-2xl md:text-3xl text-[var(--color-text)] mb-10 md:mb-12 text-center">
            Our story
          </h2>
          <ol className="relative border-l-2 border-[var(--color-akwa-green)] pl-8 space-y-8">
            {timeline.map(({ year, event }) => (
              <li key={year} className="relative">
                <span className="absolute -left-[2.65rem] top-1 w-4 h-4 rounded-full bg-[var(--color-akwa-green)] border-2 border-white" />
                <p className="text-xs font-semibold text-[var(--color-akwa-green)] mb-1">
                  {year}
                </p>
                <p className="text-sm text-[var(--color-text)] leading-relaxed">{event}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 text-center">
        <h2 className="font-[family-name:var(--font-display)] font-extrabold text-2xl md:text-3xl text-[var(--color-text)] mb-4">
          Join the next cohort
        </h2>
        <p className="text-[var(--color-text-muted)] mb-8">
          Applications are open. Every resident of Akwa-Ibom State is eligible.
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
