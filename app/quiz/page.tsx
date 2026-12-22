import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { Quiz } from "@/components/quiz";

export const metadata: Metadata = {
  title: "60 second quiz · Good Nudge",
  description: "Eight everyday examples, one from each category. Name the principle behind each one in 60 seconds.",
};

export const revalidate = 60;

export default async function QuizPage() {
  const { principles } = await getContent();
  return <Quiz principles={principles} />;
}
