import { site } from "@/content/site";

export type MailResult = "sent" | "logged" | "disabled" | "failed";

// Envoi via Resend (https://resend.com) si configuré : RESEND_API_KEY, CONTACT_TO, CONTACT_FROM.
// Sans clé : en développement le message est affiché dans la console, en production le formulaire est désactivé.
export async function deliverMail({ subject, text, replyTo }: { subject: string; text: string; replyTo: string }): Promise<MailResult> {
  const key = process.env.RESEND_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM ?? `SOSIDE Website <no-reply@${new URL(site.url).hostname}>`,
          to: [process.env.CONTACT_TO ?? site.email],
          reply_to: replyTo,
          subject,
          text,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return "sent";
    } catch (e) {
      console.error("Échec d'envoi du formulaire", e);
      return "failed";
    }
  }
  if (process.env.NODE_ENV !== "production") {
    console.info(`[formulaire] ${subject} (aucun service d'envoi configuré) :\n${text}`);
    return "logged";
  }
  return "disabled";
}
