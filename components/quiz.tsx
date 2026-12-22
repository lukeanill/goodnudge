"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WavesBackground } from "@lukeanill/ui/components/backgrounds/effects/waves";
import { principleSlug, type Principle } from "@/lib/content";
import { QUIZ_SETS, QUIZ_SECONDS } from "@/lib/quiz";
import { TestYourDesign } from "./test-your-design";
import { QuizPill } from "./quiz-pill";
import { ModelArt } from "./model-art";
import { Logo } from "./logo";

const BG_COUNT = 15; // same card backgrounds, in the same order, as the home page
type Phase = "intro" | "playing" | "done";

// The 60 second quiz (Figma 104:4233): a start screen, then one question at a time against a 60 second clock, then the score
// with every question marked. Running out of time ends the quiz; unanswered questions count as wrong.
export function Quiz({ principles }: { principles: Principle[] }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [picks, setPicks] = useState<(number | null)[]>([]);
  const [left, setLeft] = useState(QUIZ_SECONDS);
  const ends = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);

  // Which set of questions: a random one the first time, then the next set on each retry.
  const [set, setSet] = useState(0);
  const played = useRef(false);
  const QUIZ = QUIZ_SETS[set];

  const start = () => {
    setSet(played.current ? (set + 1) % QUIZ_SETS.length : Math.floor(Math.random() * QUIZ_SETS.length));
    played.current = true;
    ends.current = Date.now() + QUIZ_SECONDS * 1000;
    setPicks([]);
    setLeft(QUIZ_SECONDS);
    setPhase("playing");
  };

  // The clock: counted from the end time, so it stays right if the tab is in the background.
  useEffect(() => {
    if (phase !== "playing") return;
    const tick = () => {
      const s = Math.max(0, Math.ceil((ends.current - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) setPhase("done");
    };
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [phase]);

  // Move focus to each new screen's heading, so keyboard and screen reader users follow along.
  const step = phase === "playing" ? picks.length : -1;
  useEffect(() => {
    if (phase !== "intro") heading.current?.focus();
  }, [phase, step]);

  const answer = (i: number) => {
    const next = [...picks, i];
    setPicks(next);
    if (next.length === QUIZ.length) setPhase("done");
  };

  const byName = (name: string) => principles.find((p) => p.name === name);
  const bgOf = (p: Principle) => (principles.indexOf(p) % BG_COUNT) + 1;
  const q = QUIZ[picks.length];
  const score = QUIZ.filter((x, i) => picks[i] === x.answer).length;

  return (
    <div className="relative isolate min-h-dvh overflow-x-clip">
      <WavesBackground useThemeColors lightMode={false} className="fixed! inset-0 -z-10" />

      {/* Figma 106:4255: the white logo, top left, back to the home page. */}
      <Link
        href="/"
        className="absolute top-6 left-4 z-10 block rounded-sm text-[#f9f6f8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground sm:left-10 md:top-[50px]"
      >
        <Logo className="block h-auto w-[170px] sm:w-[231.6px]" />
      </Link>

      <div className="absolute top-4 right-4 z-10 flex items-center gap-3 max-sm:fixed max-sm:top-auto max-sm:right-0 max-sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-sm:left-0 max-sm:mx-auto max-sm:w-fit md:top-10 md:right-10 lg:right-[50px]">
        <QuizPill />
        <TestYourDesign />
      </div>

      <main className="mx-auto w-full max-w-[1280px] px-4 pt-[calc(6rem+env(safe-area-inset-top))] pb-40 sm:px-10 md:pt-[168px] lg:px-[160px]">
        {phase === "intro" && (
          <div className="flex flex-col items-start">
            <h1 className="flex flex-wrap gap-x-20 gap-y-6 pb-16 font-serif text-[40px] leading-[1.2] font-normal text-[#fe5e1e] uppercase sm:text-[57px]">
              <span className="flex flex-col gap-1">
                <span>60</span>
                <span>seconds</span>
              </span>
              <span className="flex flex-col gap-1">
                <span>8</span>
                <span>questions</span>
              </span>
            </h1>
            <button
              type="button"
              onClick={start}
              className="cursor-pointer rounded-full bg-primary-foreground bg-[linear-gradient(#f6f4f41f,#f6f4f41f)] p-6 font-serif text-[40px] leading-none text-[#f6f4f4f5] uppercase transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground active:scale-[0.98] sm:text-[57px]"
            >
              Start
            </button>
          </div>
        )}

        {phase === "playing" && q && (
          <div className="flex flex-col items-start">
            {/* Figma 106:4254: "4 of 8" on the left, the seconds left on the right. Announced every 10 seconds, not every tick. */}
            <div className="flex w-full items-center justify-between gap-6 pb-10 font-serif text-[24px] leading-[1.2] whitespace-nowrap text-primary-foreground uppercase sm:text-[46px]">
              <p>
                {picks.length + 1} of {QUIZ.length}
              </p>
              <p className="flex gap-3 sm:gap-5">
                <span className="text-[#db4206] tabular-nums">{left}</span>
                <span>secs left</span>
                <span className="sr-only" aria-live="polite">
                  {left % 10 === 0 ? `${left} seconds left` : ""}
                </span>
              </p>
            </div>
            <section aria-labelledby="quiz-q" className="flex w-full flex-col gap-6 rounded-[12px] bg-[#ffffffcc] px-4 py-6 sm:px-6 sm:py-8">
              <h2
                id="quiz-q"
                ref={heading}
                tabIndex={-1}
                className="px-2 py-[5px] font-serif text-[26px] leading-[1.4] font-normal text-foreground uppercase outline-none sm:text-[37px]"
              >
                {q.text}
              </h2>
              <div className="flex flex-col gap-3 md:flex-row" role="group" aria-labelledby="quiz-q">
                {q.options.map((o, i) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => answer(i)}
                    className="flex-1 cursor-pointer rounded-full bg-primary-foreground bg-[linear-gradient(#1e1e1e14,#1e1e1e14)] px-6 py-4 font-serif text-[18px] leading-none whitespace-nowrap text-[#f9f6f8] uppercase transition-colors duration-200 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:text-[23px]"
                  >
                    {o}
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {phase === "done" && (
          <div className="flex flex-col items-start">
            {/* Figma 105:4234: the score on the left, Retry (an orange pill, Intan 37px) top right. Retry starts the clock again straight away. */}
            <div className="flex w-full items-start justify-between gap-6 md:pt-4">
              <h1 ref={heading} tabIndex={-1} className="flex flex-col gap-1 pb-10 font-serif text-[34px] leading-[1.2] font-normal uppercase outline-none sm:text-[46px]">
                <span className="text-primary-foreground">you scored</span>
                <span className="text-[#b73b0a]">
                  {score} of {QUIZ.length}
                </span>
              </h1>
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0 });
                  start();
                }}
                className="mt-px shrink-0 cursor-pointer rounded-full bg-primary-foreground bg-[linear-gradient(#f6f4f41f,#f6f4f41f)] px-5 py-4 font-serif text-[26px] leading-none text-[#f6f4f4f5] uppercase transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground active:scale-[0.98] sm:w-[176px] sm:p-6 sm:text-[37px]"
              >
                Retry
              </button>
            </div>
            <ol className="flex w-full flex-col gap-3">
              {QUIZ.map((x, i) => {
                const pick = picks[i] ?? null;
                const right = pick === x.answer;
                const correct = byName(x.options[x.answer]);
                const said = pick === null ? undefined : byName(x.options[pick]);
                return (
                  // Figma 104:4122: a green row when right, red when wrong (each with the dark/sm wash). Wrong rows show both cards.
                  <li
                    key={x.text}
                    className={
                      "flex flex-col gap-6 rounded-[12px] bg-[linear-gradient(#1e1e1e14,#1e1e1e14)] px-5 py-6 font-serif uppercase " +
                      (right ? "bg-[#00bc7d]" : "bg-[#ff2056]")
                    }
                  >
                    <div className="flex flex-col gap-4 leading-[1.4]">
                      <p className="text-[19px] text-[#f9f6f8]">{right ? "correct" : "incorrect"}</p>
                      <div className="flex flex-col gap-1 text-[19px] sm:text-[23px]">
                        <p className="text-[#f9f6f8]">{x.text}</p>
                        {right && <p className="text-[#1e1e1e52]">{x.options[x.answer]}</p>}
                      </div>
                    </div>
                    {!right && (
                      <div className="grid gap-x-3 gap-y-4 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                          <p className="py-1 text-[19px] leading-[1.4] text-[#1e1e1e52] sm:text-[23px]">your answer</p>
                          {said ? (
                            <QuizCard principle={said} bg={bgOf(said)} />
                          ) : (
                            <p className="flex min-h-[180px] flex-1 items-end rounded-[12px] bg-[#1e1e1e14] p-8 text-[23px] leading-[1.2] text-[#f9f6f8]">No answer: time ran out</p>
                          )}
                        </div>
                        <div className="flex flex-col gap-2">
                          <p className="py-1 text-[19px] leading-[1.4] text-[#1e1e1e52] sm:text-[23px]">correct answer</p>
                          {correct && <QuizCard principle={correct} bg={bgOf(correct)} />}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </main>

      {/* Figma 104:4192: a 39px bar along the bottom; the orange part is the time left. It shrinks smoothly with a CSS
          animation over the full 60 seconds (keyed to each start, so Retry restarts it), not in one-second steps. */}
      {phase === "playing" && (
        <div className="fixed inset-x-0 bottom-0 h-[39px] bg-[#f6f4f47a] max-sm:h-3" aria-hidden>
          <div
            key={ends.current}
            className="h-full origin-left bg-primary-foreground will-change-transform"
            style={{ animation: `quiz-bar ${QUIZ_SECONDS}s linear forwards` }}
          />
        </div>
      )}
    </div>
  );
}

// A principle card on the results (Figma 106:4339, 454 x 180): the card art, name and description bottom left, the
// illustration top right. Opens that principle's card on the home page in a new tab, so the results stay open.
function QuizCard({ principle, bg }: { principle: Principle; bg: number }) {
  const num = String(bg).padStart(2, "0");
  const shadow = "[text-shadow:0_1px_2px_rgba(0,0,0,0.16)]";
  return (
    <Link
      href={`/?principle=${principleSlug(principle.name)}`}
      target="_blank"
      rel="noopener"
      className="group relative flex min-h-[180px] flex-1 items-start gap-6 overflow-clip rounded-[12px] bg-secondary p-6 normal-case focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f9f6f8] sm:gap-10 sm:p-8"
    >
      <img
        src={`/bg/bg-${num}.webp`}
        srcSet={`/bg/bg-${num}.webp 1x, /bg/bg-${num}@2x.webp 2x`}
        alt=""
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="relative flex flex-1 flex-col justify-end gap-1 self-stretch">
        <h3 className={"font-serif text-[23px] leading-[1.2] font-normal text-primary uppercase " + shadow}>
          {principle.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </h3>
        <p className={"font-body text-[15px] leading-[1.4] font-[450] text-[#f9f6f8] " + shadow}>{principle.description.split(" *")[0]}</p>
      </div>
      {principle.model ? (
        <ModelArt model={principle.model} id={principle.id} className="relative block h-[88px] w-[94px] shrink-0" />
      ) : principle.image ? (
        <img src={principle.image.src} alt="" width={principle.image.w} height={principle.image.h} className="pointer-events-none relative h-[88px] w-[94px] shrink-0 object-contain" />
      ) : null}
    </Link>
  );
}
