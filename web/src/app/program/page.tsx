import Link from "next/link";
import { ChevronRight, Clock, Code, Monitor, Cpu, BrainCircuit, BarChart2 } from "lucide-react";

export const metadata = {
  title: "Program — ARISE ICT Hub",
};

const tracks = [
  {
    icon: Monitor,
    name: "Web Fundamentals",
    duration: "4 weeks",
    level: "Beginner",
    color: "var(--color-ocean)",
    colorLight: "var(--color-ocean-light)",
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
    icon: Code,
    name: "Full-Stack Development",
    duration: "8 weeks",
    level: "Intermediate",
    color: "var(--color-akwa-orange)",
    colorLight: "var(--color-akwa-orange-light)",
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
    icon: BrainCircuit,
    name: "AI Automation",
    duration: "4 weeks",
    level: "Intermediate",
    color: "var(--color-akwa-brown)",
    colorLight: "#f5e9e9",
    description:
      "Build automations, integrate AI APIs, and deploy intelligent workflows — no PhD required.",
    topics: [
      "Prompt engineering and LLM basics",
      "Working with AI APIs (OpenAI, Claude, Gemini)",
      "Building AI-powered workflows and bots",
      "No-code / low-code automation tools",
      "Ethics of AI and responsible deployment",
    ],
  },
  {
    icon: BarChart2,
    name: "Data Analysis",
    duration: "6 weeks",
    level: "Intermediate",
    color: "#6d3fc0",
    colorLight: "#f0ebfa",
    description:
      "Python, pandas, and data visualisation — turn raw numbers into decisions that matter.",
    topics: [
      "Python for data — pandas, numpy",
      "Data cleaning and wrangling",
      "Visualisation with Matplotlib & Seaborn",
      "Statistical thinking and interpretation",
      "Machine learning fundamentals (scikit-learn)",
      "Real-world data project and presentation",
    ],
  },
  {
    icon: Cpu,
    name: "Digital Skills Essentials",
    duration: "2 weeks",
    level: "All levels",
    color: "var(--color-akwa-green)",
    colorLight: "var(--color-akwa-green-light)",
    description:
      "Productivity tools, internet safety, and basic tech literacy. The foundation everything else sits on.",
    topics: [
      "Internet safety and digital hygiene",
      "Productivity tools (Google Workspace, Notion)",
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
    a: "At the Non-Indigene Secretariat, Ewet Housing Estate, Uyo. We are expanding to more LGAs across all 31 in Akwa-Ibom State.",
  },
  {
    q: "What do I get at the end?",
    a: "A portfolio of real projects, a certificate of completion, and placement support through the ARISE network.",
  },
];

export default function Program() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--color-text)] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
            The Program
          </p>
          <h1 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl mb-6 max-w-2xl">
            12 weeks. Real projects.
            <br />
            <span className="text-[var(--color-akwa-orange)]">Full-stack skills you can deploy.</span>
          </h1>
          <p className="text-white/60 max-w-xl leading-relaxed">
            Three tracks designed to take you from zero to portfolio. Choose the
            path that matches where you are — or start from the beginning.
          </p>
        </div>
      </section>

      {/* Tracks */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map(({ icon: Icon, name, duration, level, color, colorLight, description, topics }) => (
            <div
              key={name}
              className="rounded-2xl border border-[var(--color-border)] bg-white overflow-hidden flex flex-col"
            >
              <div
                className="h-2"
                style={{ backgroundColor: color }}
              />
              <div className="p-8 flex-1 flex flex-col">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: colorLight }}
                >
                  <Icon size={22} style={{ color }} />
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-[family-name:var(--font-display)] font-bold text-lg text-[var(--color-text)]">
                    {name}
                  </h3>
                </div>

                <div className="flex items-center gap-4 mb-4 text-xs text-[var(--color-text-muted)]">
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {duration}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ backgroundColor: colorLight, color }}
                  >
                    {level}
                  </span>
                </div>

                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-6">
                  {description}
                </p>

                <ul className="mt-auto space-y-2">
                  {topics.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-xs text-[var(--color-text-muted)]">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: color }} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What you'll build */}
      <section className="bg-[var(--color-akwa-orange-light)] py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-3xl text-[var(--color-text)] mb-4">
            What you&apos;ll walk away with
          </h2>
          <p className="text-[var(--color-text-muted)] mb-12 max-w-lg mx-auto">
            Not just knowledge — evidence. By the end of the program, you have
            things to show.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: "3+", label: "Portfolio projects" },
              { num: "1", label: "Deployed capstone app" },
              { num: "1", label: "Certificate of completion" },
              { num: "∞", label: "Community for life" },
            ].map(({ num, label }) => (
              <div key={label} className="bg-white rounded-2xl px-6 py-8 border border-[var(--color-border)]">
                <p className="font-[family-name:var(--font-display)] font-extrabold text-4xl text-[var(--color-akwa-orange)] mb-2">
                  {num}
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="font-[family-name:var(--font-display)] font-bold text-3xl text-[var(--color-text)] mb-10 text-center">
          Common questions
        </h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div
              key={q}
              className="p-6 rounded-2xl bg-white border border-[var(--color-border)]"
            >
              <p className="font-semibold text-[var(--color-text)] mb-2 text-sm">{q}</p>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-24 text-center">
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
