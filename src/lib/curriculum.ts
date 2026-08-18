// Curriculum structure — mirrors the standard DBT Skills Workbook chapter
// layout (Distress Tolerance → Mindfulness → Emotion Regulation →
// Interpersonal Effectiveness → capstone).
//
// Chapter *titles* are generic DBT terminology. All questions, blurbs and
// explanations below are written fresh for this app — no verbatim text from
// any workbook or handout is reproduced here.
//
// QUESTION-WRITING RULES (enforced by scripts/check-questions.mjs):
//   1. The correct answer must NOT be reliably the longest option. Distractors
//      are written to comparable length so option size gives nothing away.
//   2. Correct answers must be spread across all four positions, not parked
//      on B.
//   3. Distractors must be plausible-but-wrong, never filler — the point is to
//      force real discrimination, not reward test-taking tricks.
// Run `npm run check:questions` after editing.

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
              "Getting through a rough moment without making it worse",
              "Making a painful feeling disappear completely and stay gone",
              "Proving to yourself that you don't need help from anyone",
              "Avoiding any situation that could possibly upset you",
            ],
            answer: 0,
            why: "These skills aren't about deleting pain — they're about surviving the spike without adding damage on top of it. The feeling passing is a bonus, not the goal.",
          },
          {
            id: "dt-basic-2",
            prompt: "The TIPP skill works mainly by changing what?",
            options: [
              "Your opinion about how serious the situation really is",
              "How the other people involved are choosing to behave",
              "Your body's physical state, which drags the emotion down",
              "Your long-term goals and the direction of your life",
            ],
            answer: 2,
            why: "TIPP is a body-first tool. Cold water, hard exercise, and slowed breathing change your physiology fast, and the emotional intensity follows. That's why it works when you're too flooded to think.",
          },
          {
            id: "dt-basic-3",
            prompt:
              "You're about to send a furious message you'll regret. Best first move?",
            options: [
              "Send it now, since they need to know how you feel",
              "Put the phone down and move your body for a few minutes",
              "Reread it many times, editing until the wording is right",
              "Post about the situation publicly rather than messaging",
            ],
            answer: 1,
            why: "Buying time is the whole skill. The urge to send is loudest at peak intensity — step away, let the wave drop, then decide with a clearer head. You can always send it later if it still fits.",
          },
          {
            id: "dt-basic-4",
            prompt: "What's the difference between distraction and avoidance?",
            options: [
              "There is no real difference between the two of them",
              "Distraction is unhealthy, while avoidance is the healthy one",
              "Avoidance takes far more effort than distraction does",
              "Distraction is a planned break; avoidance never comes back",
            ],
            answer: 3,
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
              "Approving of what happened and calling it acceptable",
              "Giving up entirely and no longer trying to change things",
              "Pretending that you don't really care about it at all",
              "Stopping the fight against what you can't change now",
            ],
            answer: 3,
            why: "Accepting isn't approving. It means dropping the exhausting 'this shouldn't be happening' fight, which frees up energy to deal with what actually is happening.",
          },
          {
            id: "dt-adv-2",
            prompt:
              "Why does fighting an unchangeable reality tend to make things worse?",
            options: [
              "It adds a second layer of suffering on top of the pain",
              "It doesn't — fighting reality always helps in the end",
              "It makes the people around you angry and frustrated",
              "It uses up time you could spend on something else",
            ],
            answer: 0,
            why: "There's the pain itself, and then there's the suffering added by rejecting it. The first may be unavoidable; the second is where these skills give you room to move.",
          },
          {
            id: "dt-adv-3",
            prompt: "Self-soothing works best when you use it:",
            options: [
              "Only once you have already reached maximum distress",
              "Only when you can afford to spend money on something",
              "Early, using your five senses deliberately and on purpose",
              "In exactly the same way every single time you do it",
            ],
            answer: 2,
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
              "To prove to yourself that the urge is stupid and wrong",
              "To see the real trade-offs before the urge decides",
              "To make yourself feel guilty enough to stop wanting it",
              "To delay the decision forever so you never have to pick",
            ],
            answer: 1,
            why: "Urges present only the short-term upside. Writing both columns out — including the cost of acting and the cost of not acting — puts the full picture in front of you.",
          },
          {
            id: "dt-more-2",
            prompt: "A skill you practised once and never again will probably:",
            options: [
              "Work perfectly the first time that a real crisis hits",
              "Stay sharp forever now that you have read about it",
              "Work well for other people but never work for you",
              "Be hard to reach for when you're flooded",
            ],
            answer: 3,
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
              "Emptying your mind so that no thoughts are left in it",
              "Staying calm and peaceful no matter what is happening",
              "Noticing what's happening now without judging it",
              "Thinking hard about a problem until you have solved it",
            ],
            answer: 2,
            why: "A blank mind isn't the target and isn't possible. Mindfulness is about noticing what's already there — thoughts, feelings, sensations — without instantly labelling it good or bad.",
          },
          {
            id: "mf-basic-2",
            prompt: "Your mind wanders during a mindfulness exercise. This means:",
            options: [
              "Nothing is wrong — noticing and returning is the rep",
              "You have failed the exercise and should stop doing it",
              "You need to start again from the very beginning",
              "Mindfulness is not going to work for someone like you",
            ],
            answer: 0,
            why: "The rep isn't staying focused, it's the return. Every time you notice you've drifted and come back, that's one rep completed — a wandering mind gives you more practice, not less.",
          },
          {
            id: "mf-basic-3",
            prompt: "What does 'without judgment' mean here?",
            options: [
              "You are not allowed to have opinions about anything",
              "You have to like everything that happens to you",
              "You should ignore your feelings and push them away",
              "Describing what's there instead of ranking it",
            ],
            answer: 3,
            why: "It's the difference between 'my chest feels tight' and 'I'm broken for feeling this.' The first is a description you can work with; the second adds a pile-on.",
          },
          {
            id: "mf-basic-4",
            prompt: "Why is mindfulness taught as the foundation for the other modules?",
            options: [
              "It is by far the easiest of the four to learn",
              "You can't change a reaction you never noticed",
              "It is the only module that genuinely matters",
              "It takes the least amount of time to practise",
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
              "The steadier place where reason and emotion meet",
              "Pure logic, with feelings kept completely out of it",
              "Pure emotion, with thinking kept out of the way",
              "Whatever the people around you advise you to do",
            ],
            answer: 0,
            why: "All-logic ignores what matters to you; all-emotion ignores consequences. Wise mind is the settled middle where both are in the room.",
          },
          {
            id: "mf-adv-2",
            prompt: "'One thing at a time' is a mindfulness skill because:",
            options: [
              "Multitasking is a morally wrong thing to be doing",
              "It helps you finish your work a good deal faster",
              "Split attention leaves less room to notice yourself",
              "Other people are impressed when they see you do it",
            ],
            answer: 2,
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
              "Only while sitting cross-legged in a silent room",
              "Only during a genuine crisis when you really need it",
              "Only in a session with a therapist there guiding you",
              "In ordinary moments — walking, eating, waiting",
            ],
            answer: 3,
            why: "Formal sitting practice helps, but reps built into ordinary moments are what make the skill available when it counts.",
          },
          {
            id: "mf-further-2",
            prompt: "A thought like 'I always ruin everything' is best treated as:",
            options: [
              "A confirmed fact about the kind of person you are",
              "A thought passing through, which you needn't obey",
              "Something worth arguing with for a good long while",
              "Solid proof that you may as well give up trying",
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
              "It makes the emotion vanish almost straight away",
              "A precise name shows you what to actually do next",
              "It proves you are cleverer than your own feelings",
              "It does not really help with anything very much",
            ],
            answer: 1,
            why: "'Bad' gives you nothing to work with. 'Embarrassed and let down' points at what happened and what might help.",
          },
          {
            id: "er-basic-2",
            prompt: "Emotions themselves are:",
            options: [
              "Always wrong, and something you ought to suppress",
              "Facts that are always accurate about the world",
              "Something only weaker people have to deal with",
              "Information — a signal that something matters",
            ],
            answer: 3,
            why: "Emotions are signals worth reading, not enemies to crush or verdicts to obey. The signal can be real while the volume is miscalibrated.",
          },
          {
            id: "er-basic-3",
            prompt: "Looking after sleep, food, and movement matters because:",
            options: [
              "A depleted body makes every emotion hit harder",
              "It has nothing at all to do with your emotions",
              "It is the only skill that you actually ever need",
              "It guarantees that you will never feel bad again",
            ],
            answer: 0,
            why: "Basic physical upkeep sets your baseline vulnerability. Underslept and unfed, the same event lands far heavier.",
          },
          {
            id: "er-basic-4",
            prompt: "An emotion usually shows up in what order?",
            options: [
              "Urge first, then the event that supposedly caused it",
              "Event, interpretation, body change, urge to act",
              "Body change first, then the event catches up later",
              "It is completely random and has no order at all",
            ],
            answer: 1,
            why: "Seeing the sequence shows you where you can step in. You often can't change the event, but the interpretation and the urge are both places you have leverage.",
          },
          {
            id: "er-basic-5",
            prompt: "Someone says 'you shouldn't feel that way'. The most accurate response is:",
            options: [
              "They're right, and the feeling should be shut down",
              "Feelings aren't rules — this one showed up regardless",
              "Feelings are always correct about what happened",
              "The feeling means they must be against you here",
            ],
            answer: 1,
            why: "Emotions aren't obedient and they aren't verdicts. The feeling arriving isn't up for debate; what you do next is where the choice lives.",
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
            prompt: "Acting opposite to an emotion's urge is appropriate:",
            options: [
              "Always, for every single emotion that you feel",
              "Never — you should always follow what you feel",
              "When it doesn't fit the facts of the situation",
              "Only when somebody else has told you to do it",
            ],
            answer: 2,
            why: "If fear fits real danger, listen to it. If it's firing at something safe, moving toward it anyway is what teaches the alarm to recalibrate.",
          },
          {
            id: "er-adv-2",
            prompt: "Building positive experiences on purpose is worth doing because:",
            options: [
              "It raises your baseline for the harder days",
              "It is a distraction from dealing with real life",
              "It makes you completely immune to feeling sad",
              "It only works if the experiences cost money",
            ],
            answer: 0,
            why: "Waiting to feel good before doing anything good keeps you stuck. Deliberately stacking small positives builds the reserve you draw on later.",
          },
          {
            id: "er-adv-3",
            prompt: "Going to the party but hiding in the kitchen all night is:",
            options: [
              "A complete opposite action, so it counts fully",
              "Better than nothing, and all that's ever needed",
              "Half-done — the avoidance is still running",
              "Proof that opposite action does not work at all",
            ],
            answer: 2,
            why: "Opposite action has to be done all the way to teach your system anything. Showing up physically while still avoiding leaves the original lesson untouched.",
          },
          {
            id: "er-adv-4",
            prompt: "Building mastery means doing something that:",
            options: [
              "Other people will visibly admire you for later",
              "Is genuinely difficult and takes many hours",
              "Costs you nothing in effort or in attention",
              "Leaves you feeling a bit more capable",
            ],
            answer: 3,
            why: "The point is the sense of competence, not the size of the task. Something small and finished beats something impressive and abandoned.",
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
              "Hinting at it and hoping that they work it out",
              "Apologising several times before you say anything",
              "Describing the situation plainly, without blame",
            ],
            answer: 3,
            why: "A plain factual opener keeps the other person listening instead of defending. Blame and hinting both derail the actual ask.",
          },
          {
            id: "ie-basic-2",
            prompt: "Saying no to something is:",
            options: [
              "Always a selfish thing to do to another person",
              "A legitimate option that you're allowed to use",
              "Acceptable only if you have a very good excuse",
              "Proof that you don't really care about people",
            ],
            answer: 1,
            why: "Declining is a normal part of a working relationship, not a betrayal. Skills exist to do it clearly and kindly — not to remove the option.",
          },
          {
            id: "ie-basic-3",
            prompt: "You ask clearly and skilfully, and they still say no. That means:",
            options: [
              "You must have used the skill incorrectly somehow",
              "The skill failed and isn't really worth using",
              "You asked well — their answer was always theirs",
              "You should ask again immediately and more loudly",
            ],
            answer: 2,
            why: "These skills raise your odds and protect the relationship; they don't grant control over another person's answer. A clear ask that gets declined is still a success.",
          },
          {
            id: "ie-basic-4",
            prompt: "Which opener is most likely to actually get heard?",
            options: [
              "You never once think about anybody except yourself",
              "The last three times, the dishes were left overnight",
              "I suppose it doesn't matter, forget I said anything",
              "Everyone else has noticed how selfish you're being",
            ],
            answer: 1,
            why: "A plain, checkable fact is hard to argue with, so the other person stays in the conversation instead of defending themselves.",
          },
          {
            id: "ie-basic-5",
            prompt: "Why does 'I feel' work better than 'you make me feel'?",
            options: [
              "It is more polite, though it means the same thing",
              "It hides how you actually feel about the situation",
              "It states your experience without opening a fight",
              "It makes the other person take the blame properly",
            ],
            answer: 2,
            why: "'You make me' is a claim about them that invites a rebuttal. 'I feel' is a report on you, which nobody can argue with — so the conversation keeps moving.",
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
              "What you want, the relationship, and self-respect",
              "Winning the argument, revenge, and the last word",
              "Speed, volume, and the number of words you use",
              "Your mood, their mood, and the time of the day",
            ],
            answer: 0,
            why: "Naming which of the three matters most in this particular conversation tells you how hard to push and where to bend.",
          },
          {
            id: "ie-adv-2",
            prompt: "Validating someone else's feeling means:",
            options: [
              "Agreeing that they are completely right about all of it",
              "Giving in to whatever it is that they want from you here",
              "Staying quiet and simply letting them say their piece",
              "Showing you get why they feel it, even if you disagree",
            ],
            answer: 3,
            why: "Validation is about their experience making sense, not about conceding the argument. It lowers the temperature so the real conversation can happen.",
          },
          {
            id: "ie-adv-3",
            prompt:
              "You're asked to do something that clashes with your values. What leads?",
            options: [
              "Self-respect, even if it costs you something here",
              "The relationship, so nobody ends up uncomfortable",
              "The objective, since getting a yes is what counts",
              "Whichever one avoids the most awkwardness today",
            ],
            answer: 0,
            why: "When the three pull apart, naming the winner is the skill. Trading self-respect for a smoother moment tends to cost more later than the awkwardness would have.",
          },
          {
            id: "ie-adv-4",
            prompt: "Appearing confident when you don't feel confident is:",
            options: [
              "Dishonest, and it will always backfire on you",
              "Only worth doing if you truly feel it inside",
              "A skill — steady voice and posture, on purpose",
              "Irrelevant, since only your words matter here",
            ],
            answer: 2,
            why: "Steady voice and upright posture change how the request lands, and often how you feel while making it. Waiting to feel confident first means never asking.",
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
            "It guarantees the real situation will go perfectly well",
            "You practise while calm, so it's there when you're not",
            "It means you will never have to face the thing for real",
            "It is a good way to impress the people supporting you",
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
            "Looks thorough and impressive when written down",
            "Contains every single skill that there is to use",
            "You wrote calm and can follow while distressed",
            "Somebody else has carefully written out for you",
          ],
          answer: 2,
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
