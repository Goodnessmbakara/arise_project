"use server";

import { Resend } from "resend";

export type ApplyState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

const FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLScbakwPhGGiY1-F17wjx5j2JqPmaOaXuIBvxFheWKbt827vZg/formResponse";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitApplication(
  _prev: ApplyState,
  formData: FormData
): Promise<ApplyState> {
  const firstName  = formData.get("firstName")?.toString().trim() ?? "";
  const lastName   = formData.get("lastName")?.toString().trim() ?? "";
  const email      = formData.get("email")?.toString().trim() ?? "";
  const phone      = formData.get("phone")?.toString().trim() ?? "";
  const lga        = formData.get("lga")?.toString().trim() ?? "";
  const origin     = formData.get("origin")?.toString().trim() ?? "";
  const track      = formData.get("track")?.toString().trim() ?? "";
  const motivation = formData.get("motivation")?.toString().trim() ?? "";
  const passport   = formData.get("passport") as File | null;

  if (!firstName || !lastName || !email || !phone || !track || !motivation) {
    return { status: "error", message: "Please fill in all required fields." };
  }

  // 1. POST text fields to Google Forms
  const gBody = new URLSearchParams({
    "entry.949624984":  firstName,
    "entry.1914141204": lastName,
    "entry.1563268392": email,
    "entry.1303369128": phone,
    "entry.1608064981": lga,
    "entry.1372621278": origin,
    "entry.839633433":  track,
    "entry.707230268":  motivation,
    "fvv": "1",
    "fbzx": "0",
  });

  const gRes = await fetch(FORM_ACTION, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: gBody.toString(),
    redirect: "manual",
  });

  // Google Forms returns a 302 redirect on success — that's expected
  if (gRes.status !== 200 && gRes.status !== 302 && gRes.status !== 0) {
    console.error("Google Forms response:", gRes.status);
    return { status: "error", message: "Could not submit to Google Forms. Please try again." };
  }

  // 2. Email notification with passport attachment
  const attachments: { filename: string; content: string; contentType: string }[] = [];

  if (passport && passport.size > 0) {
    const buffer = Buffer.from(await passport.arrayBuffer());
    attachments.push({
      filename: `passport_${firstName}_${lastName}.${passport.name.split(".").pop()}`,
      content: buffer.toString("base64"),
      contentType: passport.type || "image/jpeg",
    });
  }

  await resend.emails.send({
    from: "ARISE ICT Hub <onboarding@resend.dev>",
    to: "amicablembakara50@gmail.com",
    replyTo: email,
    subject: `[Application] ${firstName} ${lastName} — ${track}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:#f68c36;padding:24px 32px;border-radius:12px 12px 0 0;">
          <h2 style="color:#fff;margin:0;font-size:20px;">New Application — ARISE ICT Hub</h2>
        </div>
        <div style="background:#fff;padding:32px;border:1px solid #e4e4e7;border-top:none;border-radius:0 0 12px 12px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:6px 0;color:#5a5a72;font-size:13px;width:130px;">Name</td><td style="padding:6px 0;font-size:14px;color:#1a1a2e;">${firstName} ${lastName}</td></tr>
            <tr><td style="padding:6px 0;color:#5a5a72;font-size:13px;">Email</td><td style="padding:6px 0;font-size:14px;"><a href="mailto:${email}" style="color:#f68c36;">${email}</a></td></tr>
            <tr><td style="padding:6px 0;color:#5a5a72;font-size:13px;">Phone</td><td style="padding:6px 0;font-size:14px;color:#1a1a2e;">${phone}</td></tr>
            <tr><td style="padding:6px 0;color:#5a5a72;font-size:13px;">LGA</td><td style="padding:6px 0;font-size:14px;color:#1a1a2e;">${lga || "—"}</td></tr>
            <tr><td style="padding:6px 0;color:#5a5a72;font-size:13px;">State of Origin</td><td style="padding:6px 0;font-size:14px;color:#1a1a2e;">${origin || "—"}</td></tr>
            <tr><td style="padding:6px 0;color:#5a5a72;font-size:13px;">Track</td><td style="padding:6px 0;font-size:14px;font-weight:600;color:#f68c36;">${track}</td></tr>
          </table>
          <hr style="border:none;border-top:1px solid #e4e4e7;margin:20px 0;" />
          <p style="font-size:12px;color:#5a5a72;margin-bottom:6px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;">Motivation</p>
          <p style="font-size:14px;color:#1a1a2e;line-height:1.6;white-space:pre-wrap;">${motivation}</p>
          ${attachments.length ? `<p style="font-size:12px;color:#219951;margin-top:20px;">📎 Passport photograph attached.</p>` : `<p style="font-size:12px;color:#5a5a72;margin-top:20px;">No passport photograph uploaded.</p>`}
        </div>
        <p style="text-align:center;font-size:11px;color:#5a5a72;margin-top:16px;">
          ARISE ICT Hub · No. 8 Etuk Street, off Aka Road, Uyo, Akwa-Ibom State
        </p>
      </div>
    `,
    attachments,
  });

  return { status: "success" };
}
