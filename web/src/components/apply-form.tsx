"use client";

import { useActionState } from "react";
import { submitApplication, type ApplyState } from "@/app/actions/apply";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const initialState: ApplyState = { status: "idle" };

const inputCls =
  "w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-akwa-orange)] transition-colors";
const labelCls = "block text-xs font-medium text-[var(--color-text)] mb-1.5";

export function ApplyForm() {
  const [state, action, pending] = useActionState(submitApplication, initialState);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-[var(--color-akwa-green-light)] flex items-center justify-center">
          <CheckCircle2 size={40} className="text-[var(--color-akwa-green)]" />
        </div>
        <div>
          <h3 className="font-[family-name:var(--font-display)] font-bold text-2xl text-[var(--color-text)] mb-2">
            Application submitted!
          </h3>
          <p className="text-sm text-[var(--color-text-muted)] max-w-sm mx-auto leading-relaxed">
            Your application has been received. The ARISE ICT Hub team will be in
            touch within 5 business days.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      {state.status === "error" && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle size={16} className="shrink-0" />
          {state.message}
        </div>
      )}

      {/* Name row */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls}>
            First Name <span className="text-[var(--color-akwa-orange)]">*</span>
          </label>
          <input name="firstName" type="text" required className={inputCls} placeholder="Ada" />
        </div>
        <div>
          <label className={labelCls}>
            Last Name <span className="text-[var(--color-akwa-orange)]">*</span>
          </label>
          <input name="lastName" type="text" required className={inputCls} placeholder="Okonkwo" />
        </div>
      </div>

      <div>
        <label className={labelCls}>
          Email Address <span className="text-[var(--color-akwa-orange)]">*</span>
        </label>
        <input name="email" type="email" required className={inputCls} placeholder="ada@example.com" />
      </div>

      <div>
        <label className={labelCls}>
          Phone Number <span className="text-[var(--color-akwa-orange)]">*</span>
        </label>
        <input name="phone" type="tel" required className={inputCls} placeholder="+234 800 000 0000" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={labelCls}>Local Government Area (LGA)</label>
          <input name="lga" type="text" className={inputCls} placeholder="e.g. Uyo, Eket" />
        </div>
        <div>
          <label className={labelCls}>State of Origin</label>
          <input name="origin" type="text" className={inputCls} placeholder="e.g. Akwa-Ibom, Anambra" />
        </div>
      </div>

      <div>
        <label className={labelCls}>
          Track of Interest <span className="text-[var(--color-akwa-orange)]">*</span>
        </label>
        <select name="track" required className={inputCls}>
          <option value="">Select a track</option>
          <option value="Digital Skills Essentials">Digital Skills Essentials (2 weeks)</option>
          <option value="Web Fundamentals">Web Fundamentals (4 weeks)</option>
          <option value="Software Development">Software Development / Full-Stack (8 weeks)</option>
          <option value="AI Automation">AI Automation (4 weeks)</option>
          <option value="Data Analysis">Data Analysis (6 weeks)</option>
        </select>
      </div>

      <div>
        <label className={labelCls}>
          Why do you want to join? <span className="text-[var(--color-akwa-orange)]">*</span>
        </label>
        <textarea
          name="motivation"
          required
          rows={4}
          className={`${inputCls} resize-none`}
          placeholder="Tell us why you want to build with ARISE ICT Hub..."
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
            Submitting…
          </>
        ) : (
          "Submit Application"
        )}
      </button>

      <p className="text-center text-xs text-[var(--color-text-muted)]">
        Responses go directly to the ARISE ICT Hub team. We&apos;ll be in touch within 5 business days.
      </p>
    </form>
  );
}
