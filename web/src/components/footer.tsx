import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[var(--color-text)] text-white mt-24">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-[family-name:var(--font-display)] font-extrabold text-lg text-[var(--color-akwa-orange)] mb-3">
            ARISE ICT Hub
          </p>
          <p className="text-sm text-white/60 leading-relaxed">
            A digital skills bootcamp for every resident of Akwa-Ibom State.
            Part of the ARISE Agenda — Land of Promise.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
            Navigate
          </p>
          <ul className="space-y-2">
            {[
              { href: "/about", label: "About" },
              { href: "/program", label: "Program" },
              { href: "/community", label: "Community" },
              { href: "/apply", label: "Apply" },
              { href: "/contact", label: "Contact" },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
            Contact
          </p>
          <p className="text-sm text-white/60 leading-relaxed">
            ARISE Plaza, No. 8 Etuk Street<br />
            off Aka Road, Uyo<br />
            Akwa-Ibom State, Nigeria
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-4 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="text-xs text-white/30">
          © {new Date().getFullYear()} ARISE ICT Hub · Akwa-Ibom State Government
        </p>
        <p className="text-xs text-white/30">
          An initiative of Ambassador Sunday Usikhifo under the ARISE Agenda
        </p>
      </div>
    </footer>
  );
}
