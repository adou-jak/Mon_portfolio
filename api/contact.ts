import { Resend } from "resend";
import { schema } from "../app/form";
export default async function handler(req: any, res: any) {
  if (
    req.method !== "POST" ||
    req.headers.origin !== process.env.NEXT_PUBLIC_SITE_URL
  )
    return res.status(403).end();
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).end();
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.CONTACT_FROM!,
      to: process.env.CONTACT_TO!,
      replyTo: parsed.data.email,
      subject: "Portfolio Adou JAK",
      text: Object.entries(parsed.data)
        .slice(0, 6)
        .map(([k, v]) => k + " — " + v)
        .join("\n"),
    });
    return res.status(error ? 502 : 200).json({ ok: !error });
  } catch {
    return res.status(502).end();
  }
}
