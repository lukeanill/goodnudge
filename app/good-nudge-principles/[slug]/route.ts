import { getContent } from "@/lib/content";
import { principleTxt } from "@/lib/guidance";

// Public, read-only. One principle per page (/good-nudge-principles/anchoring.txt), small enough for web readers to keep whole.
export const revalidate = 60;

export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const text = principleTxt(await getContent(), slug.replace(/\.txt$/, ""));
  if (!text) return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
