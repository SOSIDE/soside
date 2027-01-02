import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";

// Bouton WhatsApp toujours visible : le canal que les clients congolais utilisent le plus.
export function WhatsAppButton() {
  if (!site.whatsapp) return null;
  const text = encodeURIComponent("Bonjour SOSIDE, je souhaite une démonstration.");
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à SOSIDE sur WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex h-14 items-center gap-2 rounded-full bg-[#1F8F4E] px-5 text-[15px] font-medium text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#19773F]"
    >
      <MessageCircle className="size-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
