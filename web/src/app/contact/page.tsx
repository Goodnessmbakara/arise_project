import { MapPin, Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact — ARISE ICT Hub",
};

export default function Contact() {
  return (
    <>
      {/* Header */}
      <section className="bg-[var(--color-akwa-orange-light)] border-b border-[var(--color-border)] py-14 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-akwa-orange)] mb-4">
            Contact
          </p>
          <h1 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl text-[var(--color-text)] mb-4">
            Get in touch
          </h1>
          <p className="text-[var(--color-text-muted)] max-w-md leading-relaxed">
            Questions about the program, the application process, or the ARISE
            Agenda? Reach us directly.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16">
        {/* Contact info */}
        <div className="space-y-8">
          <div className="flex gap-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-akwa-orange-light)] flex items-center justify-center shrink-0">
              <MapPin size={20} className="text-[var(--color-akwa-orange)]" />
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text)] mb-1">Location</p>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                ARISE Plaza<br />
                No. 8 Etuk Street, off Aka Road<br />
                (Next to Zenith Bank Plaza)<br />
                Uyo, Akwa-Ibom State, Nigeria
              </p>
            </div>
          </div>

          <div className="flex gap-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-akwa-orange-light)] flex items-center justify-center shrink-0">
              <Mail size={20} className="text-[var(--color-akwa-orange)]" />
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text)] mb-1">Email</p>
              <p className="text-sm text-[var(--color-text-muted)]">
                faithenoh@ariseicthub.ng
              </p>
            </div>
          </div>

          <div className="flex gap-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--color-akwa-orange-light)] flex items-center justify-center shrink-0">
              <Phone size={20} className="text-[var(--color-akwa-orange)]" />
            </div>
            <div>
              <p className="font-semibold text-[var(--color-text)] mb-1">Phone</p>
              <p className="text-sm text-[var(--color-text-muted)]">
                Faith Enoh — Hub Admin<br />
                <span className="text-[var(--color-akwa-orange)]">[ add phone number ]</span>
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[var(--color-akwa-green-light)] border border-[var(--color-akwa-green)]/20">
            <p className="text-sm font-semibold text-[var(--color-akwa-green-dark)] mb-2">
              Hub Admin — Faith Enoh
            </p>
            <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
              Graphic Designer &amp; Administrator at ARISE ICT Hub, Uyo.
              For enquiries about enrollment, curriculum, and hub operations,
              reach Faith directly at the contact details above.
            </p>
          </div>
        </div>

        {/* Contact form — client component */}
        <ContactForm />
      </section>
    </>
  );
}
