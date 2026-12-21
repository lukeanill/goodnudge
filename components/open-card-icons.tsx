// Vector assets copied from the Figma open-card frame (back arrow, rating icons, tooltip arrow).
// Colours come from the theme through currentColor.

export function BackArrow({ className }: { className?: string }) {
  // Figma "Arrow 1" (83:2351), flipped to point left.
  return (
    <svg className={className} viewBox="0 0 12.5459 22.0919" fill="currentColor" aria-hidden>
      <path transform="rotate(180 6.27 11.046)" d="M10.0459 11.0459V12.5459H11.0459V11.0459V9.54594H10.0459V11.0459ZM12.1066 12.1066C12.6924 11.5208 12.6924 10.5711 12.1066 9.98528L2.56066 0.439341C1.97487 -0.146446 1.02513 -0.146446 0.439341 0.439341C-0.146446 1.02513 -0.146446 1.97487 0.439341 2.56066L8.92462 11.0459L0.439341 19.5312C-0.146446 20.117 -0.146446 21.0668 0.439341 21.6525C1.02513 22.2383 1.97487 22.2383 2.56066 21.6525L12.1066 12.1066Z" />
    </svg>
  );
}

// Figma "CaretDown" (24px). Down = the description is closed, up = open. Rotates about the triangle's own centre; the extra 1.5px lift is
// where Figma puts the flipped (open) caret. Colour comes from currentColor, so it follows the title (pink closed, white open).
export function Caret({ open, className }: { open: boolean; className?: string }) {
  return (
    <svg
      className={"block size-6 shrink-0 origin-[50%_40.625%] transition-transform duration-300 ease-[cubic-bezier(0.8,0,0.2,1)] " + (open ? "-translate-y-[1.5px] rotate-180 " : "") + (className ?? "")}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.1934 5.71313C20.1367 5.57607 20.0406 5.45892 19.9172 5.37648C19.7939 5.29405 19.6489 5.25003 19.5006 5.25H4.50059C4.35217 5.24988 4.20705 5.29381 4.0836 5.37621C3.96016 5.45861 3.86394 5.57579 3.80712 5.71291C3.75031 5.85002 3.73546 6.00092 3.76444 6.14648C3.79343 6.29204 3.86496 6.42573 3.96997 6.53063L11.47 14.0306C11.5396 14.1004 11.6223 14.1557 11.7134 14.1934C11.8044 14.2312 11.902 14.2506 12.0006 14.2506C12.0992 14.2506 12.1967 14.2312 12.2878 14.1934C12.3788 14.1557 12.4616 14.1004 12.5312 14.0306L20.0312 6.53063C20.1361 6.42568 20.2074 6.29199 20.2363 6.14648C20.2652 6.00096 20.2503 5.85015 20.1934 5.71313Z" />
    </svg>
  );
}

export function TooltipArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 12" fill="currentColor" aria-hidden>
      <path d="M8 0L16 12H0L8 0Z" />
    </svg>
  );
}

// Rating 1 to 5 as five icons: filled = counts toward the rating, dashed = does not.
export function RatingIcons({ rating }: { rating: number }) {
  return (
    <div className="flex h-[14px] items-center gap-[2px] text-secondary" role="img" aria-label={`Rating ${rating} of 5`}>
      {[1, 2, 3, 4, 5].map((n) =>
        n <= rating ? (
          <svg key={n} width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
            <path d="M7 0C5.61553 0 4.26216 0.410543 3.11101 1.17971C1.95987 1.94888 1.06266 3.04213 0.532846 4.32122C0.00303299 5.6003 -0.13559 7.00776 0.134506 8.36563C0.404603 9.7235 1.07129 10.9708 2.05026 11.9497C3.02922 12.9287 4.2765 13.5954 5.63437 13.8655C6.99224 14.1356 8.3997 13.997 9.67879 13.4672C10.9579 12.9373 12.0511 12.0401 12.8203 10.889C13.5895 9.73785 14 8.38447 14 7C13.998 5.14409 13.2599 3.36475 11.9476 2.05242C10.6353 0.740087 8.85592 0.00195988 7 0ZM6.46154 3.76923C6.46154 3.62642 6.51827 3.48946 6.61925 3.38848C6.72023 3.2875 6.85719 3.23077 7 3.23077C7.14281 3.23077 7.27977 3.2875 7.38075 3.38848C7.48173 3.48946 7.53846 3.62642 7.53846 3.76923V7.53846C7.53846 7.68127 7.48173 7.81823 7.38075 7.91921C7.27977 8.02019 7.14281 8.07692 7 8.07692C6.85719 8.07692 6.72023 8.02019 6.61925 7.91921C6.51827 7.81823 6.46154 7.68127 6.46154 7.53846V3.76923ZM7 10.7692C6.84026 10.7692 6.6841 10.7219 6.55127 10.6331C6.41845 10.5444 6.31492 10.4182 6.25379 10.2706C6.19266 10.123 6.17666 9.96064 6.20783 9.80396C6.23899 9.64729 6.31592 9.50337 6.42888 9.39041C6.54183 9.27745 6.68575 9.20053 6.84243 9.16936C6.99911 9.1382 7.16151 9.15419 7.30909 9.21533C7.45668 9.27646 7.58282 9.37998 7.67157 9.51281C7.76032 9.64563 7.80769 9.80179 7.80769 9.96154C7.80769 10.1757 7.7226 10.3812 7.57113 10.5327C7.41965 10.6841 7.21422 10.7692 7 10.7692Z" />
          </svg>
        ) : (
          <svg key={n} width="13.5189" height="14" viewBox="0 0 13.5189 14" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5.13556 0.707357C6.20052 0.430881 7.31842 0.430881 8.38338 0.707357M0.500126 5.26108C0.793349 4.20082 1.35229 3.23293 2.12404 2.44901M2.12404 11.5517C1.35209 10.7674 0.793138 9.79903 0.500126 8.73829M8.38338 13.2926C7.31842 13.5691 6.20052 13.5691 5.13556 13.2926M13.0188 8.73895C12.7256 9.7992 12.1667 10.7671 11.3949 11.551M11.3949 2.44835C12.1669 3.23265 12.7258 4.20103 13.0188 5.26177" />
          </svg>
        ),
      )}
    </div>
  );
}
