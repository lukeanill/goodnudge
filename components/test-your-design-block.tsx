"use client";

import { useId } from "react";
import { STARTER_PROMPT } from "@/lib/starter-prompt";
import { useCopyPrompt } from "./test-your-design";

const PREVIEW = STARTER_PROMPT.split("\n\n").slice(0, 2).join("\n\n");

// Figma "section" 90:2331: sits between the card rows. Title + line on the left (417px), the prompt in an inset pink box on the right.
// Figma 97:2878 update: an orange Intan line under the title and an icon-only copy pill (light/xl over orange).
// The box shows the opening two paragraphs, as in Figma; Copy copies the whole prompt.
export function TestYourDesignBlock({ className = "" }: { className?: string }) {
  const { state, copy, textRef } = useCopyPrompt();
  const titleId = useId();
  // The button is an icon only (Figma); after a click it shows what happened in words.
  const note = state === "copied" ? "Copied" : state === "manual" ? "Press Ctrl or ⌘ + C" : null;

  return (
    <section aria-labelledby={titleId} className={"col-span-full my-6 sm:my-16 " + className}>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-20 md:px-10">
        <div className="flex flex-col gap-3 md:w-[417px] md:shrink-0">
          <h2 id={titleId} className="font-serif text-[32px] leading-[1.2] font-normal text-primary-foreground uppercase md:text-[37px]">
            Test your design
          </h2>
          <p className="font-serif text-[20px] leading-[1.2] font-normal text-[#fe5e1e] uppercase md:text-[23px]">Paste the prompt into your AI tool for nudge feedback.</p>
        </div>
        <div className="relative flex min-w-0 flex-1 flex-col items-end gap-1.5 rounded-[14px] bg-background bg-[linear-gradient(#ffffff14,#ffffff14)] p-6 shadow-[inset_-4px_-4px_8px_#ffffff66,inset_4px_4px_8px_#b87fbb66]">
          {/* Shows only the opening two paragraphs (no fixed height, so nothing is cut off at any width). The full prompt sits in a hidden
              copy, which is what gets selected if the clipboard is blocked. */}
          <pre
            aria-hidden
            className="w-full font-['DM_Mono',ui-monospace,monospace] text-[12px] leading-[1.4] tracking-[-0.04em] whitespace-pre-wrap text-foreground opacity-65"
          >
            {PREVIEW}
          </pre>
          <pre ref={textRef} className="sr-only">
            {STARTER_PROMPT}
          </pre>
          <button
            type="button"
            onClick={copy}
            aria-label="Copy the prompt"
            className="flex h-[27px] cursor-pointer items-center justify-center gap-1 rounded-full bg-primary-foreground bg-[linear-gradient(#f6f4f4f5,#f6f4f4f5)] px-3 py-[5px] text-[13px] leading-none text-foreground hover:bg-[linear-gradient(#f6f4f4e0,#f6f4f4e0)]"
          >
            <img src="/icons/copy-simple.svg" alt="" width={16} height={16} className="block size-4" />
            {note && <span aria-hidden>{note}</span>}
          </button>
          <span aria-live="polite" className="sr-only">
            {state === "copied" ? "Prompt copied" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
