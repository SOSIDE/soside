import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { ProductStatus } from "@/content/site";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "dark" | "outline" | "ghost-light" | "outline-light";
  className?: string;
  external?: boolean;
};

export function Button({ href, children, variant = "primary", className, external }: ButtonProps) {
  const styles = {
    primary: "bg-orange-500 text-charcoal hover:bg-orange-400",
    dark: "bg-charcoal text-cream hover:bg-ink-800",
    outline: "border border-ink-300 text-charcoal hover:border-charcoal hover:bg-paper",
    "outline-light": "border border-ink-600 text-cream hover:border-cream",
    "ghost-light": "text-cream hover:text-orange-400",
  }[variant];
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={clsx(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-colors duration-200",
        styles,
        className,
      )}
    >
      {children}
      <Icon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export function Eyebrow({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return <p className={clsx("eyebrow", light ? "text-orange-400" : "text-orange-700", className)}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  light?: boolean;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow light={light} className={align === "center" ? "justify-center" : undefined}>{eyebrow}</Eyebrow>}
      <h2
        className={clsx(
          "mt-5 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05]",
          light ? "text-cream" : "text-charcoal",
        )}
      >
        {title}
      </h2>
      {text && (
        <p className={clsx("mt-6 text-lg leading-relaxed", light ? "text-ink-300" : "text-ink-600")}>{text}</p>
      )}
    </div>
  );
}

const statusStyles: Record<ProductStatus, string> = {
  "En ligne": "bg-[#E3F1E8] text-[#1E5A37] ring-[#BFDCC9]",
  "En développement": "bg-orange-50 text-orange-800 ring-orange-200",
  "Momentanément hors ligne": "bg-ink-100 text-ink-700 ring-ink-200",
};

export function StatusBadge({ status, className }: { status: ProductStatus; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide ring-1 ring-inset",
        statusStyles[status],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </span>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border border-ink-200 bg-paper px-3.5 py-1.5 text-[13px] font-medium text-ink-700",
        className,
      )}
    >
      {children}
    </span>
  );
}
