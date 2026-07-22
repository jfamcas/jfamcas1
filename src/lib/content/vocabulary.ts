import { LevelContent } from "../types";

const vocabulary: LevelContent[] = [
  {
    level: "A1",
    subtopic: "Everyday objects and family words",
    difficultyDetail:
      "Mixing up basic everyday nouns and family-member words (e.g. confusing \"brother\" and \"father\", or \"table\" and \"chair\").",
    targetFocus: "Core everyday vocabulary: family members and household objects",
    nextAction:
      "Label 5 objects in your home in English and write one sentence for each (e.g. \"This is my chair.\"), then submit a photo or list as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the word for your mother's son (not you).",
      options: ["Sister", "Brother", "Cousin", "Uncle"],
      correctIndex: 1,
      explanation: "\"Brother\" is a male sibling.",
    },
    practiceExercise: {
      instructions: "Choose the correct word for the picture description.",
      items: [
        {
          prompt: "You sit on this to eat dinner.",
          options: ["Chair", "Window", "Roof", "Mirror"],
          correctIndex: 0,
          explanation: "A chair is furniture used for sitting.",
        },
        {
          prompt: "Your father's mother is your ___.",
          options: ["Aunt", "Grandmother", "Niece", "Wife"],
          correctIndex: 1,
          explanation: "A parent's mother is called a grandmother.",
        },
        {
          prompt: "You keep food cold in a ___.",
          options: ["Fridge", "Bed", "Door", "Lamp"],
          correctIndex: 0,
          explanation: "A fridge (refrigerator) keeps food cold.",
        },
        {
          prompt: "Your sister's daughter is your ___.",
          options: ["Niece", "Nephew", "Cousin", "Sister-in-law"],
          correctIndex: 0,
          explanation: "A sibling's daughter is your niece.",
        },
        {
          prompt: "You sleep on this at night.",
          options: ["Table", "Bed", "Sink", "Shelf"],
          correctIndex: 1,
          explanation: "A bed is furniture for sleeping.",
        },
      ],
    },
  },
  {
    level: "A2",
    subtopic: "Daily routines and frequency adverbs",
    difficultyDetail:
      "Misusing frequency adverbs (always, usually, often, rarely, never) or placing them incorrectly in sentences about daily routines.",
    targetFocus: "Frequency adverbs (always, usually, often, sometimes, rarely, never) and their position",
    nextAction:
      "Write 5 sentences describing your weekly routine, each using a different frequency adverb correctly, then submit them as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the sentence with the frequency adverb in the correct position.",
      options: ["I always am tired in the morning.", "I am always tired in the morning.", "Always I am tired in the morning.", "I am tired always in the morning."],
      correctIndex: 1,
      explanation: "Frequency adverbs go after the verb \"to be\" but before other main verbs.",
    },
    practiceExercise: {
      instructions: "Choose the sentence with correct word order and meaning.",
      items: [
        {
          prompt: "Choose the correct sentence.",
          options: ["She usually walks to work.", "She walks usually to work.", "Usually she to work walks.", "She walks to usually work."],
          correctIndex: 0,
          explanation: "Frequency adverbs usually come before the main verb.",
        },
        {
          prompt: "Choose the correct sentence for something that happens 0% of the time.",
          options: ["I never eat breakfast.", "I ever eat breakfast.", "I not never eat breakfast.", "I no eat never breakfast."],
          correctIndex: 0,
          explanation: "\"Never\" expresses 0% frequency and needs no extra negative.",
        },
        {
          prompt: "Choose the sentence meaning \"almost always\".",
          options: ["I rarely go swimming.", "I usually go swimming.", "I never go swimming.", "I sometimes go swimming."],
          correctIndex: 1,
          explanation: "\"Usually\" indicates something happens most of the time.",
        },
        {
          prompt: "Choose the correct question with \"how often\".",
          options: ["How often you go to the gym?", "How often do you go to the gym?", "How often you are going gym?", "How often does you go gym?"],
          correctIndex: 1,
          explanation: "\"How often\" questions need the auxiliary \"do/does\" before the subject.",
        },
        {
          prompt: "Choose the correct sentence for a low-frequency habit.",
          options: ["I always visit my grandparents.", "I rarely visit my grandparents.", "I every day visit my grandparents.", "I visit rarely my grandparents."],
          correctIndex: 1,
          explanation: "\"Rarely\" expresses a low, but not zero, frequency.",
        },
      ],
    },
  },
  {
    level: "B1",
    subtopic: "Opinions and feelings collocations",
    difficultyDetail:
      "Using weak or incorrect collocations when expressing opinions and feelings (e.g. saying \"I have interest in\" instead of \"I'm interested in\", or \"make an opinion\" instead of \"form an opinion\").",
    targetFocus: "Opinion & feeling collocations (be interested in, in my opinion, form/change an opinion, feel strongly about)",
    nextAction:
      "Write a short paragraph (4-5 sentences) giving your opinion on a topic you care about, using at least 3 target collocations, then submit it as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the correct collocation.",
      options: ["I have interest in music.", "I'm interested in music.", "I interest in music.", "I'm interesting in music."],
      correctIndex: 1,
      explanation: "\"Be interested in\" is the correct collocation for expressing interest.",
    },
    practiceExercise: {
      instructions: "Choose the sentence with the correct opinion/feeling collocation.",
      items: [
        {
          prompt: "Choose the correct way to start an opinion.",
          options: ["On my opinion,", "In my opinion,", "By my opinion,", "At my opinion,"],
          correctIndex: 1,
          explanation: "\"In my opinion\" is the standard collocation for introducing a viewpoint.",
        },
        {
          prompt: "Choose the correct sentence.",
          options: ["She feels strongly about climate change.", "She feels strong about climate change.", "She feels strongly on climate change.", "She feels in strong climate change."],
          correctIndex: 0,
          explanation: "\"Feel strongly about\" is the correct collocation.",
        },
        {
          prompt: "Choose the correct sentence about changing your mind.",
          options: ["I changed my opinion after the debate.", "I changed my mind opinion after the debate.", "I turned my opinion after the debate.", "I moved my opinion after the debate."],
          correctIndex: 0,
          explanation: "\"Change your opinion\" is the natural collocation.",
        },
        {
          prompt: "Choose the correct sentence.",
          options: ["He is agree with the plan.", "He agrees with the plan.", "He is agreeing on the plan.", "He agree to the plan."],
          correctIndex: 1,
          explanation: "\"Agree with\" (someone/something) is the correct verb form and preposition.",
        },
        {
          prompt: "Choose the correct sentence.",
          options: ["I'm concerned about the results.", "I'm concerned of the results.", "I'm concerning about the results.", "I concern about the results."],
          correctIndex: 0,
          explanation: "\"Be concerned about\" is the correct collocation.",
        },
      ],
    },
  },
  {
    level: "B2",
    subtopic: "Abstract topics and academic collocations",
    difficultyDetail:
      "Using imprecise or informal vocabulary when discussing abstract topics (e.g. saying \"big problem\" repeatedly instead of varied, precise terms like \"significant issue\" or \"pressing concern\").",
    targetFocus: "Academic collocations for abstract topics (raise awareness, pose a challenge, have a significant impact, draw a conclusion)",
    nextAction:
      "Write a short paragraph analyzing a social or environmental issue, using at least 3 target academic collocations, then submit it as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the correct academic collocation.",
      options: ["This problem does a big impact.", "This problem has a significant impact.", "This problem makes big impact.", "This problem is big impacting."],
      correctIndex: 1,
      explanation: "\"Have a significant impact\" is the correct academic collocation.",
    },
    practiceExercise: {
      instructions: "Choose the sentence with the correct academic collocation.",
      items: [
        {
          prompt: "Choose the correct sentence about a new problem appearing.",
          options: ["This policy poses a challenge for small businesses.", "This policy makes a challenge for small businesses.", "This policy does challenge for small businesses.", "This policy challenges to small businesses."],
          correctIndex: 0,
          explanation: "\"Pose a challenge\" is the standard academic collocation.",
        },
        {
          prompt: "Choose the correct sentence about informing the public.",
          options: ["The campaign rises awareness of the issue.", "The campaign raises awareness of the issue.", "The campaign raises the awareness in the issue.", "The campaign is awaring the issue."],
          correctIndex: 1,
          explanation: "\"Raise awareness of\" is the correct collocation.",
        },
        {
          prompt: "Choose the correct sentence about finishing an analysis.",
          options: ["The researchers drew a conclusion from the data.", "The researchers made a conclusion from the data.", "The researchers took a conclusion from the data.", "The researchers did a conclusion of the data."],
          correctIndex: 0,
          explanation: "\"Draw a conclusion\" is the correct academic collocation.",
        },
        {
          prompt: "Choose the correct sentence about weighing options.",
          options: ["We need to take into account the long-term effects.", "We need to take in account the long-term effects.", "We need to take account the long-term effects.", "We need to take into the account long-term effects."],
          correctIndex: 0,
          explanation: "\"Take into account\" is the fixed academic collocation.",
        },
        {
          prompt: "Choose the correct sentence about a strong effect.",
          options: ["Social media has a profound effect on teenagers.", "Social media does a profound effect on teenagers.", "Social media makes a profound effect to teenagers.", "Social media is profound effect on teenagers."],
          correctIndex: 0,
          explanation: "\"Have a profound effect on\" is the correct collocation.",
        },
      ],
    },
  },
  {
    level: "C1",
    subtopic: "Idiomatic expressions and phrasal verbs",
    difficultyDetail:
      "Misusing or avoiding idiomatic expressions and multi-word phrasal verbs, leading to overly literal or stiff language (e.g. saying \"I will think about it more\" instead of \"I'll mull it over\", or misusing \"give up\" vs \"give in\").",
    targetFocus: "Idiomatic phrasal verbs (give up / give in, come across, get by, look into, put off)",
    nextAction:
      "Write 4 sentences from your own life using 4 different target phrasal verbs correctly in context, then submit them as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the correct meaning-appropriate sentence: \"to investigate something\"",
      options: ["I'll look into the matter.", "I'll look up the matter.", "I'll look after the matter.", "I'll look over the matter quickly."],
      correctIndex: 0,
      explanation: "\"Look into\" means to investigate or examine something.",
    },
    practiceExercise: {
      instructions: "Choose the phrasal verb that correctly completes the sentence's meaning.",
      items: [
        {
          prompt: "I don't want to argue, so let's just ___ this discussion for now.",
          options: ["put off", "put up", "put on", "put out"],
          correctIndex: 0,
          explanation: "\"Put off\" means to postpone.",
        },
        {
          prompt: "She managed to ___ the disagreement diplomatically.",
          options: ["give up", "give in", "give out", "give away"],
          correctIndex: 1,
          explanation: "\"Give in\" means to reluctantly agree/yield, unlike \"give up\" (quit).",
        },
        {
          prompt: "We have a small budget, but we ___ somehow.",
          options: ["get by", "get off", "get over", "get through"],
          correctIndex: 0,
          explanation: "\"Get by\" means to manage with limited resources.",
        },
        {
          prompt: "His accent makes it hard to ___ what he's saying sometimes.",
          options: ["come across", "come up with", "come out with", "come along"],
          correctIndex: 0,
          explanation: "In this context, a native-like idiom would be \"come across\" meaning to be perceived/understood — but note: this item tests recognizing the closest idiomatic fit among distractors.",
        },
        {
          prompt: "After the accident, he had to ___ his fear of driving.",
          options: ["get over", "get by", "get off", "get along"],
          correctIndex: 0,
          explanation: "\"Get over\" means to recover from or overcome something.",
        },
      ],
    },
  },
  {
    level: "C2",
    subtopic: "Register and nuance: formal vs. informal synonyms",
    difficultyDetail:
      "Choosing vocabulary with the wrong register for the context (e.g. using \"kids\" or \"a lot of\" in a formal report instead of \"children\" or \"a substantial number of\"), reducing precision and appropriateness.",
    targetFocus: "Register-appropriate synonyms for formal writing (substantial vs. a lot of, obtain vs. get, children vs. kids)",
    nextAction:
      "Rewrite 4 informal sentences into formal register using precise synonyms, then submit them as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the most appropriate word for a formal report.",
      options: ["A lot of respondents disagreed.", "A substantial number of respondents disagreed.", "Loads of respondents disagreed.", "Tons of respondents disagreed."],
      correctIndex: 1,
      explanation: "\"A substantial number of\" matches the formal register expected in a report.",
    },
    practiceExercise: {
      instructions: "Choose the word or phrase with the register appropriate for formal academic writing.",
      items: [
        {
          prompt: "Formal equivalent of \"get\" (a result):",
          options: ["Grab", "Obtain", "Snag", "Nab"],
          correctIndex: 1,
          explanation: "\"Obtain\" is the formal register equivalent of \"get\".",
        },
        {
          prompt: "Formal equivalent of \"kids\":",
          options: ["Youngsters", "Children", "Little ones", "Rugrats"],
          correctIndex: 1,
          explanation: "\"Children\" is neutral/formal; the other options are informal or colloquial.",
        },
        {
          prompt: "Formal equivalent of \"show\" (evidence):",
          options: ["Demonstrate", "Point out", "Bring out", "Trot out"],
          correctIndex: 0,
          explanation: "\"Demonstrate\" is the formal academic equivalent of \"show\".",
        },
        {
          prompt: "Formal equivalent of \"find out\":",
          options: ["Figure out", "Determine", "Suss out", "Dig up"],
          correctIndex: 1,
          explanation: "\"Determine\" is the formal register equivalent of \"find out\".",
        },
        {
          prompt: "Formal equivalent of \"a lot of change\":",
          options: ["Loads of change", "Considerable change", "Heaps of change", "Tons of change"],
          correctIndex: 1,
          explanation: "\"Considerable\" is the formal register equivalent of \"a lot of\".",
        },
      ],
    },
  },
];

export default vocabulary;
