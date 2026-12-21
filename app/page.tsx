import { getContent } from "@/lib/content";
import { PrinciplesBrowser } from "@/components/principles-browser";

// Rebuild the page at most once a minute, so changes in the database (principles, examples) show without a redeploy.
export const revalidate = 60;

export default async function Home() {
  const { tagline, categories, principles } = await getContent();
  return <PrinciplesBrowser tagline={tagline} categories={categories} principles={principles} />;
}
