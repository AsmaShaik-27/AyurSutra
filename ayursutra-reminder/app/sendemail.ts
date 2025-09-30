import type { NextApiRequest, NextApiResponse } from "next";
import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { to, subject, message } = req.body;

  const msg = {
    to,
    from: process.env.SENDGRID_FROM!, // verified sender
    subject: subject || "Ayursutra Reminder",
    text: message || "This is your reminder.",
    html: `<strong>${message || "This is your reminder."}</strong>`,
  };

  try {
    await sgMail.send(msg);
    res.status(200).json({ success: true, message: "Email sent!" });
  } catch (error: any) {
    console.error("SendGrid error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
}
