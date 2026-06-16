"use client";

import { useActionState } from "react";
import { sendContactMessage, type ContactState } from "@/app/actions/contact";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-[var(--color-akwa-green-light)] flex items-center justify-center">
          <CheckCircle2 size={32} className="text-[var(--color-akwa-green)]" />
        </div>
        <h3 className="font-[family-name:var(--font-display)] font-bold text-xl text-[var(--color-text)]">
          Message sent!
        </h3>
        <p className="text-sm text-[var(--color-text-muted)] max-w-xs">
          We received your message and will get back to you within 5 business days.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] font-bold text-xl text-[var(--color-text)] mb-6">
        Send a message
      </h2>

      {state.status === "error" && (
        <div className="flex items-center gap-3 p-4 mb-5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle size={16} className="shrink-0" />
          {state.message}
        </div>
      )}

      <form action={action} className="space-y-5">
        <div>
          <label className="block text-xs font-medium text-[var(--color-text)] mb-1.5">
            Name <span className="text-[var(--color-akwa-orange)]">*</span>
          </label>
          <input
            name="name"
            type="text"
            required
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-akwa-orange)] transition-colors"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--color-text)] mb-1.5">
            Email <span className="text-[var(--color-akwa-orange)]">*</span>
          </label>
          <input
            name="email"
            type="email"
            required
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-akwa-orange)] transition-colors"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--color-text)] mb-1.5">
            Subject
          </label>
          <select
            name="subject"
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-akwa-orange)] transition-colors"
          >
            <option value="">Select a subject</option>
            <option>Application question</option>
            <option>Program information</option>
            <option>Partnership or sponsorship</option>
            <option>Media enquiry</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--color-text)] mb-1.5">
            Message <span className="text-[var(--color-akwa-orange)]">*</span>
          </label>
          <textarea
            name="message"
            required
            rows={5}
            className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-akwa-orange)] transition-colors resize-none"
            placeholder="How can we help?"
          />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="w-full py-4 rounded-full bg-[var(--color-akwa-orange)] text-white font-semibold hover:bg-[var(--color-akwa-orange-dark)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {pending ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending…
            </>
          ) : (
            "Send Message"
          )}
        </button>
      </form>
    </div>
  );
}
