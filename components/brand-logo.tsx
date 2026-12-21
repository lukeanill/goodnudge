"use client";

import { useState } from "react";

// A company's square brandmark for the "In the wild" boxes, from Brandfetch's Logo API.
// Brandfetch's terms say these images must be loaded from their CDN (hotlinked), not saved into the repo.
// theme/light asks for each brand's light version, made for dark backgrounds, so it sits on the coloured card.
// Order tried: the symbol as SVG (the bare brandmark), then the square app-style icon (Brandfetch only offers that as an image,
// not SVG), then our own lettermark. The lettermark is also what shows until a client ID is set.
// The client ID is public by design (Brandfetch says so). NEXT_PUBLIC_BRANDFETCH_CLIENT_ID overrides it if set.
const CLIENT_ID = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID || "1iduUFS78jOZ9ewBRDR";

export function BrandLogo({ domain, name }: { domain?: string; name: string }) {
  const sources =
    CLIENT_ID && domain
      ? [
          `https://cdn.brandfetch.io/domain/${domain}/theme/light/fallback/404/symbol.svg?c=${CLIENT_ID}`,
          `https://cdn.brandfetch.io/domain/${domain}/w/96/h/96/theme/light/fallback/404/icon.png?c=${CLIENT_ID}`,
        ]
      : [];
  const [i, setI] = useState(0);

  if (i >= sources.length) {
    return (
      <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-white/15 font-serif text-[24px] leading-none text-white">
        {name.trim().charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    // A plain img on purpose: the browser must fetch it straight from Brandfetch (with this site as the referrer), not through Next's image optimiser.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={sources[i]}
      src={sources[i]}
      alt=""
      width={48}
      height={48}
      loading="lazy"
      onError={() => setI((n) => n + 1)}
      className="size-12 shrink-0 object-contain"
    />
  );
}
