import nodemailer from "nodemailer";

export const PUBLIC_EMAIL = "jeugdopleiding@hvvdsk.nl";

/** Verstuurt een formulier als e-mail via Gmail (SMTP met app-wachtwoord). Geeft "skipped" terug als mail niet is ingesteld. */
export async function sendFormMail(opts: { subject: string; intro: string; fields: [string, string][]; replyTo?: string }) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return "skipped" as const;
  const to = process.env.AANMELDING_TO || user;
  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  const text = opts.fields.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
  await transporter.sendMail({
    from: `"DSK Fitstarz website" <${user}>`,
    to,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: `${opts.intro}\n\n${text}${opts.replyTo ? `\n\nBeantwoorden gaat direct naar ${opts.replyTo}.` : ""}`,
  });
  return "sent" as const;
}

/** Haalt een tekstveld op: getrimd, zonder regeleinden, max. lengte. */
export function field(body: Record<string, unknown>, name: string, max = 300) {
  const v = typeof body[name] === "string" ? (body[name] as string) : "";
  return v.trim().replace(/[\r\n]+/g, " ").slice(0, max);
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
