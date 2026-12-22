"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GlassLayer } from "@lukeanill/ui/components/liquid-glass";
import { Effect } from "@lukeanill/ui/components/animate-ui/primitives/effects/effect";
import { principleSlug, type Category, type Principle } from "@/lib/content";
import { Logo } from "./logo";
import { FilterTab } from "./filter-tab";
import { pickAnimated } from "@/lib/animated";
import { PrincipleCard, type CardRect } from "./principle-card";
import { PrincipleRow } from "./principle-row";
import { LayoutToggle, type Layout } from "./layout-toggle";
import { CardOverlay } from "./card-overlay";
import { Footer } from "./footer";
import { TestYourDesign } from "./test-your-design";
import { QuizPill } from "./quiz-pill";
import { TestYourDesignBlock } from "./test-your-design-block";
import { ControlLabel, ControlPill } from "./control-pill";

// Page-load reveal, in four steps: logo, tagline, (Test your design + tabs + toggle together), cards as one block. Each is the library's
// Effect (slide up + fade on the default spring, stiffness 200 / damping 20: the Storybook "Effect" story), STEP ms apart.
const STEP = 150;
const SLIDE = 24; // px each step travels; the story's default is 100, which is a lot for a logo
const reveal = (step: number, reduce: boolean | null) => ({
  slide: reduce ? false : { offset: SLIDE },
  fade: true,
  delay: 100 + step * STEP,
  ...(reduce ? { transition: { duration: 0 } } : {}),
});

const BG_COUNT = 15; // Figma bg-images set (98:3432), in order top left to bottom right; it repeats by card position.

