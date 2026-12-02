import { SCRIPT } from "./script-lines";

// What the designer copies from the "Test your design" drawer. The linked page holds the rules, the review and the principles, but web readers
// often hand Claude only a paraphrase of a link, so the lines Claude must say word for word are in the prompt itself, where they can't be reworded.
export const GUIDANCE_URL = "https://goodnudge.lukeai.space/good-nudge.txt";

export const STARTER_PROMPT = `Follow the instructions at: ${GUIDANCE_URL} to help evaluate a design change.

If you can't open the link, tell me and stop. Don't start without the instructions.

Say these lines word for word, with the brackets filled in my words. They are the only things you say before the review.

Start:
${SCRIPT.step1Open}

If it's unclear what changes: ${SCRIPT.askWhat}
If it's unclear why: ${SCRIPT.askWhy}
If it hinges on whether something is real: ${SCRIPT.askReal}
When all is clear: ${SCRIPT.confirm}

After I confirm: ${SCRIPT.step2Ask}
If you can't open a Figma link: ${SCRIPT.figmaFail}
If I have no designs: ${SCRIPT.noDesigns}
If I ask for something else: ${SCRIPT.offTopic}`;
