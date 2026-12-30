"use client";

import { useActionState, useEffect, type ReactNode } from "react";
import { track } from "@/lib/track";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import clsx from "clsx";
import { programme, programmeFunding, programmeSectors, programmeStages } from "@/content/programme";
import { useMailFallback } from "@/lib/formsubmit";
import { site } from "@/content/site";
import { sendApplication, type ApplicationState } from "./actions";

const initial: ApplicationState = { status: "idle" };
const inputCls = "h-12 w-full rounded-xl border bg-cream px-4 text-[15px] outline-none transition-colors focus:border-charcoal";

export function ApplicationForm() {
  const [state, action, submitting] = useActionState(sendApplication, initial);
  const fallback = useMailFallback(state.status === "fallback" ? state.mail : undefined);
  const done = state.status === "success" || fallback === "sent";
  const pending = submitting || fallback === "sending";
  const message = fallback === "failed" ? `L'envoi a échoué. Écrivez-nous directement à ${site.email}.` : state.message;
  const v = state.values ?? {};
  const e = state.errors ?? {};
  useEffect(() => {
    if (done) track("generate_lead", { form: "startup_program" });
  }, [done]);

  if (done) {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center rounded-[24px] border border-ink-200 bg-paper p-8 md:p-10" role="status">
        <CircleCheck className="size-12 text-orange-500" strokeWidth={1.5} />
        <h3 className="mt-6 text-3xl font-semibold">Candidature reçue.</h3>
        <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink-600">
          {programme.status === "ouvertes"
            ? "Merci. Notre équipe étudie votre dossier et revient vers vous à l'issue de la présélection."
            : "Merci. Votre dossier est enregistré : nous vous prévenons dès l'ouverture de la prochaine cohorte."}
        </p>
      </div>
    );
  }

  return (
    // La clé recrée le formulaire après chaque envoi pour réafficher la saisie (React le réinitialise sinon).
    <form key={JSON.stringify(v)} action={action} noValidate className="grid gap-10 rounded-[24px] border border-ink-200 bg-paper p-6 md:p-10">
      <Group title="Vous">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Nom complet" name="name" autoComplete="name" required v={v} e={e} />
          <Input label="E-mail" name="email" type="email" autoComplete="email" required v={v} e={e} />
          <Input label="Téléphone / WhatsApp" name="phone" type="tel" autoComplete="tel" v={v} e={e} />
          <Input label="Votre rôle" name="role" placeholder="CEO, CTO, cofondateur…" v={v} e={e} />
        </div>
      </Group>

      <Group title="Votre startup">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Nom de la startup ou du projet" name="startup" required v={v} e={e} />
          <Input label="Site web ou lien" name="link" placeholder="https://…" v={v} e={e} />
          <Input label="Pays" name="country" autoComplete="country-name" required v={v} e={e} />
          <Input label="Ville" name="city" autoComplete="address-level2" v={v} e={e} />
          <Input label="Année de création" name="founded" placeholder="2025" v={v} e={e} />
          <Select label="Taille de l'équipe" name="team" options={["1", "2 à 3", "4 à 10", "Plus de 10"]} v={v} />
        </div>
        <Radios
          label="Parcours souhaité"
          name="track"
          options={programme.tracks.map((t) => `${t.name} (${t.duration})`)}
          required
          v={v}
          error={e.track}
        />
        <Radios label="Stade du projet" name="stage" options={programmeStages} required v={v} error={e.stage} />
        <Radios label="Avez-vous un cofondateur ou un responsable technique ?" name="techCofounder" options={["Oui", "Non"]} v={v} />
      </Group>

      <Group title="Secteurs" hint="Trois au maximum.">
        <fieldset aria-describedby={e.sectors ? "sectors-error" : undefined}>
          <legend className="sr-only">Secteurs d&apos;activité</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {programmeSectors.map((s) => (
              <label
                key={s}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink-200 bg-cream px-4 py-3 text-[14.5px] transition-colors has-[:checked]:border-charcoal has-[:checked]:bg-orange-50"
              >
                <input type="checkbox" name="sectors" value={s} defaultChecked={state.sectors?.includes(s)} className="size-4 accent-orange-600" />
                {s}
              </label>
            ))}
          </div>
          <div className="mt-4">
            <Input label="Autre secteur (précisez)" name="sectorOther" v={v} e={e} />
          </div>
          {e.sectors && (
            <p id="sectors-error" className="mt-2 text-[13px] text-[#C2412D]">
              {e.sectors}
            </p>
          )}
        </fieldset>
      </Group>

      <Group title="Votre projet">
        <Textarea label="Quel problème résolvez-vous, et pour qui ?" name="problem" required v={v} e={e} />
        <Textarea label="Quelle est votre solution ?" name="solution" required v={v} e={e} />
        <Textarea
          label="Traction"
          name="traction"
          rows={3}
          placeholder="Utilisateurs, clients, revenus mensuels, partenariats…"
          v={v}
          e={e}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Select label="Financement obtenu à ce jour" name="funding" options={programmeFunding} v={v} />
          <Input label="Comment avez-vous connu SOSIDE ?" name="source" v={v} e={e} />
        </div>
        <Textarea
          label="Quel est votre principal défi aujourd'hui ?"
          name="challenge"
          rows={3}
          required
          placeholder="Technique, commercial, financier, recrutement…"
          v={v}
          e={e}
        />
      </Group>

      <div className="hidden" aria-hidden>
        <label>
          Site <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {message && (
        <p className="rounded-xl bg-orange-50 px-4 py-3 text-[14px] text-orange-800" role="alert">
          {message}
        </p>
      )}
      {state.status === "error" && !message && (
        <p className="rounded-xl bg-orange-50 px-4 py-3 text-[14px] text-orange-800" role="alert">
          Certains champs sont à compléter.
        </p>
      )}

      <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-sm text-[13px] text-ink-500">Vos informations servent uniquement à l&apos;étude de votre candidature.</p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-orange-500 px-7 text-[15px] font-medium text-charcoal transition-colors hover:bg-orange-400 disabled:opacity-60"
        >
          {pending && <LoaderCircle className="size-4 animate-spin" />}
          {pending ? "Envoi…" : programme.status === "ouvertes" ? "Envoyer ma candidature" : "Enregistrer mon intérêt"}
          {!pending && <ArrowRight className="size-4" />}
        </button>
      </div>
    </form>
  );
}

