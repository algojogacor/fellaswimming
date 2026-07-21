import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  /** visual tone of the label */
  tone?: "coral" | "ivory" | "charcoal" | "mint";
}

const toneClasses: Record<NonNullable<SectionLabelProps["tone"]>, string> = {
  coral: "text-coral",
  ivory: "text-ivory/80",
  charcoal: "text-charcoal/70",
  mint: "text-mint-deep",
};

/**
 * Small editorial section label with a leading dash.
 */
export function SectionLabel({
  children,
  className,
  tone = "coral",
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] font-display",
        toneClasses[tone],
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-px w-6",
          tone === "coral" && "bg-coral",
          tone === "ivory" && "bg-ivory/60",
          tone === "charcoal" && "bg-charcoal/40",
          tone === "mint" && "bg-mint-deep"
        )}
      />
      {children}
    </span>
  );
}
