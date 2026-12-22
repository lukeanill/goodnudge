import Link from "next/link";

// "60 second quiz" pill, beside Test your design (Figma 101:3707): light/lg glass with the darker orange text.
export function QuizPill() {
  return (
    <Link
      href="/quiz"
      className="pointer-events-auto inline-flex h-11 items-center justify-center rounded-full bg-[#f6f4f47a] px-3 font-serif text-[15px] leading-none whitespace-nowrap text-[#db4206] uppercase backdrop-blur-[2px] transition-colors duration-200 hover:bg-[#f6f4f4b3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground max-sm:shadow-[0_8px_24px_rgba(129,41,97,0.16)]"
    >
      60 second quiz
    </Link>
  );
}
