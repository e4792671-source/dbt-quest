// Curriculum structure — mirrors the standard DBT Skills Workbook chapter
// layout (Distress Tolerance → Mindfulness → Emotion Regulation →
// Interpersonal Effectiveness → capstone).
//
// Chapter *titles* are generic DBT terminology. All questions, blurbs and
// explanations below are written fresh for this app — no verbatim text from
// any workbook or handout is reproduced here.

export type Question = {
  id: string;
  prompt: string;
  options: string[];
  /** Index into `options`. */
  answer: number;
  /** Shown after answering, right or wrong. Teaches rather than scolds. */
  why: string;
};

export type Chapter = {
  id: string;
  title: string;
  blurb: string;
  questions: Question[];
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
      {
        id: "basic",
        title: "Basic Distress Tolerance Skills",
        blurb: "First-response tools for a spike in distress.",
        questions: [
          {
            id: "dt-basic-1",
            prompt: "What is distress tolerance actually for?",
            options: [
              "Making a painful feeling disappear completely",
              "Getting through a rough moment without doing something that makes it worse",
              "Proving you don't need help from anyone",
              "Avoiding every situation that could upset you",
            ],
            answer: 1,
            why: "These skills aren't about deleting pain — they're about surviving the spike without adding damage on top of it. The feeling passing is a bonus, not the goal.",
          },
          {
            id: "dt-basic-2",
            prompt: "The TIPP skill works mainly by changing what?",
            options: [
              "Your opinion about the situation",
              "Your body's physical state, which drags the emotion down with it",
              "Other people's behaviour toward you",
              "Your long-term life goals",
            ],
            answer: 1,
            why: "TIPP is a body-first tool. Cold water, hard exercise, and slowed breathing change your physiology fast, and the emotional intensity follows. That's why it works when you're too flooded to think.",
          },
          {
            id: "dt-basic-3",
            prompt: "You're about to send a furious message you'll regret. Best first move?",
            options: [
              "Send it — you need them to know how you feel",
              "Put the phone down and do something physical for a few minutes first",
              "Reread it twenty times before sending",
              "Post about the situation publicly instead",
            ],
            answer: 1,
            why: "Buying time is the whole skill. The urge to send is loudest at peak intensity — step away, let the wave drop, then decide with a clearer head. You can always send it later if it still fits.",
          },
          {
            id: "dt-basic-4",
            prompt: "What's the difference between distraction and avoidance?",
            options: [
              "There is no difference",
              "Distraction is a short break so you can cope; avoidance is dodging the problem permanently",
              "Distraction is unhealthy; avoidance is healthy",
              "Avoidance takes more effort than distraction",
            ],
            answer: 1,
            why: "Distraction is a deliberate pause to get through a peak — you come back to the problem. Avoidance is never coming back. Same action, different intent and timeline.",
          },
        ],
      },
      {
        id: "advanced",
        title: "Advanced Distress Tolerance Skills",
        blurb: "Deeper tools for riding out intense moments.",
        questions: [
          {
            id: "dt-adv-1",
            prompt: "Radical acceptance means:",
            options: [
              "Approving of what happened and saying it was fine",
              "Giving up and doing nothing about anything",
              "Stopping the fight against a reality you can't change right now",
              "Pretending you don't care about it",
            ],
            answer: 2,
            why: "Accepting isn't approving. It means dropping the exhausting 'this shouldn't be happening' fight, which frees up energy to deal with what actually is happening.",
          },
          {
            id: "dt-adv-2",
            prompt: "Why does fighting an unchangeable reality tend to make things worse?",
            options: [
              "It doesn't — fighting always helps",
              "It adds a second layer of suffering on top of the original pain",
              "It makes other people angry at you",
              "It uses up your phone battery",
            ],
            answer: 1,
            why: "There's the pain itself, and then there's the suffering added by rejecting it. The first may be unavoidable; the second is where these skills give you room to move.",
          },
          {
            id: "dt-adv-3",
            prompt: "Self-soothing works best when you:",
            options: [
              "Wait until you're already at maximum distress",
              "Use your five senses deliberately — something to see, hear, touch, taste, smell",
              "Only use expensive things",
              "Do it exactly the same way every single time",
            ],
            answer: 1,
            why: "Anchoring in the senses gives your attention somewhere concrete to land. It's most effective started early, before the intensity peaks.",
          },
        ],
      },
      {
        id: "more",
        title: "More Distress Tolerance Skills",
        blurb: "Extra tools to round out the toolkit.",
        questions: [
          {
            id: "dt-more-1",
            prompt: "What's the point of weighing pros and cons of acting on an urge?",
            options: [
              "To prove the urge is stupid",
              "To see the real trade-offs clearly before the urge decides for you",
              "To make yourself feel guilty",
              "To delay forever so you never choose",
            ],
            answer: 1,
            why: "Urges present only the short-term upside. Writing both columns out — including the cost of acting and the cost of not acting — puts the full picture in front of you.",
          },
          {
            id: "dt-more-2",
            prompt: "A skill you practised once and never again will probably:",
            options: [
              "Work perfectly in a real crisis",
              "Be hard to reach for when you're flooded and need it most",
              "Stay sharp forever",
              "Work only for other people",
            ],
            answer: 1,
            why: "Skills need to be rehearsed while calm so they're reachable while overwhelmed. That's exactly why practice — not reading — unlocks nodes in this app.",
          },
        ],
      },
    ],
  },
  {
    id: "mindfulness",
    title: "Mindfulness",
    color: "var(--mind-teal)",
    blurb: "The foundation every other skill builds on.",
    chapters: [
      {
        id: "basic",
        title: "Basic Mindfulness Skills",
        blurb: "Noticing what's happening, right now, without judgment.",
        questions: [
          {
            id: "mf-basic-1",
            prompt: "Mindfulness is best described as:",
            options: [
              "Emptying your mind of all thoughts",
              "Noticing what's happening right now without immediately judging it",
              "Always feeling calm and peaceful",
              "Thinking hard about your problems until they're solved",
            ],
            answer: 1,
            why: "A blank mind isn't the target and isn't possible. Mindfulness is about noticing what's already there — thoughts, feelings, sensations — without instantly labelling it good or bad.",
          },
          {
            id: "mf-basic-2",
            prompt: "Your mind wanders during a mindfulness exercise. This means:",
            options: [
              "You've failed and should stop",
              "Nothing is wrong — noticing the wander and coming back IS the exercise",
              "You need to start over from the beginning",
              "Mindfulness doesn't work for you",
            ],
            answer: 1,
            why: "The rep isn't staying focused, it's the return. Every time you notice you've drifted and come back, that's one rep completed — a wandering mind gives you more practice, not less.",
          },
          {
            id: "mf-basic-3",
            prompt: "What does 'without judgment' mean here?",
            options: [
              "You can never have an opinion about anything",
              "Describing what's there instead of ranking it as good or bad",
              "You have to like everything that happens",
              "You should ignore your feelings entirely",
            ],
            answer: 1,
            why: "It's the difference between 'my chest feels tight' and 'I'm broken for feeling this.' The first is a description you can work with; the second adds a pile-on.",
          },
          {
            id: "mf-basic-4",
            prompt: "Why is mindfulness taught as the foundation for the other modules?",
            options: [
              "It's the easiest one",
              "You can't change a reaction you haven't noticed you're having",
              "It's the only one that matters",
              "It takes the least time",
            ],
            answer: 1,
            why: "Every other skill depends on catching the moment in progress. Noticing 'I'm escalating right now' is what gives you the opening to use anything else.",
          },
        ],
      },
      {
        id: "advanced",
        title: "Advanced Mindfulness Skills",
        blurb: "Steadying and sharpening attention on purpose.",
        questions: [
          {
            id: "mf-adv-1",
            prompt: "Wise mind refers to:",
            options: [
              "Pure logic with no feelings involved",
              "Pure emotion with no thinking involved",
              "The steadier place where reason and emotion meet",
              "Whatever your friends advise you to do",
            ],
            answer: 2,
            why: "All-logic ignores what matters to you; all-emotion ignores consequences. Wise mind is the settled middle where both are in the room.",
          },
          {
            id: "mf-adv-2",
            prompt: "'One thing at a time' is a mindfulness skill because:",
            options: [
              "Multitasking is morally wrong",
              "Splitting attention makes you more reactive and less present",
              "It makes you finish work faster",
              "It impresses other people",
            ],
            answer: 1,
            why: "Divided attention leaves less capacity to notice what's happening inside you — which is exactly the capacity these skills run on.",
          },
        ],
      },
      {
        id: "exploring-further",
        title: "Exploring Mindfulness Further",
        blurb: "Taking mindfulness into daily life.",
        questions: [
          {
            id: "mf-further-1",
            prompt: "The most practical place to practise mindfulness is:",
            options: [
              "Only sitting cross-legged in a silent room",
              "In ordinary moments — walking, eating, waiting, washing up",
              "Only during a crisis",
              "Only with a therapist present",
            ],
            answer: 1,
            why: "Formal sitting practice helps, but reps built into ordinary moments are what make the skill available when it counts.",
          },
          {
            id: "mf-further-2",
            prompt: "A thought like 'I always ruin everything' is best treated as:",
            options: [
              "A confirmed fact about who you are",
              "A thought passing through, which you can notice without obeying",
              "Something to argue with for an hour",
              "Proof you should give up",
            ],
            answer: 1,
            why: "Thoughts aren't verdicts. Noticing 'I'm having the thought that I ruin everything' creates a gap between the thought and what you do next.",
          },
        ],
      },
    ],
  },
  {
    id: "emotion-regulation",
    title: "Emotion Regulation",
    color: "var(--emotion-violet)",
    blurb: "Understanding emotions and changing them on purpose.",
    chapters: [
      {
        id: "basic",
        title: "Basic Emotion Regulation Skills",
        blurb: "Naming and understanding what you feel.",
        questions: [
          {
            id: "er-basic-1",
            prompt: "Why does naming an emotion precisely help?",
            options: [
              "It makes the emotion vanish",
              "A specific name makes the feeling easier to understand and act on",
              "It proves you're smarter than the feeling",
              "It doesn't help at all",
            ],
            answer: 1,
            why: "'Bad' gives you nothing to work with. 'Embarrassed and let down' points at what happened and what might help.",
          },
          {
            id: "er-basic-2",
            prompt: "Emotions themselves are:",
            options: [
              "Always wrong and should be suppressed",
              "Information — they tell you something matters, even when the intensity is off",
              "Facts that are always accurate about reality",
              "Something only weak people experience",
            ],
            answer: 1,
            why: "Emotions are signals worth reading, not enemies to crush or verdicts to obey. The signal can be real while the volume is miscalibrated.",
          },
          {
            id: "er-basic-3",
            prompt: "Looking after sleep, food, and movement matters because:",
            options: [
              "It has nothing to do with emotions",
              "A depleted body makes every emotion hit harder and last longer",
              "It's the only skill you need",
              "It guarantees you'll never feel bad",
            ],
            answer: 1,
            why: "Basic physical upkeep sets your baseline vulnerability. Underslept and unfed, the same event lands far heavier.",
          },
        ],
      },
      {
        id: "advanced",
        title: "Advanced Emotion Regulation Skills",
        blurb: "Actively shifting emotional intensity.",
        questions: [
          {
            id: "er-adv-1",
            prompt: "Acting opposite to an emotion's urge is appropriate when:",
            options: [
              "Always, for every emotion",
              "When the emotion doesn't fit the facts, or acting on it would make things worse",
              "Never — you should always follow your feelings",
              "Only when someone tells you to",
            ],
            answer: 1,
            why: "If fear fits real danger, listen to it. If it's firing at something safe, moving toward it anyway is what teaches the alarm to recalibrate.",
          },
          {
            id: "er-adv-2",
            prompt: "Building positive experiences on purpose is worth doing because:",
            options: [
              "It's a distraction from real life",
              "It raises your baseline so hard days have more to push against",
              "It makes you immune to sadness",
              "It only works if the experiences are expensive",
            ],
            answer: 1,
            why: "Waiting to feel good before doing anything good keeps you stuck. Deliberately stacking small positives builds the reserve you draw on later.",
          },
        ],
      },
    ],
  },
  {
    id: "interpersonal-effectiveness",
    title: "Interpersonal Effectiveness",
    color: "var(--interpersonal-green)",
    blurb: "Asking for what you need, saying no, keeping relationships intact.",
    chapters: [
      {
        id: "basic",
        title: "Basic Interpersonal Effectiveness Skills",
        blurb: "Getting your point across clearly.",
        questions: [
          {
            id: "ie-basic-1",
            prompt: "An effective request usually starts by:",
            options: [
              "Listing everything the other person has done wrong",
              "Describing the situation plainly, without blame or exaggeration",
              "Hinting and hoping they work it out",
              "Apologising repeatedly for existing",
            ],
            answer: 1,
            why: "A plain factual opener keeps the other person listening instead of defending. Blame and hinting both derail the actual ask.",
          },
          {
            id: "ie-basic-2",
            prompt: "Saying no to something is:",
            options: [
              "Always selfish",
              "A legitimate option you're allowed to use",
              "Only acceptable with a doctor's note",
              "Proof you don't care about people",
            ],
            answer: 1,
            why: "Declining is a normal part of a working relationship, not a betrayal. Skills exist to do it clearly and kindly — not to remove the option.",
          },
          {
            id: "ie-basic-3",
            prompt: "You ask clearly and skilfully, and they still say no. That means:",
            options: [
              "You used the skill wrong",
              "The skill failed and isn't worth using",
              "You asked well — outcomes were never fully in your control",
              "You should ask again immediately, louder",
            ],
            answer: 2,
            why: "These skills raise your odds and protect the relationship; they don't grant control over another person's answer. A clear ask that gets declined is still a success.",
          },
        ],
      },
      {
        id: "advanced",
        title: "Advanced Interpersonal Effectiveness Skills",
        blurb: "Balancing what you want with the relationship.",
        questions: [
          {
            id: "ie-adv-1",
            prompt: "In any conversation you're really balancing three things:",
            options: [
              "Winning, revenge, and the last word",
              "What you want, the relationship, and your self-respect",
              "Speed, volume, and word count",
              "Your mood, their mood, and the weather",
            ],
            answer: 1,
            why: "Naming which of the three matters most in this particular conversation tells you how hard to push and where to bend.",
          },
          {
            id: "ie-adv-2",
            prompt: "Validating someone else's feeling means:",
            options: [
              "Agreeing they're completely right about everything",
              "Showing you understand why they feel that way, even if you disagree",
              "Giving in to whatever they want",
              "Staying silent",
            ],
            answer: 1,
            why: "Validation is about their experience making sense, not about conceding the argument. It lowers the temperature so the real conversation can happen.",
          },
        ],
      },
    ],
  },
];

