// TEMPORARY: reports whether the examples query works, without exposing any connection details. Remove once examples show.
export const dynamic = "force-dynamic";

export async function GET() {
  const name = process.env.STORAGE_URL ? "STORAGE_URL" : process.env.DATABASE_URL ? "DATABASE_URL" : null;
  const conn = (process.env.STORAGE_URL ?? process.env.DATABASE_URL)?.trim();
  if (!conn) return Response.json({ env: name, error: "no connection string" });
  const run = async (query: string) => {
    try {
      const res = await fetch(`https://${new URL(conn).hostname}/sql`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Neon-Connection-String": conn },
        body: JSON.stringify({ query, params: [] }),
        cache: "no-store",
      });
      const body = await res.json().catch(() => null);
      return { status: res.status, rows: body?.rows ?? null, message: body?.message ?? null };
    } catch (e) {
      return { error: String(e).slice(0, 200) };
    }
  };
  return Response.json({
    env: name,
    principles: await run("select count(*) from principles"),
    examples: await run("select count(*) from examples"),
    db: await run("select current_database() as db"),
  });
}
