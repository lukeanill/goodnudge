"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Principle } from "@/lib/content";
import { CardFace, type CardRect } from "./principle-card";
import { RowFace } from "./principle-row";
import { BackArrow, TooltipArrow } from "./open-card-icons";
import { mockups } from "./mockups";
import { BrandLogo } from "./brand-logo";
import { ModelArt } from "./model-art";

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

export function CardOverlay({
  principle,
  bg,
  origin,
  onClosed,
}: {
  principle: Principle;
  bg: number;
  origin: CardRect;
  onClosed: () => void;
}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("opening");
  const [vp] = useState<Vp>(() => ({
    w: window.innerWidth,
    h: window.innerHeight,
  }));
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
    img.src = `/bg/bg-${String(bg).padStart(2, "0")}.webp`;
  }, [bg]);

  const closing = phase === "closing";
  const isRow = origin.kind === "row";
  const radius = isRow ? 8 : (12 * origin.width) / 309; // the card's (or row's) own corner radius
  const dy = reduce ? 0 : 12;
  const t = (duration: number, delay = 0) =>
    reduce ? { duration: 0 } : { duration, delay, ease: EASE };
  const face = closing && closeRect ? closeRect : origin;
  const num = String(bg).padStart(2, "0");

  const close = () => {
    if (phase !== "open") return;
    const el = document.querySelector(`[data-card="${principle.id}"]`);
    const r = el?.getBoundingClientRect();
    setCloseRect(
      r
        ? { top: r.top, left: r.left, width: r.width, height: r.height }
        : origin,
    );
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
          src={`/bg/bg-${num}.webp`}
          srcSet={`/bg/bg-${num}.webp 1x, /bg/bg-${num}@2x.webp 2x, /bg/bg-${num}@3x.webp 3x`}
          alt=""
          decoding="async"
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
        {/* Full-size art fades in over the base once it has loaded. */}
        <img
          ref={(el) => {
            if (el?.complete && el.naturalWidth) setHiRes(true);
          }}
          src={`/bg/bg-${num}@3x.webp`}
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
          {isRow ? (
            <RowFace
              principle={principle}
              tone={origin.alt ? "solid-alt" : "solid-plain"}
            />
          ) : (
            <CardFace principle={principle} bg={bg} withBg={false} fill />
          )}
        </motion.div>
      </motion.div>

      {/* Title and content: fixed to the screen, so they never shift while the card is still growing. */}
      <div
        ref={scroller}
        className="fixed inset-0 z-[51] overflow-y-auto overscroll-contain"
        style={{ pointerEvents: phase === "open" ? "auto" : "none" }}
      >
        <motion.header
          className="absolute inset-x-0 top-0 z-10 flex items-center px-4 pt-[calc(1.5rem+env(safe-area-inset-top))] md:px-12 md:pt-8"
          initial={{ opacity: 0, y: dy }}
          animate={closing ? { opacity: 0, y: dy } : { opacity: 1, y: 0 }}
          transition={closing ? t(0.2) : t(0.35, 0.5)}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Back to all principles"
            className="flex h-12 cursor-pointer items-center gap-[18px] px-0.5 text-[#f9f6f8]"
          >
            {/* Figma 83:2350: a chevron and BACK in Intan 24. */}
            <BackArrow className="block h-[22px] w-[12.5px] shrink-0" />
            <span aria-hidden className="pt-1 font-serif text-[24px] leading-none uppercase">Back</span>
          </button>
        </motion.header>

        {/* Figma OPEN (83:2293): the content column starts 136px down (24px under the 112px top bar), 1040px wide. */}
        <motion.div
          className="mx-auto flex w-full max-w-[1040px] flex-col gap-16 px-4 pt-[calc(6.5rem+env(safe-area-inset-top))] pb-[calc(5rem+env(safe-area-inset-bottom))] md:gap-24 md:px-10 md:pt-[136px] md:pb-[120px] lg:px-0"
          initial={{ opacity: 0, y: dy }}
          animate={closing ? { opacity: 0, y: dy } : { opacity: 1, y: 0 }}
          transition={closing ? t(0.2) : t(0.35, 1.15)}
        >
          <div className="flex flex-col-reverse items-start gap-4 md:flex-row md:justify-between md:gap-6">
            <div className="flex min-w-0 flex-col gap-1 pt-2">
              <h1 className="font-serif text-[40px] leading-[1.2] font-normal text-primary md:text-[60px]">
                {principle.name}
              </h1>
              {principle.aka.length > 0 && (
                <p className="text-[16px] leading-[1.4] font-semibold text-white">
                  A.K.A. {principle.aka.join(", ")}
                </p>
              )}
              <p className="max-w-[463px] pt-3 text-[16px] leading-[1.28] font-[450] text-white">
                {principle.description.split(" *")[0]}
              </p>
            </div>
            <TitleArt principle={principle} />
          </div>

          {principle.examples && principle.examples.length > 0 && (
            <section
              className="flex flex-col gap-6"
              aria-labelledby="in-the-wild"
            >
              <h2 id="in-the-wild" className={HEADING}>
                IN THE WILD
              </h2>
              <ul className="grid gap-4 md:grid-cols-2">
                {principle.examples.map((e) => (
                  <li key={e.url + e.site} className="flex">
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center gap-6 rounded-[12px] bg-[#f6f4f4]/12 p-4 text-white transition-colors duration-200 hover:bg-[#f6f4f4]/20 focus-visible:bg-[#f6f4f4]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <BrandLogo domain={e.domain} name={e.site} />
                      <span className="flex min-w-0 flex-1 flex-col gap-1 text-[14px] leading-[1.28]">
                        <span className="font-semibold text-background">
                          {e.site}
                        </span>
                        <span className="font-medium">{e.description}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <Example
            id="dark-example"
            label="DARK PATTERN EXAMPLE"
            tone="dark"
            text={principle.darkPatternExample}
            mockup={mockups[principle.id]?.dark}
          />

          <RatingPicker
            key={principle.id}
            rating={principle.darkPatternRating}
            reason={principle.darkPatternReason}
          />

          <Example
            id="good-example"
            label="GOOD NUDGE EXAMPLE"
            tone="good"
            text={principle.healthyExample}
            mockup={mockups[principle.id]?.good}
          />
        </motion.div>
      </div>
    </>
  );
}

// Section headings (Figma sec/reg/h4): Intan 36px, white. Figma sets each in a 58px-tall row, so the text sits 7.5px lower than its top.
const HEADING =
  "font-serif text-[28px] leading-[1.2] font-normal text-white md:text-[36px]";

// The principle's illustration, top right of the title (Figma 92:3108: 124:116, as tall as the title block, 162px).
function TitleArt({ principle }: { principle: Principle }) {
  const slot = "block h-[104px] w-[111px] shrink-0 md:h-[162px] md:w-[173px]";
  if (principle.model)
    return (
      <ModelArt
        model={principle.model}
        id={principle.id}
        live
        rest="top"
        className={slot}
      />
    );
  if (!principle.image) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={principle.image.src}
      alt=""
      width={principle.image.w}
      height={principle.image.h}
      className={"pointer-events-none object-contain " + slot}
    />
  );
}

// Dark pattern / good nudge example (Figma 92:2971, 92:3080): heading, then a full-width panel with a 10px top bar,
// the mockup on the left and the example in Intan 30px on the right.
function Example({
  id,
  label,
  tone,
  text,
  mockup: Mockup,
}: {
  id: string;
  label: string;
  tone: "dark" | "good";
  text: string;
  mockup?: React.ComponentType;
}) {
  const dark = tone === "dark";
  return (
    <section className="flex flex-col gap-4" aria-labelledby={id}>
      <div className="flex min-h-[58px] items-center">
        <h2 id={id} className={HEADING}>
          {label}
        </h2>
      </div>
      {/* The rounded panel clips the straight 10px bar. Figma's stroke sits inside the 40px top padding, hence pt 30. */}
      <div className="overflow-hidden rounded-[16px]">
        <div
          className={
            "border-t-10 px-6 pt-[30px] pb-8 md:px-8 " +
            (dark
              ? "border-foreground bg-[#1e1e1e]/16"
              : "border-white bg-[#f6f4f4]/12")
          }
        >
          <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10 md:pr-10">
            <div className="shrink-0 md:px-20 md:py-10">
              <MockupSlot mockup={Mockup} />
            </div>
            <p className="min-w-0 flex-1 font-serif text-[24px] leading-[1.2] text-white md:text-[30px]">
              {text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// "How dark do you rate this example?" (Figma 83:2208 default, 83:2331 we differ, 83:2409 we agree).
// Pick 1 to 5. Your pick turns white; if our score differs, our box turns orange (primary-foreground under a 32% dark layer)
// and the tooltip says "We scored N". If they match, your box turns pink and the tooltip says "We agree!".
const RATING_LABELS = [
  "Pushy",
  "Sneaky",
  "Misleading",
  "Manipulative",
  "Predatory",
];
function RatingPicker({ rating, reason }: { rating: number; reason: string }) {
  const [pick, setPick] = useState<number | null>(null);
  const agree = pick === rating;
  const shown = pick === null ? null : agree ? pick : rating; // the box the tooltip hangs under
  return (
    <section className="flex flex-col gap-10" aria-labelledby="rate">
      <h2 id="rate" className={HEADING}>
        HOW DARK DO YOU RATE THIS EXAMPLE?
      </h2>
      <div
        className="grid grid-cols-5 gap-2 md:gap-4"
        role="group"
        aria-labelledby="rate"
      >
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
                  "flex w-full flex-col items-center justify-center gap-2 rounded-[8px] border px-1 py-6 text-center transition-colors duration-200 md:p-8 " +
                  (mine && agree
                    ? "border-transparent bg-secondary-foreground text-foreground"
                    : mine
                      ? "border-white bg-white text-foreground"
                      : ours
                        ? "border-transparent bg-[#1e1e1ecc] text-white"
                        : "border-white text-white enabled:cursor-pointer enabled:hover:bg-white/10")
                }
              >
                <span className="font-serif text-[36px] leading-[1.2] md:text-[60px]">
                  {n}
                </span>
                <span className="w-full text-[10px] leading-[1.28] font-[450] md:text-[16px]">
                  {RATING_LABELS[n - 1]}
                </span>
              </button>
              {shown === n && (
                // Figma Tooltip (83:2358): 8px left of the box and 8px up into it, arrow 16px in from the left.
                <motion.div
                  role="status"
                  className="absolute top-full left-[-8px] z-10 -mt-2 w-[min(260px,70vw)] drop-shadow-[40px_40px_40px_#2222223d] max-md:right-[-8px] max-md:left-auto"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <TooltipArrow className="block h-[12px] w-[16px] translate-x-4 text-foreground max-md:mr-4 max-md:ml-auto max-md:translate-x-0" />
                  <div className="flex flex-col gap-0.5 rounded-[12px] bg-foreground p-4 text-[14px] leading-[1.4]">
                    <p className="font-semibold text-background">
                      {agree ? "We agree!" : `We scored ${rating}`}
                    </p>
                    <p className="font-[450] text-white">{reason}</p>
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
      <div className={pick === null ? "h-0" : "h-20"} aria-hidden />
    </section>
  );
}

// Figma's 200 x 200 illustration slot. The mockups are drawn for a 300 x 320 box with space around the drawing, so scaling the box
// would leave the drawing small. Instead, measure the drawing itself and scale it until it is 200px tall (or 280px wide, whichever
// comes first), centred in the slot. Measured with the scale switched off, and again whenever the drawing resizes (e.g. when fonts load).
function MockupSlot({ mockup: Mockup }: { mockup?: React.ComponentType }) {
  const box = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<string | null>(null);
  useEffect(() => {
    const frame = box.current?.firstElementChild as HTMLElement | null;
    if (!frame) return;
    const measure = () => {
      const el = box.current;
      const kids = Array.from(frame.children);
      if (!el || !kids.length) return;
      const prev = el.style.transform;
      el.style.transform = "none"; // measure unscaled
      const o = el.getBoundingClientRect();
      const rs = kids.map((k) => k.getBoundingClientRect());
      el.style.transform = prev;
      const top = Math.min(...rs.map((r) => r.top)) - o.top;
      const left = Math.min(...rs.map((r) => r.left)) - o.left;
      const h = Math.max(...rs.map((r) => r.bottom)) - o.top - top;
      const w = Math.max(...rs.map((r) => r.right)) - o.left - left;
      if (!w || !h) return;
      const k = Math.min(200 / h, 280 / w);
      setFit(`translate(${100 - (left + w / 2) * k}px, ${100 - (top + h / 2) * k}px) scale(${k})`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    return () => ro.disconnect();
  }, []);
  if (!Mockup) return <div className="size-[200px] rounded-[12px] bg-[#363636]" />;
  return (
    <div className="relative size-[200px]">
      <div ref={box} className="absolute top-0 left-0 h-[320px] w-[300px] origin-top-left" style={{ transform: fit ?? undefined, visibility: fit ? "visible" : "hidden" }}>
        <Mockup />
      </div>
    </div>
  );
}
