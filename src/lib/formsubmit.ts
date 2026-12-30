"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

// Message prêt à partir, préparé et validé côté serveur.
export type FallbackMail = { subject: string; text: string; replyTo: string; name: string };

// Sans clé Resend, le message part depuis le navigateur via FormSubmit (formsubmit.co), qui refuse
// les appels venant d'un serveur. Le tout premier envoi déclenche un e-mail « Activate Form »
// à confirmer une seule fois dans la boîte de réception.
export async function sendViaFormSubmit(mail: FallbackMail): Promise<boolean> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: mail.name,
        email: mail.replyTo,
        message: mail.text,
        _subject: mail.subject,
        _replyto: mail.replyTo,
        _template: "box",
        _captcha: "false",
      }),
    });
    const body = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
    return res.ok && (body?.success === true || body?.success === "true");
  } catch {
    return false;
  }
}

export type FallbackStatus = "idle" | "sending" | "sent" | "failed";

// Envoie `mail` dès qu'une action serveur le renvoie (un nouvel objet à chaque soumission).
export function useMailFallback(mail?: FallbackMail): FallbackStatus {
  const [result, setResult] = useState<{ mail: FallbackMail; ok: boolean } | null>(null);
  useEffect(() => {
    if (!mail) return;
    let live = true;
    sendViaFormSubmit(mail).then((ok) => live && setResult({ mail, ok }));
    return () => {
      live = false;
    };
  }, [mail]);
  if (!mail) return "idle";
  if (result?.mail !== mail) return "sending";
  return result.ok ? "sent" : "failed";
}
