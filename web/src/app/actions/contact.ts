"use server";

import { Resend } from "resend";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const subject = formData.get("subject")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in all required fields." };
  }

  const { error } = await resend.emails.send({
    from: "ARISE ICT Hub <onboarding@resend.dev>",
    to: "amicablembakara50@gmail.com",
    replyTo: email,
    subject: `[ARISE ICT Hub] ${subject || "New message"} — from ${name}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:#f68c36;padding:24px 32px;border-radius:12px 12px 0 0;">
          <h2 style="color:#fff;margin:0;font-size:20px;">New message — ARISE ICT Hub</h2>
        </div>
        <div style="background:#fff;padding:32px;border:1px solid #e4e4e7;border-top:none;border-radius:0 0 12px 12px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#5a5a72;font-size:13px;width:100px;">Name</td><td style="padding:8px 0;font-size:14px;color:#1a1a2e;">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#5a5a72;font-size:13px;">Email</td><td style="padding:8px 0;font-size:14px;"><a href="mailto:${email}" style="color:#f68c36;">${email}</a></td></tr>
            <tr><td style="padding:8px 0;color:#5a5a72;font-size:13px;">Subject</td><td style="padding:8px 0;font-size:14px;color:#1a1a2e;">${subject || "—"}</td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #e4e4e7;margin:20px 0;" />
          <p style="font-size:14px;color:#1a1a2e;white-space:pre-wrap;line-height:1.6;">${message}</p>
        </div>
        <p style="text-align:center;font-size:11px;color:#5a5a72;margin-top:16px;">
          ARISE ICT Hub · No. 8 Etuk Street, off Aka Road, Uyo, Akwa-Ibom State
        </p>
      </div>
    `,
  });

  if (error) {
    console.error("Resend error:", error);
    return { status: "error", message: "Failed to send message. Please try again." };
  }

  return { status: "success" };
}
