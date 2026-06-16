"use client";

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
  {
    name: "Ngozi E.",
    origin: "From Imo — lives in Uyo",
    track: "Data Analysis",
    quote:
      "I had no idea Python could do what it does with data. By week three I was building dashboards for my employer. They promoted me two months after I graduated.",
    initials: "NE",
    color: "#6d3fc0",
  },
  {
    name: "Ibrahim S.",
    origin: "From Kaduna — lives in Uyo",
    track: "AI Automation",
    quote:
      "The AI Automation track changed how I see my work. I automated three workflows at my office in the first week after graduation. My manager asked me how.",
    initials: "IS",
    color: "#782121",
  },
  {
    name: "Blessing O.",
    origin: "From Delta — lives in Uyo",
    track: "Web Fundamentals",
    quote:
      "I registered thinking I'd drop out after a week. I stayed for every class. I even came in on Saturdays. I now run a small freelance practice from my phone.",
    initials: "BO",
    color: "var(--color-akwa-orange)",
  },
  {
    name: "Kehinde A.",
    origin: "From Ogun — lives in Uyo",
    track: "Full-Stack Development",
    quote:
      "Coming from Lagos, I expected the infrastructure to be a problem. ARISE Plaza surprised me — proper machines, good internet, serious instruction. No excuses.",
    initials: "KA",
    color: "var(--color-akwa-green)",
  },
  {
    name: "Mary N.",
    origin: "From Cross River — lives in Uyo",
    track: "Digital Skills Essentials",
    quote:
      "My children are in secondary school and I wanted to understand the world they are growing into. I left with more than that — I left with confidence.",
    initials: "MN",
    color: "var(--color-ocean)",
  },
  {
    name: "David O.",
    origin: "From Rivers — lives in Uyo",
    track: "Data Analysis",
    quote:
      "I work in logistics. Now I can actually read our operations data and tell my team where we're bleeding money. The cohort gave me a language for problems I already had.",
    initials: "DO",
    color: "#6d3fc0",
  },
  {
    name: "Fatima A.",
    origin: "From Sokoto — lives in Uyo",
    track: "Web Fundamentals",
    quote:
      "Nobody asked where I was from. Nobody looked at me differently. They looked at my work — and that felt like the most fair thing I have experienced in a long time.",
    initials: "FA",
    color: "var(--color-akwa-brown)",
  },
  {
    name: "Chukwudi O.",
    origin: "From Enugu — lives in Uyo",
    track: "AI Automation",
    quote:
      "The most valuable thing wasn't the technical skill. It was learning that I could learn anything. That mindset shift is something no employer gave me in eight years.",
    initials: "CO",
    color: "#782121",
  },
  {
    name: "Grace I.",
    origin: "Akwa-Ibom indigene, Eket",
    track: "Full-Stack Development",
    quote:
      "I expected a government program to be disorganised. Instead it was the most structured learning environment I have been in. Ambassador Usikhifo runs a tight ship.",
    initials: "GI",
    color: "var(--color-akwa-green)",
  },
  {
    name: "Samuel B.",
    origin: "From Benue — lives in Uyo",
    track: "Digital Skills Essentials",
    quote:
      "I came for the certificate. I stayed for the people. The network I built in two weeks has already connected me to two contracts I couldn't have found on my own.",
    initials: "SB",
    color: "var(--color-akwa-orange)",
  },
  {
    name: "Amaka P.",
    origin: "From Anambra — lives in Uyo",
    track: "Data Analysis",
    quote:
      "Before this program, data was something intimidating. Now it's the most useful tool I have. I applied everything we covered within 10 days of completing the track.",
    initials: "AP",
    color: "var(--color-ocean)",
  },
];

function StoryCard({
  name,
  origin,
  track,
  quote,
  initials,
  color,
}: (typeof stories)[number]) {
  return (
    <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 flex flex-col gap-4">
      <p className="text-sm text-[var(--color-text)] leading-relaxed flex-1">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-2 border-t border-[var(--color-border)]">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold font-[family-name:var(--font-display)] shrink-0"
          style={{ backgroundColor: color }}
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm text-[var(--color-text)] truncate">
            {name}
          </p>
          <p className="text-xs text-[var(--color-text-muted)] truncate">{origin}</p>
          <p className="text-xs font-medium truncate" style={{ color }}>
            {track}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialScroller() {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[#f7f7f8] overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
          Cohort 1 — 135 voices
        </p>
        <span className="text-xs text-[var(--color-text-muted)]">
          {stories.length} featured
        </span>
      </div>

      {/* Scrolling window */}
      <div className="relative h-[520px] sm:h-[480px] overflow-hidden">
        {/* Fade masks */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#f7f7f8] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f7f7f8] to-transparent z-10" />

        <style>{`
          @keyframes scroll-ticker {
            0%   { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }
          .ticker-scroll {
            animation: scroll-ticker 55s linear infinite;
          }
          .ticker-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="ticker-scroll">
          {/* Render stories twice for seamless loop */}
          {[0, 1].map((pass) => (
            <div
              key={pass}
              className="grid sm:grid-cols-2 gap-4 p-4"
            >
              {stories.map((s, i) => (
                <StoryCard key={`${pass}-${i}`} {...s} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
