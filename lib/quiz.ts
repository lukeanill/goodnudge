// The 60-second quiz: four sets of eight questions, one per category in each set. A retry moves to the next set, so the
// questions are new each time (until all four have been played). Each scenario is deliberately unlike the app's own examples
// (dark pattern, good nudge and In the Wild), so the quiz tests the idea, not memory of the cards. No £ signs: Intan has no £.
// `options` are principle names exactly as in the content; `answer` is the index of the right one.
export type QuizQuestion = { category: string; text: string; options: [string, string, string]; answer: 0 | 1 | 2 };

export const QUIZ_SECONDS = 60;

export const QUIZ_SETS: QuizQuestion[][] = [
  [
    { category: "Pricing", text: "A recruiter opens with a 30k salary, and your counteroffer ends up close to it.", options: ["Mental Accounting", "Anchoring", "Decoy Effect"], answer: 1 },
    { category: "Choice", text: "A new phone comes with location sharing already switched on.", options: ["Default Effect", "Framing Effect", "Satisficing"], answer: 0 },
    { category: "Risk", text: "A gym warns: leave now and you'll give up your founder's rate forever.", options: ["Zero-Risk Bias", "Risk Aversion", "Loss Aversion"], answer: 2 },
    { category: "Social", text: "A restaurant keeps a queue outside even when tables are free.", options: ["Social Proof", "Authority Bias", "Reciprocity"], answer: 0 },
    { category: "Scarcity", text: "A bakery bakes just one tray of its famous croissants a day.", options: ["Urgency", "Exclusivity", "Scarcity Effect"], answer: 2 },
    { category: "Motivation", text: "A language app marks lesson 1 complete after the sign-up quiz.", options: ["IKEA Effect", "Endowed Progress Effect", "Goal-Gradient Effect"], answer: 1 },
    { category: "Perception", text: "A to-do app shows the one overdue task in red, with the rest in black.", options: ["Von Restorff Effect", "Peak-End Rule", "Priming"], answer: 0 },
    { category: "Trust", text: "A café grinds and brews every coffee in front of you, so it feels worth the price.", options: ["Confirmation Bias", "Ambiguity Effect", "Labor Illusion"], answer: 2 },
  ],
  [
    { category: "Pricing", text: "A magazine sells digital for $59, print for $125, and print plus digital for $125.", options: ["Decoy Effect", "Charm Pricing", "Pain of Paying"], answer: 0 },
    { category: "Choice", text: "A yoghurt pot says 95% fat-free instead of 5% fat.", options: ["Choice Architecture", "Framing Effect", "Cognitive Load"], answer: 1 },
    { category: "Risk", text: "You sit through a terrible film because you already paid for the ticket.", options: ["Sunk Cost Fallacy", "Endowment Effect", "Risk Aversion"], answer: 0 },
    { category: "Social", text: "A waiter brings a mint with the bill, and tips go up.", options: ["Liking / Similarity", "Commitment", "Reciprocity"], answer: 2 },
    { category: "Scarcity", text: "A conference ticket goes up in price at midnight tonight.", options: ["Exclusivity", "Urgency", "Scarcity Effect"], answer: 1 },
    { category: "Motivation", text: "Runners speed up once they can see the finish line.", options: ["Zeigarnik Effect", "IKEA Effect", "Goal-Gradient Effect"], answer: 2 },
    { category: "Perception", text: "A long check-up that ends gently is remembered as less painful than a shorter one.", options: ["Serial Position Effect", "Peak-End Rule", "Aesthetic-Usability Effect"], answer: 1 },
    { category: "Trust", text: "A fan of a brand reads its five-star reviews and skips the bad ones.", options: ["Labor Illusion", "Confirmation Bias", "Ambiguity Effect"], answer: 1 },
  ],
  [
    { category: "Pricing", text: "People spend more when they tap a card than when they hand over cash.", options: ["Mental Accounting", "Pain of Paying", "Partitioned Pricing"], answer: 1 },
    { category: "Choice", text: "A wine list has bottles at $15, $30 and $90, and most diners order the $30 one.", options: ["Compromise Effect", "Satisficing", "Framing Effect"], answer: 0 },
    { category: "Risk", text: "You won't sell your old bike for the price you'd happily pay for one like it.", options: ["Zero-Risk Bias", "Sunk Cost Fallacy", "Endowment Effect"], answer: 2 },
    { category: "Social", text: "A podcast guest is introduced as a Harvard professor, so listeners trust every claim.", options: ["Authority Bias", "Social Proof", "Reciprocity"], answer: 0 },
    { category: "Scarcity", text: "A bar has no sign outside, and you only hear about it from people who've been.", options: ["Urgency", "Scarcity Effect", "Exclusivity"], answer: 2 },
    { category: "Motivation", text: "A TV series ends every episode on a cliffhanger, so you keep thinking about it.", options: ["IKEA Effect", "Zeigarnik Effect", "Variable Rewards"], answer: 1 },
    { category: "Perception", text: "After a talk, people remember the first and last points best.", options: ["Serial Position Effect", "Priming", "Mere Exposure Effect"], answer: 0 },
    { category: "Trust", text: "Shoppers pick the phone plan with a fixed price over one that could be cheaper.", options: ["Confirmation Bias", "Ambiguity Effect", "Labor Illusion"], answer: 1 },
  ],
  [
    { category: "Pricing", text: "People take a free chocolate over a much better one that costs 15 cents.", options: ["Charm Pricing", "Price Relativity", "Zero-Price Effect"], answer: 2 },
    { category: "Choice", text: "A long sign-up form is split into short steps, and more people finish it.", options: ["Choice Overload", "Cognitive Load", "Default Effect"], answer: 1 },
    { category: "Risk", text: "Most people take a sure $50 over a coin flip for $100.", options: ["Sunk Cost Fallacy", "Risk Aversion", "Endowment Effect"], answer: 1 },
    { category: "Social", text: "Neighbours who put a small sticker in their window later agree to a big garden sign.", options: ["Authority Bias", "Liking / Similarity", "Commitment"], answer: 2 },
    { category: "Scarcity", text: "A wedding venue's calendar shows just two free Saturdays next year.", options: ["Urgency", "Scarcity Effect", "Exclusivity"], answer: 1 },
    { category: "Motivation", text: "You keep refreshing your inbox in case something exciting has arrived.", options: ["Hyperbolic Discounting", "Variable Rewards", "Goal-Gradient Effect"], answer: 1 },
    { category: "Perception", text: "A new neighbour seems a little nicer each week, just from seeing them around.", options: ["Priming", "Mere Exposure Effect", "Peak-End Rule"], answer: 1 },
    { category: "Trust", text: "A tailor shows you the sketches and fittings behind a suit, so the price feels fair.", options: ["Ambiguity Effect", "Confirmation Bias", "Labor Illusion"], answer: 2 },
  ],
];