type Vals = Record<string, string>;
type Errs = Partial<Record<string, string>>;

function Group({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <div className="grid gap-5">
      <div className="flex items-baseline justify-between gap-4 border-b border-ink-200 pb-3">
        <h3 className="font-display text-xl font-semibold">{title}</h3>
        {hint && <span className="text-[13px] text-ink-500">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

function Label({ htmlFor, children, required }: { htmlFor?: string; children: ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="text-[14px] font-medium text-ink-800">
      {children} {required && <span className="text-orange-700">*</span>}
    </label>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="text-[13px] text-[#C2412D]">
      {children}
    </p>
  );
}

function Input({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  placeholder,
  v,
  e,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  v: Vals;
  e: Errs;
}) {
  const err = e[name];
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        defaultValue={v[name]}
        aria-invalid={!!err}
        aria-describedby={err ? `${name}-error` : undefined}
        className={clsx(inputCls, err ? "border-[#C2412D]" : "border-ink-200")}
      />
      <ErrorText id={`${name}-error`}>{err}</ErrorText>
    </div>
  );
}

function Textarea({
  label,
  name,
  rows = 4,
  required,
  placeholder,
  v,
  e,
}: {
  label: string;
  name: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
  v: Vals;
  e: Errs;
}) {
  const err = e[name];
  return (
    <div className="grid gap-2">
      <Label htmlFor={name} required={required}>
        {label}
      </Label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        defaultValue={v[name]}
        aria-invalid={!!err}
        aria-describedby={err ? `${name}-error` : undefined}
        className={clsx(
          "rounded-xl border bg-cream px-4 py-3 text-[15px] leading-relaxed outline-none transition-colors focus:border-charcoal",
          err ? "border-[#C2412D]" : "border-ink-200",
        )}
      />
      <ErrorText id={`${name}-error`}>{err}</ErrorText>
    </div>
  );
}

function Select({ label, name, options, v }: { label: string; name: string; options: string[]; v: Vals }) {
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={name}>{label}</Label>
      <select id={name} name={name} defaultValue={v[name] ?? ""} className={clsx(inputCls, "border-ink-200")}>
        <option value="">Choisir…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function Radios({
  label,
  name,
  options,
  required,
  v,
  error,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  v: Vals;
  error?: string;
}) {
  return (
    <fieldset className="grid gap-2" aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2 text-[14px] font-medium text-ink-800">
        {label} {required && <span className="text-orange-700">*</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={clsx(
              "flex cursor-pointer items-center gap-2.5 rounded-full border bg-cream px-4 py-2.5 text-[14.5px] transition-colors has-[:checked]:border-charcoal has-[:checked]:bg-orange-50",
              error ? "border-[#C2412D]" : "border-ink-200",
            )}
          >
            <input type="radio" name={name} value={o} defaultChecked={v[name] === o} className="size-4 accent-orange-600" />
            {o}
          </label>
        ))}
      </div>
      <ErrorText id={`${name}-error`}>{error}</ErrorText>
    </fieldset>
  );
}
