import Link from "next/link";
import { ArrowRight, Code2, Users, Globe, ChevronRight } from "lucide-react";

const stats = [
  { value: "135+", label: "Graduates" },
  { value: "12", label: "Weeks" },
  { value: "31", label: "LGAs Reached" },
  { value: "100%", label: "Free to Apply" },
];

const pillars = [
  {
    num: "01",
    icon: Code2,
    title: "Build Real Skills",
    body: "Full-stack web development, digital literacy, and ICT fundamentals. No fluff — you leave with a portfolio.",
    bg: "bg-[var(--color-akwa-orange)]",
    text: "text-white",
    mutedText: "text-white/70",
    iconBg: "bg-white/15",
    iconColor: "text-white",
    numColor: "text-white/20",
  },
  {
    num: "02",
    icon: Users,
    title: "Every Resident Welcome",
    body: "You don't have to be from Akwa-Ibom to belong here. If you call this state home, ARISE ICT Hub is for you.",
    bg: "bg-[var(--color-text)]",
    text: "text-white",
    mutedText: "text-white/60",
    iconBg: "bg-white/10",
    iconColor: "text-white",
    numColor: "text-white/15",
  },
  {
    num: "03",
    icon: Globe,
    title: "Part of the ARISE Agenda",
    body: "Backed by Governor Umo Eno's vision for education and human capital — your growth is the state's growth.",
    bg: "bg-[var(--color-akwa-green)]",
    text: "text-white",
    mutedText: "text-white/70",
    iconBg: "bg-white/15",
    iconColor: "text-white",
    numColor: "text-white/20",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[var(--color-akwa-orange)] text-white min-h-[92vh] flex items-center">

        {/* Background graphic — abstract circuit / map of Nigeria dots */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
          viewBox="0 0 1200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Grid of dots */}
          {Array.from({ length: 20 }).map((_, row) =>
            Array.from({ length: 30 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={col * 42 + 20}
                cy={row * 42 + 20}
                r={(row + col) % 5 === 0 ? 3 : 1.5}
                fill="white"
              />
            ))
          )}
          {/* Connecting lines — circuit feel */}
          <line x1="20" y1="20" x2="1180" y2="20" stroke="white" strokeWidth="0.5"/>
          <line x1="20" y1="104" x2="1180" y2="104" stroke="white" strokeWidth="0.5"/>
          <line x1="20" y1="272" x2="1180" y2="272" stroke="white" strokeWidth="0.5"/>
          <line x1="20" y1="440" x2="1180" y2="440" stroke="white" strokeWidth="0.5"/>
          <line x1="20" y1="608" x2="1180" y2="608" stroke="white" strokeWidth="0.5"/>
          <line x1="62" y1="0" x2="62" y2="800" stroke="white" strokeWidth="0.5"/>
          <line x1="272" y1="0" x2="272" y2="800" stroke="white" strokeWidth="0.5"/>
          <line x1="692" y1="0" x2="692" y2="800" stroke="white" strokeWidth="0.5"/>
          <line x1="1010" y1="0" x2="1010" y2="800" stroke="white" strokeWidth="0.5"/>
          {/* Highlight nodes */}
          <circle cx="272" cy="272" r="18" stroke="white" strokeWidth="1.5" fill="none"/>
          <circle cx="272" cy="272" r="6" fill="white"/>
          <circle cx="692" cy="440" r="24" stroke="white" strokeWidth="1.5" fill="none"/>
          <circle cx="692" cy="440" r="8" fill="white"/>
          <circle cx="1010" cy="104" r="14" stroke="white" strokeWidth="1.5" fill="none"/>
          <circle cx="1010" cy="104" r="5" fill="white"/>
          {/* Akwa-Ibom coast arc */}
          <path d="M 800 500 Q 900 600 1000 520 Q 1050 480 1100 530" stroke="white" strokeWidth="2" fill="none" strokeDasharray="8 4"/>
        </svg>

        {/* Radial glow at bottom-right */}
        <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-16 items-center w-full">
          {/* Left — copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white/90 text-xs font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-akwa-green)] animate-pulse" />
              Applications now open — Cohort 2
            </div>

            <h1 className="font-[family-name:var(--font-display)] font-extrabold text-4xl sm:text-5xl md:text-6xl leading-tight mb-6">
              Akwa-Ibom is rising.
              <br />
              <span className="text-white/75">You&apos;re part of it.</span>
            </h1>

            <p className="text-lg text-white/80 max-w-lg mb-10 leading-relaxed">
              The ARISE ICT Hub is a free tech bootcamp for every resident of
              Akwa-Ibom State — full-stack development, AI, digital skills, and a
              community that builds together.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[var(--color-akwa-orange)] font-semibold text-sm hover:bg-white/90 transition-colors shadow-lg"
              >
                Apply Now <ArrowRight size={16} />
              </Link>
              <Link
                href="/program"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/40 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                Learn About the Program
              </Link>
            </div>
          </div>

          {/* Right — floating stat cards */}
          <div className="hidden md:grid grid-cols-2 gap-4">
            {[
              { val: "135+", label: "Graduates", sub: "First cohort, Feb 2026" },
              { val: "Free", label: "To Apply", sub: "No fees, ever" },
              { val: "5", label: "Tracks", sub: "Web · AI · Data · More" },
              { val: "31", label: "LGAs", sub: "Across Akwa-Ibom" },
            ].map(({ val, label, sub }) => (
              <div
                key={label}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors"
              >
                <p className="font-[family-name:var(--font-display)] font-extrabold text-3xl text-white mb-1">
                  {val}
                </p>
                <p className="font-semibold text-white/90 text-sm">{label}</p>
                <p className="text-white/50 text-xs mt-1">{sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 20C1200 60 900 0 720 20C540 40 240 0 0 20L0 60Z" fill="#fafafa" />
          </svg>
        </div>
      </section>

      {/* Stats bar */}
      <section className="max-w-6xl mx-auto px-6 -mt-2 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--color-border)] rounded-2xl overflow-hidden shadow-sm">
          {stats.map(({ value, label }) => (
            <div key={label} className="bg-white px-6 py-8 text-center">
              <p className="font-[family-name:var(--font-display)] font-extrabold text-3xl text-[var(--color-akwa-orange)] mb-1">
                {value}
              </p>
              <p className="text-sm text-[var(--color-text-muted)]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <h2 className="font-[family-name:var(--font-display)] font-bold text-3xl text-[var(--color-text)] mb-12 text-center">
          Why ARISE ICT Hub?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map(({ num, icon: Icon, title, body, bg, text, mutedText, iconBg, iconColor, numColor }) => (
            <div
              key={title}
              className={`relative overflow-hidden rounded-3xl p-8 flex flex-col gap-6 ${bg}`}
            >
              {/* Large ghost number */}
              <span
                className={`absolute -top-4 -right-2 font-[family-name:var(--font-display)] font-extrabold text-[7rem] leading-none select-none pointer-events-none ${numColor}`}
              >
                {num}
              </span>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconBg}`}>
                <Icon size={22} className={iconColor} />
              </div>

              {/* Copy */}
              <div className="relative z-10">
                <h3 className={`font-[family-name:var(--font-display)] font-bold text-xl mb-3 ${text}`}>
                  {title}
                </h3>
                <p className={`text-sm leading-relaxed ${mutedText}`}>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coordinator spotlight */}
      <section className="relative bg-[#0e5c2e] text-white py-24 px-6 overflow-hidden">

        {/* Immersive background asset — stylized Akwa-Ibom coastal geography with tech network */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Deep terrain base gradient */}
          <defs>
            <radialGradient id="glow1" cx="75%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.18"/>
              <stop offset="100%" stopColor="#0e5c2e" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="glow2" cx="15%" cy="70%" r="40%">
              <stop offset="0%" stopColor="#f68c36" stopOpacity="0.12"/>
              <stop offset="100%" stopColor="#0e5c2e" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#86efac" stopOpacity="0.9"/>
              <stop offset="100%" stopColor="#86efac" stopOpacity="0"/>
            </radialGradient>
            <filter id="blur4">
              <feGaussianBlur stdDeviation="4"/>
            </filter>
            <filter id="blur2">
              <feGaussianBlur stdDeviation="2"/>
            </filter>
          </defs>

          {/* Atmospheric glow pools */}
          <rect width="1440" height="480" fill="url(#glow1)"/>
          <rect width="1440" height="480" fill="url(#glow2)"/>

          {/* Topographic contour rings — centered around Uyo */}
          {[80, 140, 200, 265, 335, 410].map((r, i) => (
            <ellipse key={r} cx="1060" cy="240" rx={r * 1.6} ry={r} stroke="#ffffff" strokeWidth={i === 0 ? 0.8 : 0.4} strokeOpacity={0.06 - i * 0.008} fill="none"/>
          ))}
          {/* Secondary contour set — south (coastal delta) */}
          {[60, 110, 165, 225].map((r, i) => (
            <ellipse key={`s${r}`} cx="300" cy="360" rx={r * 2.1} ry={r * 0.7} stroke="#ffffff" strokeWidth="0.4" strokeOpacity={0.05 - i * 0.009} fill="none"/>
          ))}

          {/* Coastal silhouette — stylized Atlantic coast at bottom */}
          <path
            d="M0 400 C80 385 140 410 220 390 C300 370 340 395 420 375 C480 360 510 385 580 370 C650 355 680 380 750 362 C820 344 855 372 920 355 C990 336 1020 365 1100 348 C1170 332 1210 358 1280 342 C1340 328 1380 350 1440 338 L1440 480 L0 480 Z"
            fill="#ffffff" fillOpacity="0.04"
          />
          <path
            d="M0 420 C60 408 120 428 200 412 C280 396 320 418 400 402 C470 388 500 410 570 396 C640 382 675 404 745 388 C815 372 855 396 925 380 C995 364 1030 386 1110 372 C1180 358 1220 378 1300 364 C1360 352 1400 370 1440 358 L1440 480 L0 480 Z"
            fill="#ffffff" fillOpacity="0.03"
          />

          {/* River delta branches — Cross River / Qua Iboe */}
          <path d="M580 480 C600 430 590 400 610 360 C625 330 620 300 645 270" stroke="#86efac" strokeWidth="1.2" strokeOpacity="0.2" fill="none"/>
          <path d="M610 360 C630 355 650 370 670 360" stroke="#86efac" strokeWidth="0.8" strokeOpacity="0.15" fill="none"/>
          <path d="M580 480 C565 445 555 415 540 385 C525 358 530 330 510 310" stroke="#86efac" strokeWidth="1" strokeOpacity="0.15" fill="none"/>
          <path d="M440 480 C460 445 455 415 470 385" stroke="#86efac" strokeWidth="0.8" strokeOpacity="0.12" fill="none"/>

          {/* Tech network — LGA nodes */}
          {[
            { x: 1060, y: 220, r: 6, label: "Uyo" },
            { x: 980, y: 290, r: 4 },
            { x: 1130, y: 175, r: 4 },
            { x: 890, y: 240, r: 3.5 },
            { x: 1200, y: 250, r: 3.5 },
            { x: 1050, y: 320, r: 3 },
            { x: 820, y: 195, r: 3 },
            { x: 1300, y: 210, r: 3 },
            { x: 1080, y: 140, r: 2.5 },
            { x: 940, y: 340, r: 2.5 },
            { x: 720, y: 230, r: 2.5 },
            { x: 1240, y: 310, r: 2.5 },
            { x: 860, y: 310, r: 2 },
            { x: 1170, y: 300, r: 2 },
            { x: 1380, y: 180, r: 2 },
            { x: 650, y: 290, r: 2 },
            { x: 1100, y: 380, r: 2 },
          ].map(({ x, y, r }, i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r + 5} fill="white" fillOpacity="0.04"/>
              <circle cx={x} cy={y} r={r} fill="#86efac" fillOpacity="0.7"/>
            </g>
          ))}

          {/* Network connection lines between nodes */}
          {[
            [1060,220, 980,290], [1060,220, 1130,175], [1060,220, 890,240],
            [1060,220, 1200,250], [1060,220, 1050,320], [980,290, 890,240],
            [980,290, 940,340], [1130,175, 1200,250], [1130,175, 1080,140],
            [1130,175, 1300,210], [890,240, 820,195], [820,195, 720,230],
            [720,230, 650,290], [1200,250, 1240,310], [1240,310, 1170,300],
            [1170,300, 1100,380], [940,340, 860,310], [1300,210, 1380,180],
          ].map(([x1,y1,x2,y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#86efac" strokeWidth="0.7" strokeOpacity="0.18"/>
          ))}

          {/* Bright halo on Uyo hub node */}
          <circle cx="1060" cy="220" r="22" stroke="#86efac" strokeWidth="1" strokeOpacity="0.25" fill="none"/>
          <circle cx="1060" cy="220" r="38" stroke="#86efac" strokeWidth="0.5" strokeOpacity="0.12" fill="none"/>

          {/* Horizon light beam — top right */}
          <path d="M1440 0 L1200 480" stroke="white" strokeWidth="60" strokeOpacity="0.025"/>
          <path d="M1440 0 L1100 480" stroke="white" strokeWidth="30" strokeOpacity="0.02"/>

          {/* Scattered micro-nodes in background territory */}
          {Array.from({length: 28}).map((_, i) => {
            const x = 50 + (i * 47 + i * 13) % 1340;
            const y = 30 + (i * 37 + i * 19) % 420;
            return <circle key={`m${i}`} cx={x} cy={y} r="1" fill="white" fillOpacity={0.08 + (i % 4) * 0.04}/>;
          })}
        </svg>

        {/* Subtle dark overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e5c2e]/60 via-transparent to-transparent pointer-events-none"/>

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-28 h-28 rounded-full bg-white/15 border-2 border-white/25 backdrop-blur-sm flex items-center justify-center shrink-0 text-4xl font-bold font-[family-name:var(--font-display)] shadow-xl">
            SU
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-2">
              Founder &amp; Director of Studies
            </p>
            <h2 className="font-[family-name:var(--font-display)] font-extrabold text-2xl mb-3">
              Ambassador Sunday Usikhifo
            </h2>
            <p className="text-white/80 max-w-2xl leading-relaxed text-sm">
              Personal Assistant to the Governor on Volunteer Services and
              Coordinator of Non-Indigenes in Akwa-Ibom State, Amb. Usikhifo
              built the ARISE ICT Hub on a simple conviction: real progress is
              driven by commitment, structure, and purposeful leadership. He
              donated the secretariat. He purchased the buses. He launched the
              bootcamp. Governor Umo Eno attended the first graduation.
            </p>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="font-[family-name:var(--font-display)] font-extrabold text-4xl text-[var(--color-text)] mb-4">
          Ready to build?
        </h2>
        <p className="text-[var(--color-text-muted)] mb-8 text-lg">
          Applications are open. Bring your drive — we&apos;ll handle the rest.
        </p>
        <Link
          href="/apply"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-akwa-orange)] text-white font-semibold hover:bg-[var(--color-akwa-orange-dark)] transition-colors"
        >
          Join ARISE ICT Hub <ChevronRight size={18} />
        </Link>
      </section>
    </>
  );
}
