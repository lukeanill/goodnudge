import { getContent } from "@/lib/content";
import { principlesTxt } from "@/lib/guidance";

// Public, read-only. The principles index that /good-nudge.txt sends Claude to in Step 3 (each principle has its own page under /good-nudge-principles/).
// Plain text, and a separate short page, so web readers are less likely to summarize it.
export const revalidate = 60;

export async function GET() {
  return new Response(principlesTxt(await getContent()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
