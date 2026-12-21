import type { ReactNode } from "react";

// Figma controls (96:2708): "show as" and "Filter by" rows. Each option is a 32px Intan pill with 8px side padding. Resting options are
// orange text only; the selected one is the orange pill (with the 12% light wash) and white text, a size up (15 vs 14).
export function ControlLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={"flex h-8 w-[88px] shrink-0 items-center pr-2 font-serif text-[14px] leading-[1.4] whitespace-nowrap text-[#db4206] uppercase " + className}>{children}</span>;
}

export function ControlPill({ label, count, pressed, onClick }: { label: string; count?: number; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={
        "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full px-2 font-serif leading-[1.4] whitespace-nowrap uppercase transition-colors duration-150 " +
        (pressed ? "bg-primary-foreground bg-[linear-gradient(#f6f4f41f,#f6f4f41f)] text-[15px] text-[#f9f6f8]" : "text-[14px] text-[#fe5e1e] hover:bg-primary-foreground/10")
      }
    >
      <span>{label}</span>
      {count !== undefined && <span className={"text-[14px] " + (pressed ? "text-[#b73b0a]" : "text-[#ed4603]")}>{count}</span>}
    </button>
  );
}
