// The 60-second quiz: one question per category. Each scenario is deliberately unlike the app's own examples
// (dark pattern, good nudge and In the Wild), so the quiz tests the idea, not memory of the cards.
// `options` are principle names exactly as in the content; `answer` is the index of the right one.
export type QuizQuestion = { category: string; text: string; options: [string, string, string]; answer: 0 | 1 | 2 };

export const QUIZ_SECONDS = 60;

export const QUIZ: QuizQuestion[] = [
  { category: "Pricing", text: "A recruiter opens with a 30k salary, and your counteroffer ends up close to it.", options: ["Mental Accounting", "Anchoring", "Decoy Effect"], answer: 1 },
  { category: "Choice", text: "A new phone comes with location sharing already switched on.", options: ["Default Effect", "Framing Effect", "Satisficing"], answer: 0 },
  { category: "Risk", text: "A gym warns: leave now and you'll give up your founder's rate forever.", options: ["Zero-Risk Bias", "Risk Aversion", "Loss Aversion"], answer: 2 },
  { category: "Social", text: "A restaurant keeps a queue outside even when tables are free.", options: ["Social Proof", "Authority Bias", "Reciprocity"], answer: 0 },
  { category: "Scarcity", text: "A bakery bakes just one tray of its famous croissants a day.", options: ["Urgency", "Exclusivity", "Scarcity Effect"], answer: 2 },
  { category: "Motivation", text: "A language app marks lesson 1 complete after the sign-up quiz.", options: ["IKEA Effect", "Endowed Progress Effect", "Goal-Gradient Effect"], answer: 1 },
  { category: "Perception", text: "A to-do app shows the one overdue task in red, with the rest in black.", options: ["Von Restorff Effect", "Peak-End Rule", "Priming"], answer: 0 },
  { category: "Trust", text: "A café grinds and brews every coffee in front of you, so it feels worth the price.", options: ["Confirmation Bias", "Ambiguity Effect", "Labor Illusion"], answer: 2 },
];
