"use client";

import { useActionState, useEffect } from "react";
import { track } from "@/lib/track";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import clsx from "clsx";
import { useMailFallback } from "@/lib/formsubmit";
import { site } from "@/content/site";
import { sendContact, type ContactState } from "./actions";

const subjects: { value: string; label: string }[] = [
  { value: "projet", label: "Un projet ou une solution sur mesure" },
  { value: "technologies", label: "Développement logiciel & IA" },
  { value: "ia", label: "Intégration de l'intelligence artificielle" },
  { value: "consulting", label: "Conseil & transformation" },
  { value: "projects", label: "Conception & gestion de projets" },
  { value: "sdg", label: "Durabilité, ESG & suivi-évaluation" },
  { value: "academy", label: "Formation & coaching" },
  { value: "incubation", label: "Programme d'incubation" },
  { value: "demo", label: "Démo d'un produit" },
  { value: "partenariat", label: "Partenariat / consortium" },
  { value: "carriere", label: "Carrière / candidature" },
  { value: "autre", label: "Autre" },
];

const productSubjects = ["soside-school", "soside-business", "soside-ong", "soside-mine", "soside-ai", "soside-company", "soside-pos", "soside-eco", "soside-academy", "soside-pay", "ventures"];

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const params = useSearchParams();
  const raw = params.get("sujet") ?? "";
  const preset = productSubjects.includes(raw) ? "demo" : subjects.some((s) => s.value === raw) ? raw : "projet";
  const profil = params.get("profil");
  const [state, action, submitting] = useActionState(sendContact, initial);
  const fallback = useMailFallback(state.status === "fallback" ? state.mail : undefined);
  const done = state.status === "success" || fallback === "sent";
  const pending = submitting || fallback === "sending";
  const message = fallback === "failed" ? `L'envoi a échoué. Écrivez-nous directement à ${site.email}.` : state.message;
  const v = state.values;
  useEffect(() => {
    if (done) track("generate_lead", { form: "contact" });
  }, [done]);

  if (done) {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center rounded-[24px] border border-ink-200 bg-paper p-8 md:p-10" role="status">
        <CircleCheck className="size-12 text-orange-500" strokeWidth={1.5} />
        <h2 className="mt-6 text-3xl font-semibold">Message reçu.</h2>
        <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink-600">
          Merci. Notre équipe étudie votre demande et revient vers vous dans les meilleurs délais.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-5 rounded-[24px] border border-ink-200 bg-paper p-6 md:p-10" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom complet" name="name" autoComplete="name" error={state.errors?.name} defaultValue={v?.name} required />
        <Field
          label="E-mail professionnel"
          name="email"
          type="email"
          autoComplete="email"
          error={state.errors?.email}
          defaultValue={v?.email}
          required
        />
      </div>
      <Field
        label="Organisation"
        name="organization"
        autoComplete="organization"
        placeholder="Entreprise, ONG, institution…"
        defaultValue={v?.organization}
      />
      <div className="grid gap-2">
        <label htmlFor="subject" className="text-[14px] font-medium text-ink-800">
          Sujet
        </label>
        <select
          id="subject"
          name="subject"
          defaultValue={v?.subject ?? subjects.find((s) => s.value === preset)?.label}
          className="h-12 rounded-xl border border-ink-200 bg-cream px-4 text-[15px] outline-none transition-colors focus:border-charcoal"
        >
          {subjects.map((s) => (
            <option key={s.value} value={s.label}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="text-[14px] font-medium text-ink-800">
          Votre besoin <span className="text-orange-700">*</span>
        </label>
        <textarea
          // React ne met pas à jour la valeur par défaut d'un textarea monté : on le recrée après chaque envoi.
          key={v?.message ?? "initial"}
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={v?.message ?? (profil ? `Candidature : ${profil}\n\n` : "")}
          placeholder="Quel problème souhaitez-vous résoudre ? Quel est le contexte, quels sont les délais ?"
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
          className={clsx(
            "rounded-xl border bg-cream px-4 py-3 text-[15px] leading-relaxed outline-none transition-colors focus:border-charcoal",
            state.errors?.message ? "border-[#C2412D]" : "border-ink-200",
          )}
        />
        {state.errors?.message && (
          <p id="message-error" className="text-[13px] text-[#C2412D]">
            {state.errors.message}
          </p>
        )}
      </div>
      {/* piège anti-spam */}
      <div className="hidden" aria-hidden>
        <label>
          Site web <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {message && (
        <p className="rounded-xl bg-orange-50 px-4 py-3 text-[14px] text-orange-800" role="alert">
          {message}
        </p>
      )}
      <div className="flex flex-col-reverse items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <p className="text-[13px] text-ink-500">Vos informations servent uniquement à répondre à votre demande.</p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-orange-500 px-7 text-[15px] font-medium text-charcoal transition-colors hover:bg-orange-400 disabled:opacity-60"
        >
          {pending ? <LoaderCircle className="size-4 animate-spin" /> : null}
          {pending ? "Envoi…" : "Envoyer le message"}
          {!pending && <ArrowRight className="size-4" />}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  required,
  autoComplete,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={name} className="text-[14px] font-medium text-ink-800">
        {label} {required && <span className="text-orange-700">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={clsx(
          "h-12 rounded-xl border bg-cream px-4 text-[15px] outline-none transition-colors focus:border-charcoal",
          error ? "border-[#C2412D]" : "border-ink-200",
        )}
      />
      {error && (
        <p id={`${name}-error`} className="text-[13px] text-[#C2412D]">
          {error}
        </p>
      )}
    </div>
  );
}
