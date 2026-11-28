import Image from "next/image";
import clsx from "clsx";
import { Lock, WifiOff, Printer, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { Product } from "@/content/site";

// Affiche la capture réelle de l'application si elle existe, sinon un aperçu construit en code.
export function ProductVisual({ product, className, priority }: { product: Product; className?: string; priority?: boolean }) {
  const host = product.url ? new URL(product.url).host : `${product.slug}.soside.tech`;
  return (
    <div
      className={clsx(
        "relative w-full min-w-0 overflow-hidden rounded-2xl border border-ink-200 bg-paper shadow-[0_30px_60px_-35px_rgba(34,34,34,0.35)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-ink-100 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-ink-200" />
          <span className="size-2.5 rounded-full bg-ink-200" />
          <span className="size-2.5 rounded-full bg-orange-400" />
        </div>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-cream px-3 py-1 font-mono text-[10.5px] text-ink-500">
          <Lock className="size-3 shrink-0" aria-hidden />
          <span className="truncate">{host}</span>
        </span>
        <span className="w-[42px]" aria-hidden />
      </div>
      {product.image ? (
        <Image
          src={product.image}
          alt={`Capture de l'application ${product.name}`}
          width={1440}
          height={900}
          priority={priority}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="block h-auto w-full"
        />
      ) : (
        <div className="aspect-[16/10] p-4 sm:p-6" aria-hidden>
          {product.slug === "soside-pos" ? <Pos /> : <Pay />}
        </div>
      )}
    </div>
  );
}

function Pos() {
  return (
    <div className="grid h-full grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-3 sm:gap-4">
      <div className="grid content-start gap-2">
        <div className="flex items-center justify-between">
          <p className="font-display text-[13px] font-semibold">Ticket en cours</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-charcoal px-2 py-0.5 text-[9.5px] text-cream">
            <WifiOff className="size-3 text-orange-400" /> Hors ligne
          </span>
        </div>
        {[
          ["Ciment 50 kg × 4", "40,00"],
          ["Fer à béton 12 mm × 5", "95,00"],
          ["Peinture 20 L × 1", "38,50"],
        ].map(([a, b]) => (
          <div key={a} className="flex justify-between gap-2 rounded-lg border border-ink-200 bg-cream px-2.5 py-2 text-[10.5px]">
            <span className="truncate text-ink-700">{a}</span>
            <span className="font-medium">{b}</span>
          </div>
        ))}
        <div className="flex items-end justify-between rounded-lg bg-charcoal px-3 py-2.5 text-cream">
          <span className="text-[10px] text-ink-300">Total</span>
          <span className="font-display text-lg font-semibold">173,50 $</span>
        </div>
      </div>
      <div className="grid content-start gap-2">
        <p className="text-[10px] text-ink-500">Mode de paiement</p>
        {["Espèces", "M-Pesa", "Airtel Money", "Orange Money"].map((m, i) => (
          <span
            key={m}
            className={clsx(
              "truncate rounded-lg px-2.5 py-2 text-[10.5px] font-medium",
              i === 1 ? "bg-orange-500 text-charcoal" : "border border-ink-200 bg-paper",
            )}
          >
            {m}
          </span>
        ))}
        <span className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-charcoal px-2.5 py-2 text-[10.5px] font-medium text-cream">
          <Printer className="size-3.5 text-orange-400" /> Encaisser · 58 mm
        </span>
      </div>
    </div>
  );
}

function Pay() {
  const tx = [
    { l: "Paiement reçu", a: "+ 250,00 $", in: true },
    { l: "Transfert sortant", a: "− 80,00 $", in: false },
    { l: "Paiement reçu", a: "+ 1 160,00 $", in: true },
  ];
  return (
    <div className="grid h-full content-start gap-3">
      <div className="rounded-xl bg-charcoal p-4 text-cream">
        <p className="text-[10px] uppercase tracking-wider text-ink-400">Solde</p>
        <p className="font-display text-2xl font-semibold">— — —</p>
        <span className="mt-2 inline-block rounded-full bg-orange-500 px-2 py-0.5 font-mono text-[9px] text-charcoal">BIENTÔT</span>
      </div>
      {tx.map((t, i) => (
        <div key={i} className="flex items-center justify-between rounded-lg border border-ink-200 bg-cream px-3 py-2 text-[10.5px] opacity-70">
          <span className="flex items-center gap-2">
            {t.in ? <ArrowDownLeft className="size-3.5 text-forest" /> : <ArrowUpRight className="size-3.5 text-ink-500" />}
            {t.l}
          </span>
          <span className="font-medium">{t.a}</span>
        </div>
      ))}
    </div>
  );
}