export function PrinciplesBrowser({ tagline, categories, principles }: { tagline: string; categories: Category[]; principles: Principle[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [stuck, setStuck] = useState(false); // tabs are in the glass tray (layout)
  const [glass, setGlass] = useState(false); // the tray's glass is showing; fades in with the move, fades out before the move back
  const [flat, setFlat] = useState(false); // pills have dropped their border and inset shadow; leads stuck going in, trails it coming out
  const [layout, setLayout] = useState<Layout>("cards"); // always starts on cards
  const [open, setOpen] = useState<{ principle: Principle; bg: number; rect: CardRect } | null>(null);
  const [morphing, setMorphing] = useState(false); // layout animation is only on while the tabs morph into the tray; a filter change collapses the page height and would otherwise fling the pill in
  const [catsOpen, setCatsOpen] = useState(false); // phones: the category chips are open
  const [filtered, setFiltered] = useState(false); // true after the first filter change, so page load itself does not animate
  const reduce = useReducedMotion();

  const sentinel = useRef<HTMLDivElement>(null);

  // Always open at the top: the browser would otherwise restore the old scroll position on reload and back/forward, which lands
  // part-way down the page while the intro is still animating in.
  useLayoutEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  // No tab selected = everything. Cards keep category order as in the JSON.
  const visible = selected.length ? principles.filter((p) => selected.includes(p.category)) : principles;
  // 2 in every 6 cards get live 3D art, picked at random once per visit.
  const [seed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  const animated = useMemo(() => pickAnimated(visible.length, seed), [visible.length, seed]);
  const changeLayout = (l: Layout) => {
    if (l === layout) return;
    setFiltered(true);
    setLayout(l);
  };
  const toggle = (name: string) => {
    setFiltered(true);
    setSelected((s) => (s.includes(name) ? s.filter((n) => n !== name) : [...s, name]));
  };

  // Deep link: /?principle=anchoring opens that principle's card on load (growing from the middle of the screen).
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("principle");
    if (!slug) return;
    const i = principles.findIndex((p) => principleSlug(p.name) === slug);
    if (i < 0) return;
    const [w, h, cw, ch] = [window.innerWidth, window.innerHeight, 309, 388];
    setOpen({ principle: principles[i], bg: (i % BG_COUNT) + 1, rect: { top: (h - ch) / 2, left: (w - cw) / 2, width: cw, height: ch } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the address in step with the open card, so the page can be shared or linked: /?principle=anchoring
  const urlReady = useRef(false);
  useEffect(() => {
    if (!urlReady.current) {
      urlReady.current = true;
      return;
    }
    const url = new URL(window.location.href);
    if (open) url.searchParams.set("principle", principleSlug(open.principle.name));
    else url.searchParams.delete("principle");
    if (url.href !== window.location.href) window.history.replaceState(null, "", url.toString());
  }, [open]);

  // The tabs stick 24px from the top. Once they do, they move into a centred glass tray (no logo: it scrolls away).
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    // One continuous morph (about 400ms), not three stages. Layout animation has to be on in an earlier render than the change
    // it animates (or it sometimes just jumps), so everything starts at once and the tray state flips two frames later.
    //   Down: pills flatten + toggle fades now; tabs glide into the tray with the glass fading in as they go.
    //   Up:   glass fades now; tabs glide back; pills get their border/shadow back and the toggle returns as they land.
    const ARM = 35; // two frames
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
    const io = new IntersectionObserver(([e]) => {
      const toStuck = !e.isIntersecting;
      timers.splice(0).forEach(clearTimeout);
      setMorphing(true);
      if (toStuck) {
        setFlat(true);
        later(() => {
          setStuck(true);
          setGlass(true);
        }, ARM);
      } else {
        setGlass(false);
        later(() => setStuck(false), ARM);
        later(() => setFlat(false), ARM + 200);
      }
      later(() => setMorphing(false), ARM + 700);
    }, { threshold: 0, rootMargin: "-24px 0px 0px 0px" });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  // Quick start, soft landing: a lightly damped spring (settles in about 350ms) in place of the slow-in ease-in-out.
  const transition = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 36, mass: 0.9 };
  const cardVariants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: reduce ? { duration: 0 } : { duration: 0.35, ease: [0, 0, 0.35, 1] as const, delay: Math.min(i, 7) * 0.05 } }),
  };

  return (
    <div className="relative pt-[calc(2.5rem+env(safe-area-inset-top))] md:pt-24 lg:pt-[120px]">
      {/* Top right, 40px in from the edges (Figma). On phones it is a pill fixed 24px above the bottom edge, centred. */}
      <Effect
        {...reveal(2, reduce)}
        className="absolute top-4 right-4 max-sm:fixed max-sm:top-auto max-sm:right-0 max-sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-sm:left-0 max-sm:z-20 max-sm:mx-auto max-sm:w-fit md:top-10 md:right-10 lg:right-[50px]"
      >
        <div className="flex items-center gap-3">
          <QuizPill />
          <TestYourDesign />
        </div>
      </Effect>
      <header className="content flex flex-col items-start lg:pt-8">
        <Effect {...reveal(0, reduce)} className="w-full">
          <Logo className="block h-auto w-[507.892px] max-w-full text-primary-foreground min-[1280px]:w-[52.907%]" />
        </Effect>
        <Effect {...reveal(1, reduce)} className="mt-6 sm:mt-8">
          {/* Figma: Intan h4 (29px), the brand orange, two lines at 960 wide. */}
          <p className="font-serif text-[22px] leading-[1.2] font-normal text-[#fe5e1e] uppercase sm:text-[29px]">{tagline}</p>
        </Effect>
      </header>

      {/* "show as" row, 48px under the tagline (Figma 96:2708). Phones use the Categories row below instead. */}
      <Effect asChild {...reveal(2, reduce)}>
        <div role="group" aria-label="Show as" className="content mt-12 flex items-center gap-1 max-sm:hidden">
          <ControlLabel>show as</ControlLabel>
          {(["cards", "table"] as const).map((l) => (
            <ControlPill key={l} label={l} pressed={layout === l} onClick={() => changeLayout(l)} />
          ))}
        </div>
      </Effect>

      {/* Marks where the filter row rests: 4px under "show as" (phones: 40px under the tagline). */}
      <div ref={sentinel} aria-hidden className="pointer-events-none mt-[39px] h-px sm:mt-[3px]" />

      {/* Phones (Figma mobile): one row with a Categories button (an X while the chips are open) and the layout toggle; the chips open
          below as a scrolling row. It scrolls with the page (no fixed bar on phones). */}
      <Effect asChild {...reveal(2, reduce)}>
      <nav className="relative sm:hidden" aria-label="Filters">
        <div className={"relative flex h-10 items-center justify-between px-4"}>
          {catsOpen ? (
            <button
              type="button"
              aria-label="Close categories"
              aria-expanded
              onClick={() => setCatsOpen(false)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#f9f6f8] shadow-[-1px_-1px_4px_rgba(255,255,255,0.16),1px_1px_4px_rgba(129,41,97,0.12)]"
            >
              <img src="/icons/x.svg" alt="" width={24} height={24} className="block size-6" />
            </button>
          ) : (
            <button
              type="button"
              aria-expanded={false}
              onClick={() => setCatsOpen(true)}
              className="flex h-10 cursor-pointer items-center rounded-full bg-[color-mix(in_srgb,#f6f4f4_12%,var(--color-primary))] px-4 text-[16px] leading-none font-normal tracking-normal text-foreground shadow-[-1px_-1px_4px_rgba(255,255,255,0.16),1px_1px_4px_rgba(129,41,97,0.12)]"
            >
              Categories
              <img src="/icons/caret-down.svg" alt="" width={24} height={24} className="block size-6 shrink-0" />
            </button>
          )}
          <LayoutToggle layout={layout} onChange={changeLayout} size="phone-open" />
        </div>
        <AnimatePresence initial={false}>
          {catsOpen && (
            <motion.div
              key="chips"
              className="relative overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.25, ease: [0.2, 0, 0, 1] }}
            >
              <div className="tabs-scroll flex gap-2 overflow-x-auto p-4">
                {categories.map((c) => (
                  <FilterTab key={c.name} label={c.name} count={c.count} pressed={selected.includes(c.name)} onToggle={() => toggle(c.name)} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      </Effect>

      <Effect asChild {...reveal(2, reduce)}>
      <nav aria-label="Filters" className="content sticky top-6 z-10 flex h-8 items-start max-sm:hidden">
        <motion.div
          layout={morphing ? "position" : false}
          transition={transition}
          className={"relative flex max-w-full items-center " + (stuck ? "mx-auto -my-1 w-fit gap-1 rounded-full p-1" : "w-full gap-1")}
        >
          {(stuck || glass) && (
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: glass ? 1 : 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.18, ease: "easeOut" }}
            >
              {/* Tint is the Figma token light/xl (#f6f4f4 at 96%). */}
              <GlassLayer weight="heavy" tone="light" tint="rgba(246,244,244,0.96)" radius={22} />
            </motion.div>
          )}
          {/* "Filter by" fades out as the row heads for the tray and is taken out of the flow there, so the tray hugs the filters. */}
          <motion.div
            aria-hidden={flat}
            className={stuck ? "absolute top-1 left-1" : "relative shrink-0"}
            initial={false}
            animate={{ opacity: flat ? 0 : 1 }}
            transition={{ duration: reduce ? 0 : 0.15, ease: "easeOut" }}
          >
            <ControlLabel>Filter by</ControlLabel>
          </motion.div>
          <motion.div
            layout={morphing ? "position" : false}
            transition={transition}
            className={"tabs-scroll relative flex min-w-0 gap-1 max-[900px]:overflow-x-auto " + (stuck ? "drop-shadow-[0_8px_8px_rgba(68,68,68,0.06)]" : "")}
          >
            {categories.map((c) => (
              <ControlPill key={c.name} label={c.name} count={c.count} pressed={selected.includes(c.name)} onClick={() => toggle(c.name)} />
            ))}
          </motion.div>
        </motion.div>
      </nav>
      </Effect>

      {/* Keyed by the selection: a filter change re-mounts the grid and the cards rise in (first 8 staggered). */}
      <Effect {...reveal(3, reduce)}>
      <motion.main
        key={layout + "|" + selected.join("|")}
        className={"content " + (layout === "cards" ? "py-10 " : "py-8 ") + (catsOpen ? "max-sm:pt-[4.66px] " : "max-sm:pt-[40.66px] ") + (layout === "cards" ? "grid grid-cols-1 gap-2 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-1")}
      >
        {visible.flatMap((p, i) => [
          <motion.div
            key={p.id}
            custom={i}
            initial={filtered ? "hidden" : false}
            animate="show"
            variants={cardVariants}
            className={layout === "table" ? "overflow-hidden first:rounded-t-[8px] last:rounded-b-[8px]" : "h-full"}
          >
            {layout === "cards" ? (
              <PrincipleCard principle={p} bg={(i % BG_COUNT) + 1} priority={i < 4} animate={animated[i]} onOpen={(principle, bg, rect) => setOpen({ principle, bg, rect })} />
            ) : (
              <PrincipleRow principle={p} bg={(i % BG_COUNT) + 1} alt={i % 2 === 1} onOpen={(principle, bg, rect) => setOpen({ principle, bg, rect })} />
            )}
          </motion.div>,
          // Figma 90:2331: the Test your design block after the first three rows of cards (9; 8 where there are two columns), or after
          // the last card when a filter leaves fewer. Not in the table view.
          ...(layout === "cards" && i === Math.min(8, visible.length) - 1 ? [<TestYourDesignBlock key="tyd-2col" className="lg:hidden" />] : []),
          ...(layout === "cards" && i === Math.min(9, visible.length) - 1 ? [<TestYourDesignBlock key="tyd-3col" className="max-lg:hidden" />] : []),
        ])}
      </motion.main>
      </Effect>
      <Footer />
      {open && <CardOverlay key={open.principle.id} principle={open.principle} bg={open.bg} origin={open.rect} onClosed={() => setOpen(null)} />}
    </div>
  );
}
