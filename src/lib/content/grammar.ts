import { LevelContent } from "../types";

const grammar: LevelContent[] = [
  {
    level: "A1",
    subtopic: "Present Simple: third-person -s ending",
    difficultyDetail:
      "Dropping the -s ending on present simple verbs with he/she/it (e.g. saying \"she like\" instead of \"she likes\").",
    targetFocus: "Present Simple, third-person singular (-s / -es endings)",
    nextAction:
      "Write 3 original sentences about a family member's daily routine using he/she + correct -s verb forms, then submit them as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the correct sentence.",
      options: ["She like coffee.", "She likes coffee.", "She liking coffee.", "She to like coffee."],
      correctIndex: 1,
      explanation: "Third-person singular subjects (he/she/it) require an -s on the verb in the present simple.",
    },
    practiceExercise: {
      instructions: "Choose the sentence with the correct present simple verb form.",
      items: [
        {
          prompt: "My brother ___ football every Saturday.",
          options: ["play", "plays", "playing", "played"],
          correctIndex: 1,
          explanation: "He/she/it + verb-s in the present simple.",
        },
        {
          prompt: "The shop ___ at 9 a.m.",
          options: ["open", "opens", "opening", "opened"],
          correctIndex: 1,
          explanation: "\"The shop\" is third-person singular, so the verb takes -s.",
        },
        {
          prompt: "My sister ___ to school by bus.",
          options: ["go", "goes", "going", "gone"],
          correctIndex: 1,
          explanation: "\"Go\" becomes \"goes\" for third-person singular.",
        },
        {
          prompt: "He ___ his teeth twice a day.",
          options: ["brush", "brushes", "brushing", "brushed"],
          correctIndex: 1,
          explanation: "Verbs ending in -sh add -es for third-person singular.",
        },
        {
          prompt: "Choose the correct sentence.",
          options: ["It rain a lot here.", "It rains a lot here.", "It raining a lot here.", "It rained a lot here now."],
          correctIndex: 1,
          explanation: "\"It\" is third-person singular, so \"rain\" becomes \"rains\".",
        },
      ],
    },
  },
  {
    level: "A2",
    subtopic: "Past Simple: regular vs. irregular verbs",
    difficultyDetail:
      "Adding -ed to irregular verbs (e.g. writing \"goed\" instead of \"went\", or \"buyed\" instead of \"bought\").",
    targetFocus: "Past Simple irregular verb forms (go, buy, see, have, eat, take)",
    nextAction:
      "Write a 4-sentence story about yesterday using at least 3 irregular past-simple verbs correctly, then submit it as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the correct sentence.",
      options: ["I goed to the market.", "I went to the market.", "I go to the market yesterday.", "I have went to the market."],
      correctIndex: 1,
      explanation: "\"Go\" is irregular: its past simple form is \"went\", not \"goed\".",
    },
    practiceExercise: {
      instructions: "Choose the correct past simple form of the irregular verb.",
      items: [
        {
          prompt: "Yesterday, we ___ pizza for dinner.",
          options: ["eated", "ate", "eat", "eating"],
          correctIndex: 1,
          explanation: "\"Eat\" is irregular: past simple is \"ate\".",
        },
        {
          prompt: "She ___ a new phone last week.",
          options: ["buyed", "bought", "buy", "buys"],
          correctIndex: 1,
          explanation: "\"Buy\" is irregular: past simple is \"bought\".",
        },
        {
          prompt: "They ___ a great movie on Friday.",
          options: ["seed", "saw", "see", "seen"],
          correctIndex: 1,
          explanation: "\"See\" is irregular: past simple is \"saw\".",
        },
        {
          prompt: "I ___ my keys this morning, so I was late.",
          options: ["losed", "lost", "lose", "loses"],
          correctIndex: 1,
          explanation: "\"Lose\" is irregular: past simple is \"lost\".",
        },
        {
          prompt: "We ___ a good time at the party.",
          options: ["haved", "had", "have", "having"],
          correctIndex: 1,
          explanation: "\"Have\" is irregular: past simple is \"had\".",
        },
      ],
    },
  },
  {
    level: "B1",
    subtopic: "Past Simple vs. Present Perfect",
    difficultyDetail:
      "Confusing Past Simple and Present Perfect when describing finished actions with a specific past time versus experiences/unfinished time periods (e.g. saying \"I have seen him yesterday\" instead of \"I saw him yesterday\").",
    targetFocus: "Past Simple (finished time) vs. Present Perfect (unfinished time / experience)",
    nextAction:
      "Write 5 sentences about your week: 2 using Past Simple with a specific time word, and 3 using Present Perfect for experiences, then submit them as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the correct sentence.",
      options: ["I have seen him yesterday.", "I saw him yesterday.", "I have see him yesterday.", "I did seen him yesterday."],
      correctIndex: 1,
      explanation: "A specific past time word (\"yesterday\") requires Past Simple, not Present Perfect.",
    },
    practiceExercise: {
      instructions: "Choose the sentence with the correct tense for the time reference given.",
      items: [
        {
          prompt: "___ to Paris three times.",
          options: ["I went", "I have been", "I have go", "I was been"],
          correctIndex: 1,
          explanation: "No specific time is given, and it's a life experience, so Present Perfect is correct.",
        },
        {
          prompt: "She ___ her homework at 6 p.m. last night.",
          options: ["has finished", "finished", "has finish", "finish"],
          correctIndex: 1,
          explanation: "A specific past time (\"at 6 p.m. last night\") requires Past Simple.",
        },
        {
          prompt: "They ___ that restaurant yet.",
          options: ["didn't try", "haven't tried", "hasn't tried", "don't tried"],
          correctIndex: 1,
          explanation: "\"Yet\" with an unfinished time period (up to now) requires Present Perfect.",
        },
        {
          prompt: "We ___ this movie already this month.",
          options: ["saw", "have seen", "has seen", "did see"],
          correctIndex: 1,
          explanation: "\"This month\" (unfinished period) + \"already\" signals Present Perfect.",
        },
        {
          prompt: "He ___ university in 2019.",
          options: ["has graduated", "graduated", "have graduated", "was graduate"],
          correctIndex: 1,
          explanation: "A specific finished year requires Past Simple.",
        },
      ],
    },
  },
  {
    level: "B2",
    subtopic: "First vs. Second Conditional",
    difficultyDetail:
      "Mixing First Conditional (real/likely future) and Second Conditional (hypothetical/unreal present) structures, e.g. saying \"If I will win, I would celebrate\" instead of choosing one consistent conditional form.",
    targetFocus: "First Conditional (if + present, will + base) vs. Second Conditional (if + past, would + base)",
    nextAction:
      "Write 4 conditional sentences: 2 First Conditional about realistic plans, and 2 Second Conditional about hypothetical situations, then submit them as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the correct sentence for a hypothetical, unreal situation.",
      options: ["If I win the lottery, I will buy a house.", "If I won the lottery, I would buy a house.", "If I will win the lottery, I would buy a house.", "If I would win the lottery, I will buy a house."],
      correctIndex: 1,
      explanation: "For a hypothetical/unlikely situation, use Second Conditional: if + past simple, would + base verb.",
    },
    practiceExercise: {
      instructions: "Choose the grammatically consistent conditional sentence.",
      items: [
        {
          prompt: "If it rains tomorrow, ___ at home.",
          options: ["I would stay", "I will stay", "I stay", "I stayed"],
          correctIndex: 1,
          explanation: "A realistic future possibility uses First Conditional: will + base verb.",
        },
        {
          prompt: "If I were you, ___ that job offer.",
          options: ["I will accept", "I would accept", "I accept", "I am accepting"],
          correctIndex: 1,
          explanation: "\"If I were you\" is a classic Second Conditional structure: would + base verb.",
        },
        {
          prompt: "If she studies harder, she ___ the exam.",
          options: ["would pass", "will pass", "passed", "is passing"],
          correctIndex: 1,
          explanation: "A likely real future result uses First Conditional.",
        },
        {
          prompt: "If we had more time, we ___ the whole city.",
          options: ["will explore", "would explore", "explore", "explored"],
          correctIndex: 1,
          explanation: "\"If we had\" (past simple) signals Second Conditional: would + base verb.",
        },
        {
          prompt: "If you don't leave now, you ___ the train.",
          options: ["would miss", "will miss", "missed", "are missed"],
          correctIndex: 1,
          explanation: "A realistic future consequence uses First Conditional.",
        },
      ],
    },
  },
  {
    level: "C1",
    subtopic: "Passive Voice in formal/academic writing",
    difficultyDetail:
      "Overusing active voice in formal contexts where passive voice is more appropriate to emphasize the action or object rather than the (often unknown or irrelevant) agent, e.g. writing \"Someone conducted the experiment\" instead of \"The experiment was conducted.\"",
    targetFocus: "Passive Voice (be + past participle) for formal/academic register",
    nextAction:
      "Rewrite 4 active-voice sentences about a process or study into passive voice, then submit them as evidence.",
    diagnosticQuestion: {
      prompt: "Choose the sentence most appropriate for a formal research report.",
      options: [
        "Someone collected the data over six months.",
        "The data was collected over a period of six months.",
        "We were collecting the data for six months by someone.",
        "The data collected six months by someone.",
      ],
      correctIndex: 1,
      explanation: "Formal/academic writing favors passive voice when the agent is unknown or unimportant.",
    },
    practiceExercise: {
      instructions: "Choose the correctly formed passive-voice sentence.",
      items: [
        {
          prompt: "Rewrite in passive voice: \"They built the bridge in 1990.\"",
          options: ["The bridge built in 1990.", "The bridge was built in 1990.", "The bridge is built in 1990.", "The bridge has build in 1990."],
          correctIndex: 1,
          explanation: "Past simple passive: was/were + past participle.",
        },
        {
          prompt: "Rewrite in passive voice: \"Researchers are analyzing the results.\"",
          options: ["The results are being analyzed.", "The results are analyzed being.", "The results being analyzed.", "The results analyze."],
          correctIndex: 0,
          explanation: "Present continuous passive: are/is being + past participle.",
        },
        {
          prompt: "Rewrite in passive voice: \"They will announce the results tomorrow.\"",
          options: ["The results will be announced tomorrow.", "The results will announce tomorrow.", "The results are announced will tomorrow.", "The results will being announced tomorrow."],
          correctIndex: 0,
          explanation: "Future passive: will be + past participle.",
        },
        {
          prompt: "Rewrite in passive voice: \"The committee has approved the proposal.\"",
          options: ["The proposal has approved.", "The proposal has been approved.", "The proposal is approved has.", "The proposal had approve."],
          correctIndex: 1,
          explanation: "Present perfect passive: has/have been + past participle.",
        },
        {
          prompt: "Choose the sentence best suited to a formal lab report.",
          options: ["We heated the sample to 100°C.", "The sample was heated to 100°C.", "Someone heated the sample.", "The sample heating to 100°C."],
          correctIndex: 1,
          explanation: "Formal scientific writing conventionally uses passive voice to foreground the procedure, not the person.",
        },
      ],
    },
  },
  {
    level: "C2",
    subtopic: "Reported Speech with modal and tense shifts",
    difficultyDetail:
      "Failing to correctly shift modal verbs and tenses when reporting speech across time (e.g. keeping \"can\" as \"can\" instead of shifting to \"could\", or misreporting conditionals and perfect modals).",
    targetFocus: "Reported speech: modal shifts (can→could, will→would, must→had to) and tense backshift",
    nextAction:
      "Take 4 direct-speech quotes and rewrite them as reported speech with correct modal and tense shifts, then submit them as evidence.",
    diagnosticQuestion: {
      prompt: "She said, \"I can finish it by Friday.\" Report this correctly.",
      options: [
        "She said she can finish it by Friday.",
        "She said she could finish it by Friday.",
        "She said she can finished it by Friday.",
        "She said she is able finish it by Friday.",
      ],
      correctIndex: 1,
      explanation: "In reported speech, \"can\" typically shifts to \"could\" when the reporting verb is in the past.",
    },
    practiceExercise: {
      instructions: "Choose the correctly reported version of the direct speech.",
      items: [
        {
          prompt: "He said, \"I will call you tomorrow.\" → He said ___",
          options: ["he will call me tomorrow.", "he would call me the next day.", "he would call me tomorrow.", "he will called me the next day."],
          correctIndex: 1,
          explanation: "\"Will\" shifts to \"would\", and \"tomorrow\" shifts to \"the next day\" in reported speech.",
        },
        {
          prompt: "\"You must submit the form today,\" she told him. → She told him ___",
          options: ["he must submit the form that day.", "he had to submit the form that day.", "he must submitted the form today.", "he has to submit the form today."],
          correctIndex: 1,
          explanation: "Obligation \"must\" typically shifts to \"had to\" when reporting past obligations.",
        },
        {
          prompt: "\"I may visit next week,\" he said. → He said ___",
          options: ["he may visit next week.", "he might visit the following week.", "he may visited next week.", "he might visits next week."],
          correctIndex: 1,
          explanation: "\"May\" shifts to \"might\", and \"next week\" shifts to \"the following week\".",
        },
        {
          prompt: "\"We have finished the report,\" they said. → They said ___",
          options: ["they have finished the report.", "they had finished the report.", "they has finished the report.", "they finished have the report."],
          correctIndex: 1,
          explanation: "Present perfect backshifts to past perfect in reported speech.",
        },
        {
          prompt: "\"I must have left my phone at home,\" she said. → She said ___",
          options: [
            "she must have left her phone at home.",
            "she must had left her phone at home.",
            "she had to have left her phone at home.",
            "she must leave her phone at home.",
          ],
          correctIndex: 0,
          explanation: "Perfect modals of deduction (\"must have + past participle\") stay the same in reported speech.",
        },
      ],
    },
  },
];

export default grammar;
