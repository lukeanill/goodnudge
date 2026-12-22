"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WavesBackground } from "@lukeanill/ui/components/backgrounds/effects/waves";
import { principleSlug, type Principle } from "@/lib/content";
import { QUIZ_SETS, QUIZ_SECONDS } from "@/lib/quiz";
import { TestYourDesign } from "./test-your-design";
import { QuizPill } from "./quiz-pill";
import { ModelArt } from "./model-art";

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

      <div className="absolute top-4 right-4 z-10 flex items-center gap-3 max-sm:fixed max-sm:top-auto max-sm:right-0 max-sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-sm:left-0 max-sm:mx-auto max-sm:w-fit md:top-10 md:right-10 lg:right-[50px]">
        <QuizPill />
        <TestYourDesign />
      </div>

      <main className="mx-auto w-full max-w-[1280px] px-4 pt-[calc(6rem+env(safe-area-inset-top))] pb-40 sm:px-10 md:pt-[184px] lg:px-[160px]">
        {phase === "intro" && (
          <div className="flex flex-col items-start">
            <h1 className="flex flex-wrap gap-x-20 gap-y-6 pt-8 pb-12 font-serif text-[40px] leading-[1.2] font-normal text-[#fe5e1e] uppercase sm:text-[57px]">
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
            {/* Figma 104:4222: the seconds left in the darker orange over "secs left". Announced every 10 seconds, not every tick. */}
            <p className="flex flex-col gap-1 pb-10 font-serif text-[40px] leading-[1.2] uppercase sm:text-[57px]">
              <span className="text-[#b73b0a] tabular-nums">{left}</span>
              <span className="text-primary-foreground">secs left</span>
              <span className="sr-only" aria-live="polite">
                {left % 10 === 0 ? `${left} seconds left` : ""}
              </span>
            </p>
            <section aria-labelledby="quiz-q" className="flex w-full flex-col gap-6 rounded-[12px] bg-[#ffffffcc] px-4 py-6 sm:px-6 sm:py-8">
              <p className="sr-only">
                Question {picks.length + 1} of {QUIZ.length}
              </p>
              <h2
                id="quiz-q"
                ref={heading}
                tabIndex={-1}
                className="px-2 font-serif text-[26px] leading-[1.4] font-normal text-[#fe5e1e] uppercase outline-none sm:text-[37px]"
              >
                {q.text}
              </h2>
              <div className="flex flex-wrap gap-3" role="group" aria-labelledby="quiz-q">
                {q.options.map((o, i) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => answer(i)}
                    className="cursor-pointer rounded-full bg-secondary bg-[linear-gradient(#f6f4f41f,#f6f4f41f)] px-6 py-4 font-serif text-[18px] leading-none text-[#f6f4f4f5] uppercase transition-colors duration-200 hover:bg-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:text-[23px]"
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
            <div className="flex w-full items-start justify-between gap-6">
              <h1 ref={heading} tabIndex={-1} className="flex flex-col gap-1 pb-10 font-serif text-[40px] leading-[1.2] font-normal uppercase outline-none sm:text-[57px]">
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
                  <li key={x.text} className="flex flex-col gap-6 rounded-[12px] bg-[#ffffffcc] px-5 py-6">
                    <div className="flex flex-col text-[18px] leading-[1.4] font-[450] text-foreground">
                      <div className="flex items-center gap-3 py-[5px]">
                        <img src={right ? "/icons/quiz-check.svg" : "/icons/quiz-x.svg"} alt={right ? "Right:" : "Wrong:"} width={32} height={32} className="block size-8 shrink-0" />
                        <p>{x.text}</p>
                      </div>
                      <div className="flex flex-col gap-1 py-1">
                        {!right && <p>You said: {pick === null ? "no answer (time ran out)" : x.options[pick]}</p>}
                        <p>Correct answer: {x.options[x.answer]}</p>
                      </div>
                    </div>
                    {!right && (
                      <div className="grid gap-3 md:grid-cols-2">
                        {said && <QuizCard principle={said} bg={bgOf(said)} />}
                        {correct && <QuizCard principle={correct} bg={bgOf(correct)} />}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </main>

      {/* Figma 104:4192: a 39px bar along the bottom; the orange part is the time left. */}
      {phase === "playing" && (
        <div className="fixed inset-x-0 bottom-0 h-[39px] bg-[#f6f4f47a] max-sm:h-3" aria-hidden>
          <div className="h-full bg-primary-foreground transition-[width] duration-300 ease-linear" style={{ width: `${(left / QUIZ_SECONDS) * 100}%` }} />
        </div>
      )}
    </div>
  );
}

// A principle card on the results (Figma 104:4157, 454 x 279): the card art, category top right, the illustration top left,
// name and description at the bottom. Opens that principle's card on the home page in a new tab, so the results stay open.
function QuizCard({ principle, bg }: { principle: Principle; bg: number }) {
  const num = String(bg).padStart(2, "0");
  const shadow = "[text-shadow:0_1px_2px_rgba(0,0,0,0.16)]";
  return (
    <Link
      href={`/?principle=${principleSlug(principle.name)}`}
      target="_blank"
      rel="noopener"
      className="group relative flex min-h-[279px] flex-col justify-between overflow-clip rounded-[12px] bg-secondary p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
    >
      <img
        src={`/bg/bg-${num}.webp`}
        srcSet={`/bg/bg-${num}.webp 1x, /bg/bg-${num}@2x.webp 2x`}
        alt=""
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <p className="relative text-right text-[13px] leading-none font-medium tracking-[0.04em] text-primary opacity-50">{principle.category}</p>
      {principle.model ? (
        <ModelArt model={principle.model} id={principle.id} className="absolute top-8 left-8 block h-[88px] w-[94px]" />
      ) : principle.image ? (
        <img src={principle.image.src} alt="" width={principle.image.w} height={principle.image.h} className="pointer-events-none absolute top-8 left-8 h-[88px] w-[94px] object-contain" />
      ) : null}
      <div className="relative flex flex-col gap-1 pt-[88px]">
        <h3 className={"font-serif text-[23px] leading-[1.2] font-normal text-primary " + shadow}>
          {principle.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </h3>
        <p className={"text-[15px] leading-[1.4] font-[450] text-[#f9f6f8] " + shadow}>{principle.description.split(" *")[0]}</p>
      </div>
    </Link>
  );
}
