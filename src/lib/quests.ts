// Daily practice quests — one small real-life rep per day.
//
// This is the everyday-life half of DBT: not "survive a crisis" but "use a
// skill in an ordinary Tuesday". Weighted away from Distress Tolerance on
// purpose — three of the four modules are about building a life, not
// surviving one.

export type Quest = {
  id: string;
  module: "mindfulness" | "emotion-regulation" | "interpersonal-effectiveness" | "distress-tolerance";
  title: string;
  detail: string;
};

export const QUESTS: Quest[] = [
  // ---- Mindfulness ----
  { id: "q-mf-1", module: "mindfulness", title: "Name three sounds", detail: "Stop wherever you are and name three things you can hear. That's a complete rep." },
  { id: "q-mf-2", module: "mindfulness", title: "Eat one thing properly", detail: "One snack or meal with the phone face down. Notice taste and texture." },
  { id: "q-mf-3", module: "mindfulness", title: "Catch one judgment", detail: "Notice one judgment you make today and restate it as a plain description." },
  { id: "q-mf-4", module: "mindfulness", title: "One thing at a time", detail: "Pick one task and do only that for ten minutes. No second tab, no music switching." },
  { id: "q-mf-5", module: "mindfulness", title: "Notice a thought as a thought", detail: "Catch one harsh thought and reword it: 'I'm having the thought that…'" },
  { id: "q-mf-6", module: "mindfulness", title: "Walk without your phone", detail: "Five minutes outside, phone in your pocket. Notice what's actually around you." },

  // ---- Emotion regulation ----
  { id: "q-er-1", module: "emotion-regulation", title: "Name it precisely", detail: "Next time you feel 'bad', push for two more specific words. Notice if it shifts." },
  { id: "q-er-2", module: "emotion-regulation", title: "Do one small good thing", detail: "Deliberately add one positive to today. Small counts — that's the skill." },
  { id: "q-er-3", module: "emotion-regulation", title: "Build a little mastery", detail: "Do one thing that makes you feel capable. Finish it, however small." },
  { id: "q-er-4", module: "emotion-regulation", title: "Check the facts", detail: "Take one strong feeling today and ask honestly whether it fits what actually happened." },
  { id: "q-er-5", module: "emotion-regulation", title: "Look after the basics", detail: "Pick one of sleep, food, or movement and do it properly today. Baseline decides everything." },
  { id: "q-er-6", module: "emotion-regulation", title: "Opposite action, small", detail: "Find one thing you're avoiding out of nerves, not danger. Do it all the way." },

  // ---- Interpersonal ----
  { id: "q-ie-1", module: "interpersonal-effectiveness", title: "Ask for one thing clearly", detail: "One real request today: describe the facts, say how you feel, make the ask." },
  { id: "q-ie-2", module: "interpersonal-effectiveness", title: "Validate someone", detail: "Tell one person their reaction makes sense. You don't have to agree with them." },
  { id: "q-ie-3", module: "interpersonal-effectiveness", title: "Say no to something small", detail: "Decline one thing you'd normally take on. Kindly, clearly, no long apology." },
  { id: "q-ie-4", module: "interpersonal-effectiveness", title: "Drop one apology", detail: "Catch yourself apologising for existing today and just… don't. Say the thing plainly." },
  { id: "q-ie-5", module: "interpersonal-effectiveness", title: "Name your priority first", detail: "Before one conversation, decide: objective, relationship, or self-respect?" },
  { id: "q-ie-6", module: "interpersonal-effectiveness", title: "Reach out first", detail: "Message one person you've been meaning to contact. Two sentences is enough." },

  // ---- Distress tolerance (lighter weighting — everyday, not emergency) ----
  { id: "q-dt-1", module: "distress-tolerance", title: "Practise TIPP while calm", detail: "Try cold water or slow breathing now, while things are fine, so it's familiar later." },
  { id: "q-dt-2", module: "distress-tolerance", title: "Pick your two go-tos", detail: "Choose two distractions that work for you and note them where you'll find them." },
  { id: "q-dt-3", module: "distress-tolerance", title: "Pause before one reply", detail: "Wait sixty seconds before answering one message today. Notice what changes." },
];

/**
 * Deterministic pick from the date string, so the quest is stable all day and
 * changes at midnight without any stored state.
 */
export function questForDate(isoDate: string): Quest {
  let hash = 0;
  for (let i = 0; i < isoDate.length; i++) {
    hash = (hash * 31 + isoDate.charCodeAt(i)) >>> 0;
  }
  return QUESTS[hash % QUESTS.length];
}
