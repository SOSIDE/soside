"use server";

import { site } from "@/content/site";
import { deliverMail } from "@/lib/mail";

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

  const result = await deliverMail({
    subject: `[Site SOSIDE] ${data.subject || "Nouveau message"} — ${data.name}`,
    text,
    replyTo: data.email,
  });
  if (result === "sent" || result === "logged") return { status: "success" };
  return {
    status: "error",
    message:
      result === "failed"
        ? `L'envoi a échoué. Écrivez-nous directement à ${site.email}.`
        : `Le formulaire n'est pas encore activé. Écrivez-nous directement à ${site.email}.`,
    values: data,
  };
}
