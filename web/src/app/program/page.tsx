import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Program — ARISE ICT Hub",
};

const tracks = [
  {
    num: "01",
    name: "Web Fundamentals",
    duration: "4 weeks",
    level: "Beginner",
    color: "#0d6ebd",
    description:
      "HTML, CSS, and responsive design. You leave with a live website you built from scratch.",
    topics: [
      "HTML5 structure and semantics",
      "CSS layouts — Flexbox and Grid",
      "Responsive design and mobile-first",
      "Publishing your first site",
    ],
  },
  {
    num: "02",
    name: "Full-Stack Development",
    duration: "8 weeks",
    level: "Intermediate",
    color: "#f68c36",
    description:
      "JavaScript, Node.js, databases, and deployment. Real projects, real stack, real portfolio.",
    topics: [
      "JavaScript fundamentals and DOM manipulation",
      "Node.js and Express APIs",
      "Databases — SQL and NoSQL",
      "React frontend development",
      "Deployment to production",
      "Capstone project — build and ship",
    ],
  },
  {
    num: "03",
    name: "AI Automation",
    duration: "4 weeks",
    level: "Intermediate",
    color: "#782121",
    description:
      "Build automations, integrate AI APIs, and deploy intelligent workflows — no PhD required.",
    topics: [
      "Prompt engineering and LLM basics",
      "Working with AI APIs — OpenAI, Claude, Gemini",
      "Building AI-powered workflows and bots",
      "No-code / low-code automation tools",
      "Ethics of AI and responsible deployment",
    ],
  },
  {
    num: "04",
    name: "Data Analysis",
    duration: "6 weeks",
    level: "Intermediate",
    color: "#6d3fc0",
    description:
      "Python, pandas, and data visualisation — turn raw numbers into decisions that matter.",
    topics: [
      "Python for data — pandas, numpy",
      "Data cleaning and wrangling",
      "Visualisation with Matplotlib & Seaborn",
      "Statistical thinking and interpretation",
      "Machine learning fundamentals — scikit-learn",
      "Real-world data project and presentation",
    ],
  },
  {
    num: "05",
    name: "Digital Skills Essentials",
    duration: "2 weeks",
    level: "All levels",
    color: "#219951",
    description:
      "Productivity tools, internet safety, and basic tech literacy. The foundation everything else sits on.",
    topics: [
      "Internet safety and digital hygiene",
      "Productivity tools — Google Workspace, Notion",
      "Introduction to AI tools",
      "Remote work fundamentals",
    ],
  },
];

const faqs = [
  {
    q: "Who can apply?",
    a: "Any resident of Akwa-Ibom State — indigene or non-indigene. If you live here, you qualify.",
  },
  {
    q: "Is there a cost?",
    a: "No. The ARISE ICT Hub is free. The initiative is funded under the ARISE Agenda.",
  },
  {
    q: "Do I need prior coding experience?",
    a: "No experience needed for Web Fundamentals or Digital Skills. Full-Stack requires completing Web Fundamentals or demonstrated basics.",
  },
  {
    q: "Where are classes held?",
    a: "At ARISE Plaza, No. 8 Etuk Street, off Aka Road, Uyo. We are expanding to more LGAs across all 31 in Akwa-Ibom State.",
  },
  {
    q: "What do I get at the end?",
    a: "A portfolio of real projects, a certificate of completion, and placement support through the ARISE network.",
  },
];

export default function Program() {
  return (
    <>
      {/* Header — editorial two-column */}
      <section className="border-b border-[var(--color-border)] py-14 md:py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)] mb-5">
              The Program
            </p>
            <h1 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl lg:text-6xl text-[var(--color-text)] leading-[1.05]">
              Five tracks.<br />
              One direction.
            </h1>
          </div>
          <div className="space-y-0 divide-y divide-[var(--color-border)]">
            {tracks.map(({ num, name, duration, color }) => (
              <div key={num} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-[var(--color-text-muted)]">{num}</span>
                  <span className="text-sm font-medium text-[var(--color-text)]">{name}</span>
                </div>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-md"
                  style={{ color, backgroundColor: `${color}18` }}
                >
                  {duration}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Track cards — split panel design */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-20 space-y-5">
        {tracks.map(({ num, name, duration, level, color, description, topics }) => (
          <div
            key={num}
            className="rounded-2xl overflow-hidden border border-[var(--color-border)] grid md:grid-cols-[2fr_3fr]"
          >
            {/* Left — colored panel */}
            <div
              className="relative flex flex-col justify-between p-7 md:p-10 overflow-hidden"
              style={{ backgroundColor: color }}
            >
              {/* Ghost number */}
              <span
                className="absolute -bottom-4 -right-3 font-[family-name:var(--font-display)] font-extrabold text-[8rem] leading-none select-none pointer-events-none"
                style={{ color: "rgba(255,255,255,0.1)" }}
              >
                {num}
              </span>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50 mb-4">
                  Track {num}
                </p>
                <h2 className="font-[family-name:var(--font-display)] font-extrabold text-2xl md:text-3xl text-white leading-tight mb-3">
                  {name}
                </h2>
                <p className="text-sm text-white/75 leading-relaxed">{description}</p>
              </div>

              <div className="flex items-center gap-3 mt-6 flex-wrap">
                <span className="text-xs font-semibold text-white bg-white/15 px-3 py-1.5 rounded-lg">
                  {duration}
                </span>
                <span className="text-xs text-white/60">{level}</span>
              </div>
            </div>

            {/* Right — topics panel */}
            <div className="bg-white p-7 md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] mb-5">
                What you&apos;ll cover
              </p>
              <ul className="space-y-3">
                {topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-3 text-sm text-[var(--color-text)]">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold"
                      style={{ backgroundColor: `${color}15`, color }}
                    >
                      ✓
                    </span>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Outcomes row */}
      <section className="bg-[var(--color-text)] py-14 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/30 mb-10">
            What you walk away with
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {[
              { num: "3+", label: "Portfolio projects" },
              { num: "1", label: "Deployed capstone app" },
              { num: "1", label: "Certificate of completion" },
              { num: "∞", label: "Community for life" },
            ].map(({ num, label }) => (
              <div key={label} className="bg-[var(--color-text)] px-6 py-8 text-center">
                <p className="font-[family-name:var(--font-display)] font-extrabold text-4xl text-[var(--color-akwa-orange)] mb-2">
                  {num}
                </p>
                <p className="text-xs text-white/50 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <h2 className="font-[family-name:var(--font-display)] font-bold text-2xl md:text-3xl text-[var(--color-text)] mb-10 text-center">
          Common questions
        </h2>
        <div className="divide-y divide-[var(--color-border)]">
          {faqs.map(({ q, a }) => (
            <div key={q} className="py-6">
              <p className="font-semibold text-[var(--color-text)] mb-2 text-sm">{q}</p>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-16 md:pb-24 text-center">
        <Link
          href="/apply"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-akwa-orange)] text-white font-semibold hover:bg-[var(--color-akwa-orange-dark)] transition-colors"
        >
          Apply for the Next Cohort <ChevronRight size={18} />
        </Link>
      </section>
    </>
  );
}
