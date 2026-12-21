"use client";

import { useId } from "react";
import { STARTER_PROMPT } from "@/lib/starter-prompt";
import { useCopyPrompt } from "./test-your-design";

// Figma "section" 90:2331: sits between the card rows. Title + line on the left (417px), the prompt in an inset pink box on the right.
// The box shows the opening two paragraphs, as in Figma; Copy copies the whole prompt.
export function TestYourDesignBlock({ className = "" }: { className?: string }) {
  const { state, copy, textRef } = useCopyPrompt();
  const titleId = useId();
  const label = state === "copied" ? "Copied" : state === "manual" ? "Press Ctrl or ⌘ + C" : "Copy";

  return (
    <section aria-labelledby={titleId} className={"col-span-full my-6 sm:my-16 " + className}>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-20 md:px-10">
        <div className="flex flex-col gap-4 md:w-[417px] md:shrink-0">
          <h2 id={titleId} className="font-serif text-[32px] leading-[1.2] font-normal text-primary-foreground uppercase [text-shadow:0_1px_2px_#00000029] md:text-[37px]">
            Test your design
          </h2>
          <p className="text-[15px] leading-[1.4] font-normal text-foreground">Copy this prompt into Claude to check a design change against these principles.</p>
        </div>
        <div className="relative flex min-w-0 flex-1 flex-col items-end gap-1.5 rounded-[14px] bg-background p-4 shadow-[inset_-4px_-4px_8px_#ffffff66,inset_4px_4px_8px_#b87fbb66]">
          <pre
            ref={textRef}
            className="h-[102px] w-full overflow-hidden font-['DM_Mono',ui-monospace,monospace] text-[12px] leading-[1.4] tracking-[-0.04em] whitespace-pre-wrap text-foreground opacity-50"
          >
            {STARTER_PROMPT}
          </pre>
          <button
            type="button"
            onClick={copy}
            aria-label={state === "idle" ? "Copy the prompt" : undefined}
            className="flex h-[27px] cursor-pointer items-center justify-center rounded-[14px] p-2 text-[15px] leading-[1.28] text-secondary hover:underline"
          >
            <img src="/icons/copy-simple.svg" alt="" width={16} height={16} className="block size-4" />
            {label}
          </button>
          <span aria-live="polite" className="sr-only">
            {state === "copied" ? "Prompt copied" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
