import { LevelContent } from "../types";

// Note: without audio/speech recording, speaking practice focuses on choosing
// natural, level-appropriate spoken responses and phrasing — students then
// practice saying the target items aloud and submit evidence separately.
const speaking: LevelContent[] = [
  {
    level: "A1",
    subtopic: "Basic self-introductions",
    difficultyDetail:
      "Producing incomplete or incorrectly ordered basic self-introduction phrases (name, age, origin) when speaking aloud.",
    targetFocus: "Self-introduction phrases: name, age, where you're from",
    nextAction:
      "Record yourself (audio or video) saying a 3-sentence self-introduction (name, age, hometown), then submit the recording or a written transcript as evidence.",
    practiceExercise: {
      instructions: "Choose the most natural spoken self-introduction phrase.",
      items: [
        {
          prompt: "Choose the natural way to say your name.",
          options: ["My name is call Sara.", "My name Sara is.", "My name is Sara.", "Name is Sara my."],
          correctIndex: 2,
          explanation: "\"My name is Sara\" is the natural, correct phrase.",
        },
        {
          prompt: "Choose the natural way to say where you're from.",
          options: ["I from Brazil am.", "I am from Brazil.", "From Brazil I am.", "Brazil I am from."],
          correctIndex: 1,
          explanation: "\"I am from Brazil\" is the natural word order.",
        },
        {
          prompt: "Choose the natural way to say your age.",
          options: ["I have 25 years.", "I am 25 years old.", "I am years 25.", "25 years I am."],
          correctIndex: 1,
          explanation: "English uses \"I am ___ years old\", not \"I have ___ years\".",
        },
        {
          prompt: "Choose the natural greeting response.",
          options: ["Nice to meet you too.", "Nice meet to you too.", "Meet nice you too.", "You meet nice too."],
          correctIndex: 0,
          explanation: "\"Nice to meet you too\" is the natural spoken response to a greeting.",
        },
        {
          prompt: "Choose the natural way to introduce your job.",
          options: ["I work as a teacher.", "I work like teacher.", "I am work teacher.", "Teacher I work as."],
          correctIndex: 0,
          explanation: "\"I work as a ___\" is the natural phrase for stating your job.",
        },
      ],
    },
  },
  {
    level: "A2",
    subtopic: "Asking and answering simple questions fluently",
    difficultyDetail:
      "Hesitating or forming incorrect question word order when asking/answering simple everyday questions in real time.",
    targetFocus: "Natural question formation (Wh-questions and yes/no questions) in spoken exchanges",
    nextAction:
      "Practice asking a friend 3 simple spoken questions (e.g. about their day, plans, food) and record yourself, then submit the recording or transcript as evidence.",
    practiceExercise: {
      instructions: "Choose the most natural spoken question.",
      items: [
        {
          prompt: "Choose the natural question to ask about someone's job.",
          options: ["What you do work?", "What do you do?", "What work you do?", "You do what work?"],
          correctIndex: 1,
          explanation: "\"What do you do?\" is the natural spoken question for asking about someone's job.",
        },
        {
          prompt: "Choose the natural question to ask about weekend plans.",
          options: ["What are you doing this weekend?", "What you are doing weekend?", "What doing you weekend?", "Weekend what you doing?"],
          correctIndex: 0,
          explanation: "Correct auxiliary + subject + verb order: \"What are you doing...?\"",
        },
        {
          prompt: "Choose the natural yes/no question.",
          options: ["You like coffee?", "Do you like coffee?", "Like you coffee?", "You coffee like?"],
          correctIndex: 1,
          explanation: "\"Do you like coffee?\" uses correct auxiliary + subject + verb order.",
        },
        {
          prompt: "Choose the natural way to answer \"Where are you from?\"",
          options: ["From Italy I am.", "I am from Italy.", "I from Italy.", "Italy from I am."],
          correctIndex: 1,
          explanation: "\"I am from Italy\" is the natural spoken answer.",
        },
        {
          prompt: "Choose the natural question about time.",
          options: ["What time is it?", "What time it is?", "Time what is it?", "Is what time it?"],
          correctIndex: 0,
          explanation: "\"What time is it?\" is the standard natural question form.",
        },
      ],
    },
  },
  {
    level: "B1",
    subtopic: "Giving opinions with reasons in extended turns",
    difficultyDetail:
      "Giving one-word or very short opinions without reasons when speaking, making extended spoken turns feel incomplete.",
    targetFocus: "Opinion + reason phrases (I think..., because..., for example...)",
    nextAction:
      "Record yourself speaking for 1 minute giving your opinion on a topic with at least 2 reasons, then submit the recording or transcript as evidence.",
    practiceExercise: {
      instructions: "Choose the most complete, natural way to give an opinion with a reason.",
      items: [
        {
          prompt: "Choose the most complete spoken opinion.",
          options: ["Good.", "I think it's good.", "I think it's good because it saves time and money.", "It good."],
          correctIndex: 2,
          explanation: "A complete opinion turn states the view and gives a reason.",
        },
        {
          prompt: "Choose the natural way to introduce an example while speaking.",
          options: ["Example, traffic is bad.", "For example, traffic is really bad in the mornings.", "Example is traffic bad.", "Is example traffic bad."],
          correctIndex: 1,
          explanation: "\"For example,\" naturally introduces a supporting example in spoken English.",
        },
        {
          prompt: "Choose the most natural way to disagree politely while speaking.",
          options: ["No, wrong.", "I see your point, but I don't fully agree because...", "Wrong you are.", "No."],
          correctIndex: 1,
          explanation: "This gives a polite, complete disagreement with space for a reason.",
        },
        {
          prompt: "Choose the natural way to add a second reason.",
          options: ["Also, and, second.", "Also, it's more convenient for families.", "Second point is.", "And also."],
          correctIndex: 1,
          explanation: "\"Also, it's more convenient for families\" naturally extends the opinion with a full reason.",
        },
        {
          prompt: "Choose the most natural way to conclude an opinion.",
          options: ["That's all.", "So overall, I believe it's the better choice.", "Finish.", "End of opinion."],
          correctIndex: 1,
          explanation: "This naturally signals a spoken conclusion while restating the opinion.",
        },
      ],
    },
  },
  {
    level: "B2",
    subtopic: "Speaking fluently with appropriate discourse markers",
    difficultyDetail:
      "Speaking with frequent hesitation and few discourse markers (well, actually, to be honest, on top of that), making extended speech sound disjointed.",
    targetFocus: "Discourse markers for fluent speech (well, actually, to be honest, on top of that, having said that)",
    nextAction:
      "Record yourself speaking for 2 minutes on a familiar topic, using at least 3 discourse markers naturally, then submit the recording or transcript as evidence.",
    practiceExercise: {
      instructions: "Choose the discourse marker that fits naturally in the spoken context.",
      items: [
        {
          prompt: "\"___, I wasn't expecting the meeting to go that well.\"",
          options: ["To be honest", "Because", "Therefore", "In addition"],
          correctIndex: 0,
          explanation: "\"To be honest\" is a natural spoken discourse marker introducing a candid opinion.",
        },
        {
          prompt: "\"The project was late. ___, the client was happy with the final result.\"",
          options: ["Having said that", "For example", "Firstly", "In conclusion"],
          correctIndex: 0,
          explanation: "\"Having said that\" naturally signals a contrast in spoken discourse.",
        },
        {
          prompt: "\"___, let's move on to the next topic.\"",
          options: ["Anyway", "Because", "Whereas", "Despite"],
          correctIndex: 0,
          explanation: "\"Anyway\" is a common spoken discourse marker for changing topics.",
        },
        {
          prompt: "\"It was expensive, and ___, it broke after a week.\"",
          options: ["on top of that", "although", "whereas", "despite"],
          correctIndex: 0,
          explanation: "\"On top of that\" naturally adds a further negative point in speech.",
        },
        {
          prompt: "\"___, I think we should reconsider the whole plan.\"",
          options: ["Well", "Whereas", "Despite", "Although"],
          correctIndex: 0,
          explanation: "\"Well\" is a common spoken filler/marker used to introduce a reconsidered opinion.",
        },
      ],
    },
  },
  {
    level: "C1",
    subtopic: "Varied structures for persuasive speaking",
    difficultyDetail:
      "Relying on repetitive simple sentence structures when speaking persuasively, reducing the impact of arguments in debates or presentations.",
    targetFocus: "Varied persuasive structures (rhetorical questions, emphatic inversion, concession + rebuttal)",
    nextAction:
      "Record a 2-minute persuasive speech on a topic using at least 2 varied structures (rhetorical question, concession + rebuttal), then submit the recording or transcript as evidence.",
    practiceExercise: {
      instructions: "Choose the most persuasive, varied spoken structure for the context.",
      items: [
        {
          prompt: "Choose the sentence using a rhetorical question for persuasive effect.",
          options: [
            "This policy is bad.",
            "Is this really the future we want for our children?",
            "The policy will not work.",
            "I disagree with the policy.",
          ],
          correctIndex: 1,
          explanation: "This is a rhetorical question, a persuasive device to engage the listener.",
        },
        {
          prompt: "Choose the sentence using concession + rebuttal, a persuasive structure.",
          options: [
            "The plan is expensive and bad.",
            "While the plan is costly, its long-term benefits far outweigh the initial investment.",
            "The plan is costly.",
            "I don't like the plan because it costs money.",
          ],
          correctIndex: 1,
          explanation: "This concedes a point (\"while...costly\") before rebutting it, a persuasive structure.",
        },
        {
          prompt: "Choose the sentence using emphatic inversion for persuasive effect.",
          options: [
            "I have never seen such clear evidence.",
            "Never have I seen such clear evidence.",
            "I never seen such clear evidence.",
            "Such clear evidence I never see.",
          ],
          correctIndex: 1,
          explanation: "\"Never have I seen...\" is emphatic inversion, adding rhetorical weight.",
        },
        {
          prompt: "Choose the more persuasive, varied structure.",
          options: [
            "This is important. We should act.",
            "Not only is this important, but it also demands immediate action.",
            "This important. We act.",
            "This is important, we should act, it's important.",
          ],
          correctIndex: 1,
          explanation: "\"Not only...but also\" is a varied, persuasive structure that adds emphasis.",
        },
        {
          prompt: "Choose the sentence with a persuasive tricolon (list of three) structure.",
          options: [
            "It's cheap.",
            "It's affordable, effective, and long-lasting.",
            "It's cheap and good.",
            "It is affordable. It is effective too.",
          ],
          correctIndex: 1,
          explanation: "A tricolon (list of three parallel qualities) is a classic persuasive rhetorical device.",
        },
      ],
    },
  },
  {
    level: "C2",
    subtopic: "Native-like discourse markers and nuance in speech",
    difficultyDetail:
      "Missing subtle native-like discourse markers and hedges (arguably, if you will, for what it's worth) that convey nuance and precise stance in extended, sophisticated speech.",
    targetFocus: "Nuanced native-like discourse markers (arguably, for what it's worth, if you will, that said)",
    nextAction:
      "Record a 2-minute nuanced spoken argument using at least 2 native-like discourse markers naturally, then submit the recording or transcript as evidence.",
    practiceExercise: {
      instructions: "Choose the sentence using a native-like nuanced discourse marker appropriately.",
      items: [
        {
          prompt: "Choose the sentence with an appropriate nuanced hedge.",
          options: [
            "This is definitely the best solution, no question.",
            "This is, arguably, the most effective solution we have.",
            "This solution is the best, period.",
            "This is 100% the only solution.",
          ],
          correctIndex: 1,
          explanation: "\"Arguably\" is a nuanced native-like hedge that signals confidence without overstating certainty.",
        },
        {
          prompt: "Choose the sentence using \"for what it's worth\" naturally.",
          options: [
            "For what it's worth, I think the plan needs revisiting.",
            "What it's for worth, the plan needs revisiting.",
            "Worth what it's for, revisit the plan.",
            "It's for what worth revisiting the plan.",
          ],
          correctIndex: 0,
          explanation: "\"For what it's worth\" naturally introduces a tentatively offered personal opinion.",
        },
        {
          prompt: "Choose the sentence using \"that said\" to signal nuance.",
          options: [
            "That said, I still believe the risks are manageable.",
            "Said that, risks manageable I believe.",
            "That I said, believe risks are manageable.",
            "Risks manageable, that I said believe.",
          ],
          correctIndex: 0,
          explanation: "\"That said\" naturally signals a nuanced pivot after acknowledging a prior point.",
        },
        {
          prompt: "Choose the sentence using \"if you will\" naturally.",
          options: [
            "It's a kind of revolution, if you will, in how we think about work.",
            "If you will revolution, it's a kind.",
            "A revolution if will you, kind of.",
            "It's revolution if you will a kind.",
          ],
          correctIndex: 0,
          explanation: "\"If you will\" is used to soften or qualify a metaphorical/bold claim in native-like speech.",
        },
        {
          prompt: "Choose the sentence with subtle nuanced framing appropriate for sophisticated spoken argument.",
          options: [
            "It's true, more or less, that the market has shifted, though the extent is debatable.",
            "The market definitely 100% shifted completely.",
            "Market shifted true more less.",
            "It shifted, the market, completely true.",
          ],
          correctIndex: 0,
          explanation: "\"More or less\" and \"though the extent is debatable\" show nuanced, precise native-like hedging.",
        },
      ],
    },
  },
];

export default speaking;
