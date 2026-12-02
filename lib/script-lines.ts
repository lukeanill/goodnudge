// The scripted lines Claude must say word for word. One source, used by both the starter prompt (the designer pastes it, so Claude
// gets the exact words with no quoting limit) and the guidance page (/good-nudge.txt). Web readers often only give Claude a paraphrase
// of a linked page, so the wording that has to be exact must travel in the prompt itself.
export const SCRIPT = {
  step1Open: `Let’s start with your idea. What are you changing, and why?

Something like: “Pre-select the most popular size on the product page, because people hesitate over which size to pick.” Rough is fine. I’ll ask if I need more.`,
  askWhat: "What exactly will people see on screen? The actual words or element help.",
  askWhy: "Why are you making this change? What problem or goal is behind it?",
  askReal: "Quick check: is the [timer / stock count / badge] real, or fixed?",
  confirm: "Got it. So you’re changing [X] because [Y]. Sound right?",
  confirmNoWhy: "Got it. So you’re changing [X]. Sound right?",
  step2Ask:
    "Now can I see the designs? Screenshots, a Figma link, or a quick description all work. If you’ve got a control and a test version, send both.",
  figmaFail: "I can’t open that link. Could you drop in screenshots instead?",
  noDesigns: "No problem. Describe what’s on the screen and I’ll review that. It’ll be a bit less precise than reviewing the real thing.",
  offTopic: "I can only help with testing a behavioral design idea here.",
} as const;
