"use server";

import { site } from "@/content/site";
import { programmeSectors } from "@/content/programme";
import { deliverMail } from "@/lib/mail";
import type { FallbackMail } from "@/lib/formsubmit";

type FieldName = "name" | "email" | "startup" | "country" | "track" | "stage" | "sectors" | "problem" | "solution" | "challenge";

export type ApplicationState = {
  status: "idle" | "success" | "error" | "fallback";
  // Sans service d'envoi côté serveur : message validé que le navigateur envoie lui-même.
  mail?: FallbackMail;
  message?: string;
  errors?: Partial<Record<FieldName, string>>;
  // Saisie renvoyée pour réafficher le formulaire après une erreur
  values?: Record<string, string>;
  sectors?: string[];
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const MAX = 3000;

export async function sendApplication(_prev: ApplicationState, formData: FormData): Promise<ApplicationState> {
  // Champ piège anti-spam
  if (String(formData.get("website_hp") ?? "").trim()) return { status: "success" };

  const get = (k: string) => String(formData.get(k) ?? "").trim().slice(0, MAX);
  const v = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    role: get("role"),
    startup: get("startup"),
    link: get("link"),
    country: get("country"),
    city: get("city"),
    founded: get("founded"),
    track: get("track"),
    stage: get("stage"),
    sectorOther: get("sectorOther"),
    team: get("team"),
    techCofounder: get("techCofounder"),
    problem: get("problem"),
    solution: get("solution"),
    traction: get("traction"),
    funding: get("funding"),
    challenge: get("challenge"),
    source: get("source"),
  };
  const sectors = formData.getAll("sectors").map(String).filter((s) => programmeSectors.includes(s));

  const errors: ApplicationState["errors"] = {};
  if (v.name.length < 2) errors.name = "Indiquez votre nom.";
  if (!isEmail(v.email)) errors.email = "Adresse e-mail invalide.";
  if (v.startup.length < 2) errors.startup = "Indiquez le nom de votre startup ou de votre projet.";
  if (v.country.length < 2) errors.country = "Indiquez votre pays.";
  if (!v.track) errors.track = "Choisissez un parcours.";
  if (!v.stage) errors.stage = "Indiquez le stade de votre projet.";
  if (!sectors.length && !v.sectorOther) errors.sectors = "Choisissez au moins un secteur.";
  if (sectors.length > 3) errors.sectors = "Choisissez trois secteurs au maximum.";
  if (v.problem.length < 20) errors.problem = "Décrivez le problème en quelques phrases.";
  if (v.solution.length < 20) errors.solution = "Décrivez votre solution en quelques phrases.";
  if (v.challenge.length < 10) errors.challenge = "Indiquez votre principal défi.";
  if (Object.keys(errors).length) return { status: "error", errors, values: v, sectors };

  const line = (label: string, value: string) => `${label} : ${value || "—"}`;
  const text = [
    "== Fondateur ==",
    line("Nom", v.name),
    line("E-mail", v.email),
    line("Téléphone / WhatsApp", v.phone),
    line("Rôle", v.role),
    "",
    "== Startup ==",
    line("Nom", v.startup),
    line("Site / lien", v.link),
    line("Pays", v.country),
    line("Ville", v.city),
    line("Année de création", v.founded),
    line("Parcours souhaité", v.track),
    line("Stade", v.stage),
    line("Secteurs", [...sectors, v.sectorOther && `Autre : ${v.sectorOther}`].filter(Boolean).join(", ")),
    line("Taille de l'équipe", v.team),
    line("Cofondateur technique", v.techCofounder),
    line("Financement obtenu", v.funding),
    "",
    "== Problème ==",
    v.problem,
    "",
    "== Solution ==",
    v.solution,
    "",
    "== Traction ==",
    v.traction || "—",
    "",
    "== Principal défi ==",
    v.challenge,
    "",
    line("Connu SOSIDE par", v.source),
  ].join("\n");

  const mail = {
    subject: `[Startup Program] Candidature — ${v.startup} (${v.track})`,
    text,
    replyTo: v.email,
  };
  const result = await deliverMail(mail);
  if (result === "sent" || result === "logged") return { status: "success" };
  if (result === "disabled") return { status: "fallback", mail: { ...mail, name: v.name }, values: v, sectors };
  return {
    status: "error",
    message: `L'envoi a échoué. Écrivez-nous directement à ${site.email}.`,
    values: v,
    sectors,
  };
}
