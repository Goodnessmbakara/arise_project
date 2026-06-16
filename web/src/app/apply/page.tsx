import { ApplyForm } from "@/components/apply-form";

export const metadata = {
  title: "Apply — ARISE ICT Hub",
};

export default function Apply() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--color-akwa-orange)] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
            Applications
          </p>
          <h1 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl mb-4">
            Join ARISE ICT Hub
          </h1>
          <p className="text-white/80 max-w-lg leading-relaxed">
            Applications are open for Cohort 2. Free, open to all Akwa-Ibom
            residents. Bring your drive — we&apos;ll handle the rest.
          </p>
        </div>
      </section>

      {/* Eligibility */}
      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            {
              title: "Who can apply",
              items: [
                "Any resident of Akwa-Ibom State",
                "Indigenes and non-indigenes equally welcome",
                "18 years and above",
                "Commitment to attend all sessions",
              ],
            },
            {
              title: "What to prepare",
              items: [
                "Valid ID (National ID, Voter's card, or passport)",
                "Proof of residence in Akwa-Ibom State",
                "Brief statement of purpose (provided in form)",
                "No prior coding experience required",
              ],
            },
            {
              title: "What to expect",
              items: [
                "Response within 5 business days",
                "Shortlisted applicants called for brief interview",
                "Cohort begins within 2 weeks of selection",
                "Full schedule communicated before start",
              ],
            },
          ].map(({ title, items }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-white border border-[var(--color-border)]"
            >
              <p className="font-[family-name:var(--font-display)] font-bold text-[var(--color-text)] mb-4">
                {title}
              </p>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[var(--color-text-muted)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-akwa-green)] mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Google Form embed */}
        <div className="max-w-2xl mx-auto w-full">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-2xl text-[var(--color-text)] mb-2 text-center">
            Application Form
          </h2>
          <p className="text-center text-sm text-[var(--color-text-muted)] mb-8">
            Fill in the form below. Responses are saved automatically.
          </p>
          <div className="rounded-2xl border border-[var(--color-border)] shadow-sm bg-white p-8">
            <ApplyForm />
          </div>
        </div>
      </section>
    </>
  );
}
