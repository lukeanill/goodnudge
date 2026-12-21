"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Principle } from "@/lib/content";
import { CardFace, type CardRect } from "./principle-card";
import { RowFace } from "./principle-row";
import { BackArrow, TooltipArrow } from "./open-card-icons";
import { mockups } from "./mockups";
import { BrandLogo } from "./brand-logo";

// The open card. Sequence from the Figma annotations: the card text fades out quickly, then the card
// expands to full screen while its fill darkens and blurs (ease-in-out); the title loads second, the
// two columns third. Closing plays it in reverse.
const EASE = [0.8, 0, 0.2, 1] as const; // the design system's ease-in-out-normal

type Phase = "opening" | "open" | "closing";
type Vp = { w: number; h: number };

const FULL = { top: 0, left: 0, right: 0, bottom: 0, borderRadius: 0 };
const inset = (r: CardRect, vp: Vp, radius: number) => ({
  top: r.top,
  left: r.left,
  right: vp.w - r.left - r.width,
  bottom: vp.h - r.top - r.height,
  borderRadius: radius,
});

export function CardOverlay({ principle, bg, origin, onClosed }: { principle: Principle; bg: number; origin: CardRect; onClosed: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("opening");
  const [vp] = useState<Vp>(() => ({ w: window.innerWidth, h: window.innerHeight }));
  const [hiRes, setHiRes] = useState(false);
  const [closeRect, setCloseRect] = useState<CardRect | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  // iPhone Safari fills the strips behind its status bar and toolbar with the colour of the fixed element that touches the screen edge.
  // The card art is an image, so it has no colour of its own: take the image's average colour (after the dark layer on top of it) and set
  // it as the card's background colour. It is never visible (the art covers it), but the strips then match the card, not the page.
  const [edge, setEdge] = useState<string | undefined>();

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = c.height = 8;
        const g = c.getContext("2d");
        if (!g) return;
        g.drawImage(img, 0, 0, 8, 8);
        const d = g.getImageData(0, 0, 8, 8).data;
        const n = d.length / 4;
        const m = [0, 1, 2].map((k) => {
          let t = 0;
          for (let i = 0; i < n; i++) t += d[i * 4 + k];
          return Math.round((t / n) * 0.68 + 30 * 0.32); // the 32% dark layer drawn over the art
        });
        setEdge(`rgb(${m[0]} ${m[1]} ${m[2]})`);
      } catch {}
    };
    img.src = `/bg/bg-${String(bg).padStart(2, "0")}.jpg`;
  }, [bg]);

  const closing = phase === "closing";
  const isRow = origin.kind === "row";
  const radius = isRow ? 8 : (12 * origin.width) / 309; // the card's (or row's) own corner radius
  const dy = reduce ? 0 : 12;
  const t = (duration: number, delay = 0) => (reduce ? { duration: 0 } : { duration, delay, ease: EASE });
  const face = closing && closeRect ? closeRect : origin;
  const num = String(bg).padStart(2, "0");

  const close = () => {
    if (phase !== "open") return;
    const el = document.querySelector(`[data-card="${principle.id}"]`);
    const r = el?.getBoundingClientRect();
    setCloseRect(r ? { top: r.top, left: r.left, width: r.width, height: r.height } : origin);
    setPhase("closing");
  };

  // Esc closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <>
      {/* Expanding card: background art, darkening/blur layer, and a copy of the card text that fades out first. */}
      <motion.div
        className="fixed z-50 overflow-hidden"
        style={{ backgroundColor: edge }}
        initial={inset(origin, vp, radius)}
        animate={closing && closeRect ? inset(closeRect, vp, radius) : FULL}
        transition={closing ? t(0.5, 0.15) : t(0.6, 0.1)}
        onAnimationComplete={() => (closing ? onClosed() : setPhase("open"))}
      >
        {/* Base layer: the same image the card in the grid already shows (cached), so there is never a flash of flat colour. */}
        <img
          src={`/bg/bg-${num}.jpg`}
          srcSet={`/bg/bg-${num}.jpg 1x, /bg/bg-${num}@2x.jpg 2x, /bg/bg-${num}@3x.jpg 3x`}
          alt=""
          decoding="async"
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
        {/* Full-size art fades in over the base once it has loaded. */}
        <img
          ref={(el) => {
            if (el?.complete && el.naturalWidth) setHiRes(true);
          }}
          src={`/bg/bg-${num}@3x.jpg`}
          alt=""
          decoding="async"
          onLoad={() => setHiRes(true)}
          className="pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out"
          style={{ opacity: hiRes ? 1 : 0 }}
        />
        <motion.div
          className="absolute inset-0 bg-[rgba(30,30,30,0.32)] backdrop-blur-[80px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: closing ? 0 : 1 }}
          transition={closing ? t(0.5, 0.15) : t(0.6, 0.1)}
        />
        <motion.div
          className="@container absolute top-0 left-0"
          style={{ width: face.width, height: face.height }}
          initial={{ opacity: 1 }}
          animate={{ opacity: closing ? 1 : 0 }}
          transition={closing ? t(0.15, 0.5) : t(0.15)}
        >
          {isRow ? <RowFace principle={principle} tone={origin.alt ? "solid-alt" : "solid-plain"} /> : <CardFace principle={principle} bg={bg} withBg={false} fill />}
        </motion.div>
      </motion.div>

      {/* Title and content: fixed to the screen, so they never shift while the card is still growing. */}
      <div ref={scroller} className="fixed inset-0 z-[51] overflow-y-auto overscroll-contain" style={{ pointerEvents: phase === "open" ? "auto" : "none" }}>
        <motion.header
          className="absolute inset-x-0 top-0 z-10 flex items-center px-4 pt-[calc(1.5rem+env(safe-area-inset-top))] md:px-10"
          initial={{ opacity: 0, y: dy }}
          animate={closing ? { opacity: 0, y: dy } : { opacity: 1, y: 0 }}
          transition={closing ? t(0.2) : t(0.35, 0.5)}
        >
          <button type="button" onClick={close} aria-label="Back to all principles" className="cursor-pointer text-background">
            <BackArrow className="block h-auto w-[133px]" />
          </button>
        </motion.header>

        <motion.div
          className="mx-auto flex w-full max-w-[1040px] flex-col gap-16 px-4 pt-[calc(6.5rem+env(safe-area-inset-top))] pb-[calc(5rem+env(safe-area-inset-bottom))] md:gap-20 md:px-10 md:pt-[120px] lg:px-0"
          initial={{ opacity: 0, y: dy }}
          animate={closing ? { opacity: 0, y: dy } : { opacity: 1, y: 0 }}
          transition={closing ? t(0.2) : t(0.35, 1.15)}
        >
          <div className="flex flex-col gap-1">
            <h1 className="pt-2 font-serif text-[40px] leading-[1.2] font-normal text-primary md:text-[60px]">{principle.name}</h1>
            {principle.aka.length > 0 && <p className="text-[16px] leading-[1.4] font-semibold text-background">A.K.A. {principle.aka.join(", ")}</p>}
            <p className="max-w-[463px] pt-3 text-[16px] leading-[1.28] text-white">{principle.description.split(" *")[0]}</p>
          </div>

          {principle.examples && principle.examples.length > 0 && (
            <section className="flex flex-col gap-6" aria-labelledby="in-the-wild">
              <h2 id="in-the-wild" className="font-serif text-[24px] leading-[1.2] font-normal text-primary md:text-[30px]">
                IN THE WILD
              </h2>
              <ul className="grid gap-4 md:grid-cols-2">
                {principle.examples.map((e) => (
                  <li key={e.url + e.site} className="flex">
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center gap-5 rounded-[12px] bg-white/12 p-5 text-white transition-colors duration-200 hover:bg-white/20 focus-visible:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <BrandLogo domain={e.domain} name={e.site} />
                      <span className="flex flex-col gap-1">
                        <span className="text-[16px] leading-[1.28] font-semibold text-primary">{e.site}</span>
                        <span className="text-[16px] leading-[1.4]">{e.description}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="flex flex-col gap-6" aria-labelledby="examples">
            <h2 id="examples" className="font-serif text-[20px] leading-[1.2] font-normal text-primary md:text-[24px]">
              EXAMPLES
            </h2>
            <div className="grid gap-8 md:grid-cols-2 md:gap-4">
              <Column label="DARK PATTERN" tone="dark" text={principle.darkPatternExample} mockup={mockups[principle.id]?.dark} />
              <Column label="GOOD NUDGE" tone="good" text={principle.healthyExample} mockup={mockups[principle.id]?.good} />
            </div>
          </section>

          <RatingPicker key={principle.id} rating={principle.darkPatternRating} reason={principle.darkPatternReason} />
        </motion.div>

      </div>

    </>
  );
}

// One column of the open card: heading, example illustration, example text.
function Column({ label, tone, text, mockup: Mockup }: { label: string; tone: "dark" | "good"; text: string; mockup?: React.ComponentType }) {
  const dark = tone === "dark";
  return (
    <div className="flex flex-col gap-2">
      <h3 className={"font-serif text-[32px] leading-[1.2] font-normal md:text-[48px] " + (dark ? "text-foreground" : "text-white")}>{label}</h3>
      <div
        className={
          "flex flex-1 flex-col items-center gap-10 border-t-10 px-8 pt-10 pb-8 " +
          (dark ? "border-foreground bg-foreground/16" : "border-white bg-white/8")
        }
      >
        <div className="flex h-[320px] w-[300px] max-w-full items-center justify-center overflow-hidden rounded-[12px]">{Mockup ? <Mockup /> : <div className="size-full rounded-[12px] bg-[#363636]" />}</div>
        <p className={"w-full text-[18px] leading-[1.4] " + (dark ? "text-white" : "text-foreground")}>{text}</p>
      </div>
    </div>
  );
}

// "How dark do you rate this example?" Pick 1 to 5; then we show our own score. Same score: "We agree!". Different: our box turns purple.
// Labels are placeholders for the Figma "Label" text.
const RATING_LABELS = ["Pushy", "Sneaky", "Misleading", "Manipulative", "Predatory"];
function RatingPicker({ rating, reason }: { rating: number; reason: string }) {
  const [pick, setPick] = useState<number | null>(null);
  const agree = pick === rating;
  const shown = pick === null ? null : agree ? pick : rating; // the box the tooltip hangs under
  return (
    <section className="flex flex-col gap-10" aria-labelledby="rate">
      <h2 id="rate" className="font-serif text-[20px] leading-[1.2] font-normal text-primary md:text-[24px]">
        HOW DARK DO YOU RATE THIS EXAMPLE?
      </h2>
      <div className="grid grid-cols-5 gap-2 md:gap-4" role="group" aria-labelledby="rate">
        {[1, 2, 3, 4, 5].map((n) => {
          const mine = pick === n;
          const ours = pick !== null && !agree && n === rating;
          return (
            <div key={n} className="relative">
              <button
                type="button"
                disabled={pick !== null}
                aria-pressed={mine}
                onClick={() => setPick(n)}
                className={
                  "flex w-full flex-col items-center justify-center gap-2 border p-2 py-6 text-center transition-colors duration-200 md:p-8 " +
                  (mine ? "border-white bg-white text-foreground" : ours ? "border-secondary bg-secondary text-white" : "border-white text-white enabled:cursor-pointer enabled:hover:bg-white/10")
                }
              >
                <span className="font-serif text-[36px] leading-[1.2] md:text-[60px]">{n}</span>
                <span className="text-[12px] leading-[1.28] md:text-[16px]">{RATING_LABELS[n - 1]}</span>
              </button>
              {shown === n && (
                <motion.div
                  role="status"
                  className="absolute top-full left-0 z-10 mt-3 w-[min(260px,70vw)] max-md:right-0 max-md:left-auto"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <TooltipArrow className="absolute -top-[12px] left-6 block h-[12px] w-[16px] text-foreground max-md:right-6 max-md:left-auto" />
                  <div className="rounded-[12px] bg-foreground p-3 shadow-[0_24px_40px_rgba(34,34,34,0.24)]">
                    <p className={"text-[14px] leading-[1.6] font-bold " + (agree ? "text-primary" : "text-white")}>{agree ? "We agree!" : `We scored ${rating}`}</p>
                    <p className="text-[14px] leading-[1.6] font-medium text-white">{reason}</p>
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
      <div className={pick === null ? "h-0" : "h-24"} aria-hidden />
    </section>
  );
}
