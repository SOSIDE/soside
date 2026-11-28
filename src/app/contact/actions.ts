"use server";

import { site } from "@/content/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  // Valeurs renvoyées pour réafficher la saisie (React réinitialise le formulaire après chaque envoi).
  values?: Record<string, string>;
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Champ piège anti-spam : rempli uniquement par les robots.
  if (String(formData.get("website") ?? "").trim()) return { status: "success" };

  const data = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    organization: String(formData.get("organization") ?? "").trim(),
    subject: String(formData.get("subject") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: ContactState["errors"] = {};
  if (data.name.length < 2) errors.name = "Indiquez votre nom.";
  if (!isEmail(data.email)) errors.email = "Adresse e-mail invalide.";
  if (data.message.length < 10) errors.message = "Décrivez votre besoin en quelques mots.";
  if (data.message.length > 5000) errors.message = "Message trop long (5 000 caractères maximum).";
  if (Object.keys(errors).length) return { status: "error", errors, values: data };

  const text = [
    `Nom : ${data.name}`,
    `E-mail : ${data.email}`,
    `Organisation : ${data.organization || "—"}`,
    `Sujet : ${data.subject || "—"}`,
    "",
    data.message,
  ].join("\n");

  // Envoi via Resend (https://resend.com) si configuré : RESEND_API_KEY, CONTACT_TO, CONTACT_FROM.
  const key = process.env.RESEND_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM ?? `SOSIDE Website <no-reply@${new URL(site.url).hostname}>`,
          to: [process.env.CONTACT_TO ?? site.email],
          reply_to: data.email,
          subject: `[Site SOSIDE] ${data.subject || "Nouveau message"} — ${data.name}`,
          text,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
      return { status: "success" };
    } catch (e) {
      console.error("Échec d'envoi du formulaire de contact", e);
      return { status: "error", message: `L'envoi a échoué. Écrivez-nous directement à ${site.email}.`, values: data };
    }
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[contact] Message reçu (aucun service d'envoi configuré) :\n" + text);
    return { status: "success" };
  }

  return {
    status: "error",
    message: `Le formulaire n'est pas encore activé. Écrivez-nous directement à ${site.email}.`,
    values: data,
  };
}
