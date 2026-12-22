"use client";

import { useEffect, useRef, useState } from "react";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@lukeanill/ui/components/drawer";
import { STARTER_PROMPT } from "@/lib/starter-prompt";

// Figma "Tab" (96:2611): a 44px orange pill (12% light wash) with a 16px spark; opens a bottom drawer with the prompt to copy.
// Drawer fill is the theme foreground token; text is DM Sans medium per the Figma variables.
// The drawer is the package's Drawer. Inside: title, the prompt in a glass box and "Tap to copy".
type CopyState = "idle" | "copied" | "manual";

// Copies the starter prompt. If the clipboard is blocked, selects the given element's text so it can be copied by hand.
export function useCopyPrompt() {
  const [state, setState] = useState<CopyState>("idle");
  const textRef = useRef<HTMLPreElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(STARTER_PROMPT);
      setState("copied");
      timer.current = setTimeout(() => setState("idle"), 2000);
    } catch {
      const el = textRef.current;
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      setState("manual");
    }
  };

  return { state, setState, copy, textRef };
}

export function TestYourDesign() {
  const { state, setState, copy, textRef: promptRef } = useCopyPrompt();

  const label = state === "copied" ? "Copied" : state === "manual" ? "Press Ctrl or ⌘ + C to copy" : "Tap to copy";

  return (
    <Drawer onOpenChange={(open) => !open && setState("idle")}>
      <DrawerTrigger asChild>
        <button
          type="button"
          className="pointer-events-auto inline-flex h-11 cursor-pointer items-center justify-center gap-1 rounded-full bg-primary-foreground bg-[linear-gradient(#f6f4f41f,#f6f4f41f)] px-3 font-serif text-[15px] leading-none whitespace-nowrap text-[#f6edea] uppercase max-sm:shadow-[0_8px_24px_rgba(129,41,97,0.16)]"
        >
          <img src="/brand/spark-tab.svg" alt="" width={16} height={16} className="block size-4" />
          Test your design
        </button>
      </DrawerTrigger>
      <DrawerContent className="border-t-0 bg-foreground after:bg-foreground [&>span:first-child]:hidden [--glass-overlay-saturate:100%] [backdrop-filter:none] [background-image:none]">
        <div className="mx-auto flex w-full max-w-[571px] flex-col gap-4 px-4 pt-6 pb-10 md:px-10">
          <DrawerTitle className="font-body text-[18px] leading-[1.6] font-medium tracking-normal text-white normal-case">Copy this prompt into Claude to get started</DrawerTitle>
          <button
            type="button"
            onClick={copy}
            aria-label="Copy the prompt"
            className="max-h-[50dvh] cursor-pointer overflow-y-auto overscroll-contain rounded-[16px] border border-[rgba(30,30,30,0.32)] bg-[rgba(246,244,244,0.12)] p-6 text-left backdrop-blur-[30px]"
          >
            <pre ref={promptRef} className="font-['Geist_Mono',ui-monospace,monospace] text-[18px] leading-[1.4] font-medium whitespace-pre-wrap text-background">
              {STARTER_PROMPT}
            </pre>
          </button>
          <div className="flex items-center justify-end gap-4 text-[16px] leading-[1.6] font-medium text-white">
            <button type="button" onClick={copy} className="cursor-pointer text-right">
              {label}
            </button>
          </div>
          <span aria-live="polite" className="sr-only">
            {state === "copied" ? "Prompt copied" : ""}
          </span>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