// Unlocked after all four core modules have progress.
export const CAPSTONE: Module = {
  id: "capstone",
  title: "Putting It All Together",
  color: "var(--xp-gold)",
  blurb: "Combining every skill tree into one final challenge.",
  chapters: [
    {
      id: "exposure-based-cognitive-rehearsal",
      title: "Exposure-Based Cognitive Rehearsal",
      blurb: "Practising skills in imagination before you need them for real.",
      questions: [
        {
          id: "cap-rehearsal-1",
          prompt: "Rehearsing a hard situation in your imagination helps because:",
          options: [
            "It guarantees the situation goes perfectly",
            "You practise the skill while calm, so it's reachable when you're not",
            "It means you'll never have to face it for real",
            "It impresses your therapist",
          ],
          answer: 1,
          why: "Mental rehearsal builds the pathway in advance. When the real moment hits, you're running something familiar instead of improvising while flooded.",
        },
      ],
    },
    {
      id: "putting-it-all-together",
      title: "Putting It All Together",
      blurb: "Building your own plan from every skill tree.",
      questions: [
        {
          id: "cap-plan-1",
          prompt: "The best personal crisis plan is one that:",
          options: [
            "Looks impressive written down",
            "You wrote while calm, is specific, and you can actually follow while distressed",
            "Contains every skill that exists",
            "Someone else wrote for you",
          ],
          answer: 1,
          why: "A plan you can't execute at 3am at peak distress isn't a plan. Short, specific, and written by you in a calm moment beats comprehensive every time.",
        },
      ],
    },
  ],
};

export function getModule(id: string): Module | undefined {
  if (id === CAPSTONE.id) return CAPSTONE;
  return MODULES.find((m) => m.id === id);
}

export function allQuestionIds(): string[] {
  return [...MODULES, CAPSTONE].flatMap((m) =>
    m.chapters.flatMap((c) => c.questions.map((q) => q.id)),
  );
}
