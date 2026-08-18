// Short teaching text shown BEFORE the practice questions for each chapter.
//
// Goal: keep the hook, but hand over the actual information — you should be
// able to read this in under a minute and then answer the questions honestly
// rather than guessing.
//
// Skill NAMES and acronym expansions (TIPP, ACCEPTS, DEAR MAN…) are standard
// DBT terminology. Every word of explanation here is written fresh for this
// app — no workbook or handout text is reproduced.

export type KeyPoint = { name: string; text: string };

export type Lesson = {
  /** One punchy line to open on. */
  hook: string;
  /** 2–4 short paragraphs. Keep it tight. */
  body: string[];
  /** The named tools this chapter actually teaches. */
  keyPoints: KeyPoint[];
  /** One concrete thing to try in real life. */
  tryThis: string;
};

/** Keyed by `${moduleId}:${chapterId}`. */
export const LESSONS: Record<string, Lesson> = {
  // ---------- DISTRESS TOLERANCE ----------
  "distress-tolerance:basic": {
    hook: "Some moments you can't fix. You can still refuse to make them worse.",
    body: [
      "Distress tolerance is the emergency kit. It isn't for solving the problem, understanding the problem, or feeling better about the problem — it's for getting through the next twenty minutes without doing something that costs you tomorrow.",
      "The reason it needs to be a separate skill is that at peak distress your thinking brain is largely offline. Advice like 'just calm down and think it through' assumes a brain you don't currently have access to. These tools work from the body upward instead.",
      "Every one of them buys time. That's the whole mechanism. Emotions are waves, not walls — intensity peaks and then drops on its own, usually far sooner than it feels like it will. Your only job is to still be standing on the other side.",
    ],
    keyPoints: [
      {
        name: "STOP",
        text: "Stop · Take a step back · Observe · Proceed mindfully. The pause before the reaction. Literally freeze for a second rather than acting on the first impulse.",
      },
      {
        name: "TIPP",
        text: "Temperature · Intense exercise · Paced breathing · Paired muscle relaxation. Cold water on the face, sprinting up stairs, or slowing your exhale changes your physiology in minutes, and the emotion follows the body down.",
      },
      {
        name: "Pros and cons",
        text: "Write both columns for acting on the urge AND for riding it out. Urges only ever show you one column.",
      },
    ],
    tryThis:
      "Next time distress spikes, set a timer for 10 minutes and do one TIPP action. Decide nothing until it goes off.",
  },

  "distress-tolerance:advanced": {
    hook: "Fighting reality is a second injury you inflict on yourself.",
    body: [
      "There are two layers to most bad moments: the thing that happened, and your mind's refusal to accept that it happened. The first might be unavoidable. The second is optional, and it's usually the heavier of the two.",
      "Radical acceptance is dropping that second layer. It is not approval, not agreement, not giving up, and not deciding the thing was okay. It's the simple, exhausting-to-reach acknowledgement that this is what's actually true right now — because you cannot deal skilfully with a reality you're still arguing with.",
      "It's rarely a one-time decision. Most people have to accept the same fact repeatedly, sometimes many times a day. That's normal and it isn't failure.",
    ],
    keyPoints: [
      {
        name: "Radical acceptance",
        text: "Accepting reality as it is, fully, so your energy goes into responding rather than protesting. Approval isn't required.",
      },
      {
        name: "Self-soothe",
        text: "Deliberately comfort yourself through the five senses — something to see, hear, touch, taste, smell. Works best started early, before intensity peaks.",
      },
      {
        name: "IMPROVE",
        text: "Imagery · Meaning · Prayer · Relaxation · One thing at a time · Vacation (a short one) · Encouragement. Seven ways to make a hard moment more survivable.",
      },
    ],
    tryThis:
      "Pick one thing you keep mentally arguing with. Say plainly: 'This is how it is right now.' Notice what happens in your body.",
  },

  "distress-tolerance:more": {
    hook: "A skill you've never practised won't be there when you're flooded.",
    body: [
      "Distraction gets a bad reputation because it looks like avoidance. The difference is entirely in the timeline: distraction is a deliberate break so you can come back to the problem with more capacity. Avoidance is never coming back. Same action, different plan.",
      "There's also a stance underneath all of this. Willingness means doing what the situation actually needs. Willfulness is refusing on principle — sitting with folded arms insisting it shouldn't have to be this way. Willfulness feels powerful and accomplishes nothing.",
      "The last piece is unglamorous: rehearsal. Skills have to be practised while you're calm so they're reachable when you're not. That's why this app unlocks things by practice count rather than by reading.",
    ],
    keyPoints: [
      {
        name: "ACCEPTS",
        text: "Activities · Contributing · Comparisons · Emotions · Pushing away · Thoughts · Sensations. Seven ways to occupy your attention until the wave drops.",
      },
      {
        name: "Willingness vs willfulness",
        text: "Willingness does what the moment requires. Willfulness refuses out of principle and leaves you stuck.",
      },
      {
        name: "Half-smile & willing hands",
        text: "Relaxing your face and opening your palms nudges your body out of fight mode. It feels silly, and it works.",
      },
    ],
    tryThis:
      "Pick two ACCEPTS options now, while calm, and write them on your phone. Choosing mid-crisis is much harder.",
  },

  // ---------- MINDFULNESS ----------
  "mindfulness:basic": {
    hook: "You can't change a reaction you never noticed you were having.",
    body: [
      "Mindfulness is the foundation the other three modules stand on, and it's much less mystical than it sounds. It's the ability to notice what's happening — in your body, your thoughts, the room — while it's happening, instead of only realising afterwards.",
      "That's it. Not emptying your mind, not feeling peaceful, not sitting cross-legged. Noticing. If you can catch 'I'm escalating right now' in the moment, you've created the gap where every other skill becomes possible. Without that gap, you just find yourself already shouting.",
      "The classic misunderstanding is thinking a wandering mind means you're doing it wrong. Noticing the wander and coming back IS the rep. A restless mind gives you more practice, not less.",
    ],
    keyPoints: [
      {
        name: "Wise mind",
        text: "The steadier place where reasonable mind and emotion mind overlap. Not cold logic, not raw feeling — the settled read you can usually find underneath both.",
      },
      {
        name: "Observe",
        text: "Notice the sensation, thought, or sound without words. Just register that it's there.",
      },
      {
        name: "Describe",
        text: "Put plain words on it. 'My chest is tight' — not 'I'm broken.' Facts, not verdicts.",
      },
      {
        name: "Participate",
        text: "Throw yourself fully into what you're doing rather than watching yourself do it.",
      },
    ],
    tryThis:
      "Once today, name three things you can hear. That's a complete mindfulness rep, and it takes ten seconds.",
  },

  "mindfulness:advanced": {
    hook: "How you pay attention matters as much as what you pay attention to.",
    body: [
      "If Observe, Describe and Participate are what you do, this chapter is how you do it. Three qualities turn ordinary attention into something that actually helps.",
      "Non-judgmentally doesn't mean having no opinions — it means separating description from verdict. 'I snapped at her' is workable. 'I'm a terrible person' is a dead end that adds shame to an already hard moment.",
      "One-mindfully means one thing at a time. Divided attention leaves you less capacity to notice your own state, which is exactly the capacity these skills run on. And effectively means doing what works here, rather than what's fair, what you're owed, or what would prove your point.",
    ],
    keyPoints: [
      {
        name: "Non-judgmentally",
        text: "Describe without ranking as good or bad. Drop the commentary; keep the observation.",
      },
      {
        name: "One-mindfully",
        text: "One thing at a time, with your whole attention. Multitasking makes you more reactive.",
      },
      {
        name: "Effectively",
        text: "Do what works, not what's 'right' in principle. Being correct and being effective are often different roads.",
      },
    ],
    tryThis:
      "Catch one judgment today and restate it as a plain description. Notice how differently it lands.",
  },

  "mindfulness:exploring-further": {
    hook: "Thoughts aren't verdicts. They're weather.",
    body: [
      "The most useful shift mindfulness gives you is distance from your own thoughts. 'I always ruin everything' feels like a fact about you. Reframed as 'I'm having the thought that I always ruin everything', it becomes what it actually is — a sentence passing through, which you can notice without obeying.",
      "That gap is where choice lives. You don't have to argue the thought down or prove it wrong. Arguing keeps you locked in with it. Noticing it and letting it move on is usually faster and less exhausting.",
      "The practical half of this chapter is where to practise. Formal sitting practice helps, but the reps that matter are the ones built into ordinary moments — walking, eating, waiting for something to load. Those are the reps that will be available when things get hard.",
    ],
    keyPoints: [
      {
        name: "Thoughts as events",
        text: "Notice 'I'm having the thought that…' instead of treating the thought as reality.",
      },
      {
        name: "Everyday practice",
        text: "Walking, eating, queueing, washing up. Ordinary moments make the skill available in extraordinary ones.",
      },
      {
        name: "Beginner's mind",
        text: "Meet a familiar situation as if you hadn't already decided how it goes.",
      },
    ],
    tryThis:
      "Eat one thing today with your phone away, noticing taste and texture. That's the whole exercise.",
  },

  // ---------- EMOTION REGULATION ----------
  "emotion-regulation:basic": {
    hook: "Emotions are information, not orders and not enemies.",
    body: [
      "Every emotion is trying to tell you something — fear flags danger, anger flags a boundary crossed, sadness flags loss. The signal is usually real even when the volume is badly miscalibrated. So the goal isn't to delete emotions; it's to read them accurately and decide what to do.",
      "Step one is naming precisely. 'Bad' gives you nothing to act on. 'Embarrassed and let down' points at what happened and hints at what might help. Precision alone tends to take some heat out of the feeling.",
      "Step two is unglamorous maintenance. Sleep, food, movement, illness, substances — these set your baseline. Underslept and unfed, the exact same event lands twice as hard. A lot of what feels like an emotional problem is a depleted-body problem wearing a costume.",
    ],
    keyPoints: [
      {
        name: "Name it precisely",
        text: "Specific labels beat vague ones. 'Disappointed' and 'humiliated' call for different responses.",
      },
      {
        name: "PLEASE",
        text: "Treat PhysicaL illness · Eat balanced · Avoid mood-altering substances · Sleep balanced · Exercise. Baseline upkeep that decides how hard everything else hits.",
      },
      {
        name: "Emotions have a shape",
        text: "Prompting event → interpretation → body change → urge → action. Naming each part shows you where you can intervene.",
      },
    ],
    tryThis:
      "Next time you feel 'bad', push for two more specific words. Notice whether the feeling shifts.",
  },

  "emotion-regulation:advanced": {
    hook: "Sometimes the way out is doing the exact opposite of what the feeling demands.",
    body: [
      "Every emotion comes bundled with an action urge. Fear says avoid. Anger says attack. Shame says hide. Sadness says withdraw. Follow the urge and you usually strengthen the emotion — avoid the thing you fear and the fear grows.",
      "So first, check the facts: does this emotion actually fit what's happening, at this intensity? If real danger is present, listen to the fear. If the alarm is firing at something safe, that's when opposite action applies — approach instead of avoiding, speak gently instead of attacking, get up instead of withdrawing.",
      "The catch is it has to be done fully. Half-hearted opposite action — going to the party and hiding in the kitchen — doesn't teach your system anything. All the way, or it won't recalibrate.",
    ],
    keyPoints: [
      {
        name: "Check the facts",
        text: "Does the emotion fit the actual situation, at this intensity? Sometimes yes — then listen to it.",
      },
      {
        name: "Opposite action",
        text: "When the emotion doesn't fit the facts, act against its urge — completely, not halfway.",
      },
      {
        name: "Build mastery & accumulate positives",
        text: "Do one thing that makes you feel capable, and stack small good experiences on purpose. Waiting to feel good before doing good keeps you stuck.",
      },
    ],
    tryThis:
      "Find one small thing you've been avoiding out of anxiety, not danger. Do it all the way today.",
  },

  // ---------- INTERPERSONAL EFFECTIVENESS ----------
  "interpersonal-effectiveness:basic": {
    hook: "Hinting isn't asking. Most people genuinely can't read your mind.",
    body: [
      "Two things go wrong in hard conversations. Either we say nothing and hope they figure it out, or we open with everything they've done wrong and they stop listening in the first sentence. Both fail for the same reason: the actual request never lands.",
      "DEAR MAN is a script for the ask itself. It sounds mechanical written down, and it's remarkably effective in practice, because it front-loads plain facts before feelings and gets to a specific request rather than a vague complaint.",
      "One thing to be clear about: this raises your odds, it doesn't grant control. A clear, well-made request that gets a no is still a success — you asked well, and the other person is allowed their answer.",
    ],
    keyPoints: [
      {
        name: "Describe",
        text: "State the facts plainly. No blame, no exaggeration, nothing they'd dispute.",
      },
      {
        name: "Express",
        text: "Say how you feel about it, using 'I feel…' rather than 'you make me…'.",
      },
      {
        name: "Assert",
        text: "Ask for the specific thing. Clearly. Out loud. This is the step people skip.",
      },
      {
        name: "Reinforce",
        text: "Explain the upside for them or the relationship if they say yes.",
      },
      {
        name: "Mindful · Appear confident · Negotiate",
        text: "Stay on topic if they deflect, keep your voice and posture steady, and be ready to meet partway.",
      },
    ],
    tryThis:
      "Write out one real request using Describe → Express → Assert. Just three sentences.",
  },

  "interpersonal-effectiveness:advanced": {
    hook: "Every conversation is a trade between three things. Pick which one leads.",
    body: [
      "In any interaction you're balancing what you want (the objective), the relationship, and your self-respect. You rarely max out all three, and deciding which one matters most in this specific conversation tells you how hard to push and where to bend.",
      "Asking your boss for time off? Objective probably leads. A tense moment with someone you love over something small? Relationship leads. Being asked to do something that violates your values? Self-respect leads, even at a cost.",
      "The other half is validation — showing someone their feeling makes sense given how they see it. It costs nothing, it isn't agreement, and it's the fastest way to lower the temperature enough for the real conversation to happen.",
    ],
    keyPoints: [
      {
        name: "GIVE",
        text: "Gentle · Interested · Validate · Easy manner. For when the relationship is the priority.",
      },
      {
        name: "FAST",
        text: "Fair · no Apologies (for existing) · Stick to values · Truthful. For when self-respect is the priority.",
      },
      {
        name: "Validation",
        text: "'That makes sense given how you saw it' — not agreement, not surrender. Just acknowledging their experience is real.",
      },
    ],
    tryThis:
      "Before your next difficult conversation, name which of the three is leading. Ten seconds of thinking, big difference.",
  },

  // ---------- CAPSTONE ----------
  "capstone:exposure-based-cognitive-rehearsal": {
    hook: "Practise the fire drill before there's a fire.",
    body: [
      "Improvising a skill for the first time while flooded almost never works. Coping ahead fixes that: you pick a situation you know is coming, run it in your imagination in real detail, and rehearse yourself using a specific skill inside it.",
      "Detail is what makes it work. Not 'I'll stay calm' but where you'll be standing, what they'll likely say, what your body will do, and exactly which skill you'll reach for at that moment. Vague rehearsal builds nothing.",
      "Expect the rehearsal itself to bring up some of the real feeling. That's not a malfunction — that's the point. You're practising the skill under a smaller dose of the actual emotion, which is what makes it reachable later.",
    ],
    keyPoints: [
      {
        name: "Cope ahead",
        text: "Pick the situation, imagine it vividly, rehearse the specific skill inside it.",
      },
      {
        name: "Specificity",
        text: "Name the exact skill and the exact moment you'll use it. 'Be calm' is not a plan.",
      },
      {
        name: "Expect some feeling",
        text: "Rehearsal stirring emotion is the mechanism working, not a sign to stop.",
      },
    ],
    tryThis:
      "Pick something hard coming up this week. Spend two minutes running it through, including the skill you'll use.",
  },

  "capstone:putting-it-all-together": {
    hook: "A plan you can't follow at 3am isn't a plan.",
    body: [
      "The final move is building your own crisis plan while you're calm — because the moment you need it is precisely the moment you can't design it. Written in advance, it's a decision your steadier self made on behalf of your flooded self.",
      "Keep it short and brutally specific. Not 'use my skills' but 'cold water on my face, then text Sam, then walk to the end of the road and back.' Three concrete steps you could follow with almost no thinking beat a comprehensive list you'll never open.",
      "Include who you'd contact and the crisis line number, and put it somewhere you'll actually find it — phone notes, lock screen, wallet. Then treat it as a living document: after each hard moment, adjust what didn't work.",
    ],
    keyPoints: [
      {
        name: "Write it calm",
        text: "Your regulated self is designing for your dysregulated self. That's the whole idea.",
      },
      {
        name: "Three concrete steps",
        text: "Specific and physical beats comprehensive. You'll be following it at low capacity.",
      },
      {
        name: "Include people and numbers",
        text: "Name who you'd contact and keep the crisis line in it. Reaching out is a skill, not a failure.",
      },
      {
        name: "Revise it",
        text: "After each hard moment, update what didn't work. The plan gets better with use.",
      },
    ],
    tryThis:
      "Write your three steps in your phone notes now, while things are steady. Title it so you can find it fast.",
  },
};

export function getLesson(moduleId: string, chapterId: string): Lesson | undefined {
  return LESSONS[`${moduleId}:${chapterId}`];
}
