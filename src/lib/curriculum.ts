// Curriculum structure — mirrors the standard DBT Skills Workbook chapter
// layout (Distress Tolerance → Mindfulness → Emotion Regulation →
// Interpersonal Effectiveness → capstone). Chapter *titles* are generic DBT
// terminology; no verbatim page content from any book lives here — actual
// skill write-ups get drafted fresh in src/data/skills/*.

export type Chapter = {
  id: string;
  title: string;
  blurb: string;
};

export type Module = {
  id: string;
  title: string;
  color: string;
  blurb: string;
  chapters: Chapter[];
};

export const MODULES: Module[] = [
  {
    id: "distress-tolerance",
    title: "Distress Tolerance",
    color: "var(--distress-orange)",
    blurb: "Getting through a crisis without making it worse.",
    chapters: [
      { id: "basic", title: "Basic Distress Tolerance Skills", blurb: "First-response tools for a spike in distress." },
      { id: "advanced", title: "Advanced Distress Tolerance Skills", blurb: "Deeper tools for riding out intense moments." },
      { id: "more", title: "More Distress Tolerance Skills", blurb: "Extra tools to round out the toolkit." },
    ],
  },
  {
    id: "mindfulness",
    title: "Mindfulness",
    color: "var(--mind-teal)",
    blurb: "The foundation every other skill builds on.",
    chapters: [
      { id: "basic", title: "Basic Mindfulness Skills", blurb: "Noticing what's happening, right now, without judgment." },
      { id: "advanced", title: "Advanced Mindfulness Skills", blurb: "Steadying and sharpening attention on purpose." },
      { id: "exploring-further", title: "Exploring Mindfulness Further", blurb: "Taking mindfulness into daily life." },
    ],
  },
  {
    id: "emotion-regulation",
    title: "Emotion Regulation",
    color: "var(--emotion-violet)",
    blurb: "Understanding emotions and changing them on purpose.",
    chapters: [
      { id: "basic", title: "Basic Emotion Regulation Skills", blurb: "Naming and understanding what you feel." },
      { id: "advanced", title: "Advanced Emotion Regulation Skills", blurb: "Actively shifting emotional intensity." },
    ],
  },
  {
    id: "interpersonal-effectiveness",
    title: "Interpersonal Effectiveness",
    color: "var(--interpersonal-green)",
    blurb: "Asking for what you need, saying no, keeping relationships intact.",
    chapters: [
      { id: "basic", title: "Basic Interpersonal Effectiveness Skills", blurb: "Getting your point across clearly." },
      { id: "advanced", title: "Advanced Interpersonal Effectiveness Skills", blurb: "Balancing what you want with the relationship." },
    ],
  },
];

// Unlocked after all four core modules have at least some progress.
export const CAPSTONE: Module = {
  id: "capstone",
  title: "Putting It All Together",
  color: "var(--xp-gold)",
  blurb: "Combining every skill tree into one final challenge.",
  chapters: [
    { id: "exposure-based-cognitive-rehearsal", title: "Exposure-Based Cognitive Rehearsal", blurb: "Practicing skills in imagination before you need them for real." },
    { id: "putting-it-all-together", title: "Putting It All Together", blurb: "Building your own plan from every skill tree." },
  ],
};

export function getModule(id: string): Module | undefined {
  if (id === CAPSTONE.id) return CAPSTONE;
  return MODULES.find((m) => m.id === id);
}
