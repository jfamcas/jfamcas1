import { LevelContent } from "../types";

const reading: LevelContent[] = [
  {
    level: "A1",
    subtopic: "Locating specific facts in short signs and notices",
    difficultyDetail:
      "Missing key facts (time, place, price) in very short texts like signs and notices because of skimming without focusing on numbers and keywords.",
    targetFocus: "Scanning short notices for specific facts (times, prices, locations)",
    nextAction:
      "Find one real English sign, label, or notice (online or nearby) and write down the 3 key facts it contains, then submit it as evidence.",
    diagnosticQuestion: {
      prompt: "Read the sign and answer the question.",
      passage: "SHOP HOURS: Monday–Friday 9:00–18:00. Closed on Sundays.",
      options: ["The shop is open on Sunday.", "The shop closes at 18:00.", "The shop opens at 6 p.m.", "The shop is open every day."],
      correctIndex: 1,
      explanation: "The sign states the shop is open until 18:00 and is closed on Sundays.",
    },
    practiceExercise: {
      instructions: "Read each short text and choose the correct fact.",
      items: [
        {
          prompt: "What time does the train leave?",
          passage: "TRAIN TO LONDON: Platform 4, departs 10:15.",
          options: ["10:15", "4:00", "Platform 10", "15:00"],
          correctIndex: 0,
          explanation: "The notice states the train departs at 10:15.",
        },
        {
          prompt: "How much does the ticket cost?",
          passage: "MUSEUM ENTRY: Adults £12, Children £6, Family ticket £30.",
          options: ["£6", "£12", "£30", "Free"],
          correctIndex: 1,
          explanation: "The sign lists the adult ticket price as £12.",
        },
        {
          prompt: "Where should visitors park?",
          passage: "PARKING FOR VISITORS: Use the car park behind the building, not the front entrance.",
          options: ["In front of the building", "Behind the building", "On the street", "There is no parking"],
          correctIndex: 1,
          explanation: "The notice specifies parking is behind the building.",
        },
        {
          prompt: "What day is the shop closed?",
          passage: "OPEN 7 DAYS A WEEK except public holidays.",
          options: ["Sunday", "Saturday", "Public holidays", "Never closed"],
          correctIndex: 2,
          explanation: "The sign says it's open every day except public holidays.",
        },
        {
          prompt: "What is the room number?",
          passage: "MEETING TODAY: Room 204, 3rd floor, starts at 2 p.m.",
          options: ["2", "204", "3", "14"],
          correctIndex: 1,
          explanation: "The notice states the meeting is in Room 204.",
        },
      ],
    },
  },
  {
    level: "A2",
    subtopic: "Understanding short personal messages",
    difficultyDetail:
      "Missing the sender's main request or feeling in short informal messages (texts, notes, emails) because of unfamiliar everyday phrases.",
    targetFocus: "Identifying purpose and key request in short informal messages",
    nextAction:
      "Find or write a short English message (text/email) and summarize its main request in one sentence, then submit it as evidence.",
    diagnosticQuestion: {
      prompt: "What does Maria want Tom to do?",
      passage: "Hi Tom, can you pick up milk and bread on your way home? Thanks! Maria",
      options: ["Cook dinner", "Buy milk and bread", "Clean the house", "Call her later"],
      correctIndex: 1,
      explanation: "Maria's message directly asks Tom to pick up milk and bread.",
    },
    practiceExercise: {
      instructions: "Read each short message and choose the correct answer.",
      items: [
        {
          prompt: "Why is the writer texting?",
          passage: "Hey! Running 10 minutes late, sorry! See you soon at the cafe.",
          options: ["To cancel the meeting", "To say they will arrive late", "To change the location", "To ask for directions"],
          correctIndex: 1,
          explanation: "The message says the writer is late but still coming.",
        },
        {
          prompt: "What does the note ask the reader to do?",
          passage: "Please water the plants while I'm away this weekend. Key is under the mat.",
          options: ["Feed the cat", "Water the plants", "Clean the kitchen", "Collect the mail"],
          correctIndex: 1,
          explanation: "The note explicitly requests watering the plants.",
        },
        {
          prompt: "How does the writer feel?",
          passage: "I'm so excited about the trip next week! Can't wait to see you all.",
          options: ["Nervous", "Excited", "Angry", "Bored"],
          correctIndex: 1,
          explanation: "The words \"so excited\" and \"can't wait\" show excitement.",
        },
        {
          prompt: "What is being confirmed?",
          passage: "Just confirming our appointment tomorrow at 3 p.m. at the dentist's office.",
          options: ["A cancelled appointment", "An appointment tomorrow at 3 p.m.", "A new phone number", "A change of doctor"],
          correctIndex: 1,
          explanation: "The message confirms an appointment time.",
        },
        {
          prompt: "What does the writer need?",
          passage: "Could you send me the address again? I lost the paper you gave me.",
          options: ["A phone number", "The address", "Directions to work", "Money"],
          correctIndex: 1,
          explanation: "The writer asks for the address to be sent again.",
        },
      ],
    },
  },
  {
    level: "B1",
    subtopic: "Identifying main idea and supporting details in short articles",
    difficultyDetail:
      "Confusing a supporting detail for the main idea when reading short articles, leading to an inaccurate summary of the text.",
    targetFocus: "Distinguishing main idea from supporting details in short articles",
    nextAction:
      "Read one short English news article and write one sentence stating its main idea, separate from the details, then submit it as evidence.",
    diagnosticQuestion: {
      prompt: "What is the main idea of this paragraph?",
      passage:
        "Many cities are adding more bike lanes to reduce traffic and pollution. In Amsterdam, bike lanes cover most major streets. In Bogotá, new lanes were added last year alone. These changes are helping more people choose bikes over cars.",
      options: [
        "Amsterdam has more bike lanes than Bogotá.",
        "Cities are expanding bike lanes to cut traffic and pollution.",
        "Bogotá added new lanes last year.",
        "People in Amsterdam prefer bikes to cars.",
      ],
      correctIndex: 1,
      explanation: "The specific city examples are supporting details for the main idea about cities expanding bike lanes.",
    },
    practiceExercise: {
      instructions: "Read each short passage and choose its main idea.",
      items: [
        {
          prompt: "What is the main idea?",
          passage:
            "Remote work has grown rapidly since 2020. Some companies report higher productivity, while others struggle with communication. Overall, most employees say they prefer having the option to work from home.",
          options: [
            "All companies are more productive with remote work.",
            "Remote work has grown, and most employees prefer having the option.",
            "Communication problems only happen in remote teams.",
            "Employees dislike working from home.",
          ],
          correctIndex: 1,
          explanation: "The passage's overall point is growth in remote work and employee preference for it, despite mixed company experiences.",
        },
        {
          prompt: "What is the main idea?",
          passage:
            "Sleep affects memory, mood, and even weight. Teenagers need about 9 hours a night, but many get far less due to school and screen time. Experts recommend consistent sleep schedules to improve overall health.",
          options: [
            "Teenagers only need 5 hours of sleep.",
            "Screens are the only cause of poor sleep.",
            "Sleep strongly affects health, and consistent schedules can help teens get enough.",
            "Memory is unrelated to sleep.",
          ],
          correctIndex: 2,
          explanation: "The passage centers on sleep's broad impact on health and a practical recommendation.",
        },
        {
          prompt: "What is the main idea?",
          passage:
            "The cafe near my office recently switched to reusable cups. At first, some customers complained about the extra step of returning cups, but most now say they don't mind, and the cafe has cut its waste significantly.",
          options: [
            "Customers are still angry about reusable cups.",
            "The cafe switched to reusable cups, reducing waste despite early complaints.",
            "The cafe is closing soon.",
            "Reusable cups increased the cafe's costs.",
          ],
          correctIndex: 1,
          explanation: "The overall point is the switch's success in reducing waste, with the complaints as a supporting detail.",
        },
        {
          prompt: "What is the main idea?",
          passage:
            "Learning a language takes regular practice. Studies show that 20 minutes a day is more effective than 3 hours once a week. Consistency, not just total time, seems to matter most.",
          options: [
            "3 hours a week is the best way to learn a language.",
            "Consistent daily practice is more effective than occasional long sessions.",
            "Language learning takes no effort.",
            "Studies disagree on how to learn languages.",
          ],
          correctIndex: 1,
          explanation: "The main idea is about consistency mattering more than total practice time.",
        },
        {
          prompt: "What is the main idea?",
          passage:
            "Urban gardens are becoming popular in large cities. They provide fresh vegetables, but more importantly, residents say gardening improves their mental well-being and builds community connections.",
          options: [
            "Urban gardens only provide vegetables.",
            "Urban gardens are popular mainly for their community and well-being benefits.",
            "Cities are banning gardens.",
            "Vegetables from gardens are more expensive.",
          ],
          correctIndex: 1,
          explanation: "The passage emphasizes well-being and community as the key benefits, beyond just vegetables.",
        },
      ],
    },
  },
  {
    level: "B2",
    subtopic: "Recognizing writer's opinion vs. fact",
    difficultyDetail:
      "Struggling to separate objective facts from the writer's opinions or evaluative language within an article, which leads to misreading persuasive texts as purely neutral.",
    targetFocus: "Distinguishing factual statements from opinion/evaluative language in articles",
    nextAction:
      "Read one opinion article and list 2 facts and 2 opinions from it side by side, then submit your list as evidence.",
    diagnosticQuestion: {
      prompt: "Which sentence expresses an opinion, not a fact?",
      passage:
        "The company reported a 12% increase in profits this year. This is clearly the best result in the industry, and other companies should be embarrassed by their poor performance.",
      options: [
        "The company reported a 12% increase in profits this year.",
        "This is clearly the best result in the industry.",
        "The report was published this year.",
        "Profits increased by 12%.",
      ],
      correctIndex: 1,
      explanation: "\"Clearly the best\" is a subjective evaluation, not a verifiable fact.",
    },
    practiceExercise: {
      instructions: "Read each sentence and decide whether it is fact or opinion.",
      items: [
        {
          prompt: "Which is an opinion?",
          options: [
            "The bridge was completed in 2021.",
            "This is undoubtedly the ugliest bridge in the country.",
            "The bridge is 500 meters long.",
            "The bridge cost 20 million dollars.",
          ],
          correctIndex: 1,
          explanation: "\"Undoubtedly the ugliest\" is a subjective judgment.",
        },
        {
          prompt: "Which is a fact?",
          options: [
            "This is the greatest novel ever written.",
            "The novel was published in 1932.",
            "Everyone should read this brilliant novel.",
            "This book is far superior to the author's other work.",
          ],
          correctIndex: 1,
          explanation: "A publication date is a verifiable, objective fact.",
        },
        {
          prompt: "Which sentence signals opinion through evaluative language?",
          options: [
            "The film runs for 128 minutes.",
            "The film was released in three countries.",
            "The film is a shocking waste of talent.",
            "The film features five main actors.",
          ],
          correctIndex: 2,
          explanation: "\"Shocking waste of talent\" is evaluative, subjective language.",
        },
        {
          prompt: "Which is a fact?",
          options: [
            "This policy is obviously a disaster.",
            "The policy takes effect next January.",
            "The policy is far too harsh to be fair.",
            "Critics rightly despise this policy.",
          ],
          correctIndex: 1,
          explanation: "An effective date is objective, verifiable information.",
        },
        {
          prompt: "Which is an opinion?",
          options: [
            "The restaurant opened in March.",
            "The restaurant seats 40 people.",
            "This is easily the best restaurant in town.",
            "The restaurant is located downtown.",
          ],
          correctIndex: 2,
          explanation: "\"Easily the best\" is a subjective claim, not a fact.",
        },
      ],
    },
  },
  {
    level: "C1",
    subtopic: "Inferring implied meaning in extended articles",
    difficultyDetail:
      "Missing implied conclusions or unstated assumptions in longer, more complex articles, relying only on explicitly stated information.",
    targetFocus: "Inferencing: drawing conclusions from implied, unstated information",
    nextAction:
      "Read one long-form English article and write down one conclusion the writer implies but never states directly, then submit it as evidence.",
    diagnosticQuestion: {
      prompt: "What can you infer from this passage?",
      passage:
        "The factory's profits doubled last quarter, right after it moved production to a country with far lower wage costs. The CEO declined to comment on working conditions at the new site.",
      options: [
        "The factory improved its machinery.",
        "The profit increase may be linked to lower labor costs, and the CEO may be avoiding scrutiny of conditions.",
        "The CEO is very transparent about operations.",
        "Wages increased at the new site.",
      ],
      correctIndex: 1,
      explanation: "The juxtaposition of the move to lower wages, the profit jump, and the CEO's silence implies a connection the text doesn't state directly.",
    },
    practiceExercise: {
      instructions: "Read each passage and choose the best-supported inference.",
      items: [
        {
          prompt: "What can you infer?",
          passage:
            "Ticket sales for the concert sold out within minutes, and scalpers were reselling them online for ten times the original price by the next morning.",
          options: [
            "The concert was cancelled.",
            "Demand for tickets far exceeded supply.",
            "The venue lowered ticket prices.",
            "The artist refunded all tickets.",
          ],
          correctIndex: 1,
          explanation: "Instant sellouts and high resale prices imply demand vastly exceeded available tickets.",
        },
        {
          prompt: "What can you infer?",
          passage:
            "The politician avoided answering the reporter's question three times, instead redirecting to unrelated achievements from years earlier.",
          options: [
            "The politician answered clearly.",
            "The politician may be trying to avoid discussing a sensitive topic.",
            "The reporter asked an easy question.",
            "The achievements were recent.",
          ],
          correctIndex: 1,
          explanation: "Repeated deflection implies discomfort or avoidance around the topic.",
        },
        {
          prompt: "What can you infer?",
          passage:
            "Since the new manager arrived, three senior employees have resigned, and the team's project deadlines have slipped for the first time in years.",
          options: [
            "The new manager improved morale.",
            "The new manager's arrival may be linked to declining team performance.",
            "The company hired more staff.",
            "Deadlines were always missed before.",
          ],
          correctIndex: 1,
          explanation: "The timing correlation implies a possible causal link the text doesn't state outright.",
        },
        {
          prompt: "What can you infer?",
          passage:
            "The report highlighted record rainfall this year, alongside a sharp, unexplained rise in insurance claims for flood damage in the same region.",
          options: [
            "Insurance claims are unrelated to rainfall.",
            "The rise in claims is likely connected to the record rainfall.",
            "Flooding did not occur this year.",
            "Insurance companies reduced their prices.",
          ],
          correctIndex: 1,
          explanation: "The pairing of record rainfall with a claims spike implies a likely causal connection.",
        },
        {
          prompt: "What can you infer?",
          passage:
            "The startup's website removed its pricing page the same week two competitors announced free tiers of their product.",
          options: [
            "The startup may be reconsidering its pricing strategy in response to competitors.",
            "The startup went out of business.",
            "The competitors raised their prices.",
            "The startup is unaffected by competition.",
          ],
          correctIndex: 0,
          explanation: "The timing implies the pricing page removal is a reaction to competitor moves.",
        },
      ],
    },
  },
  {
    level: "C2",
    subtopic: "Evaluating tone, bias, and argument structure",
    difficultyDetail:
      "Failing to detect subtle rhetorical techniques (loaded language, selective evidence, false balance) that reveal a text's bias or weak argument structure.",
    targetFocus: "Critical reading: identifying rhetorical bias and evaluating argument strength",
    nextAction:
      "Read one opinion piece or editorial and identify one rhetorical technique (e.g. loaded language, selective evidence) it uses, then submit your analysis as evidence.",
    diagnosticQuestion: {
      prompt: "Which technique does this passage use to bias the reader?",
      passage:
        "Naturally, any sensible person can see that this reckless policy will destroy jobs, while its so-called 'supporters' cling to outdated ideas that ordinary citizens have long abandoned.",
      options: [
        "Neutral, balanced reporting",
        "Loaded language and dismissive framing of opposing views",
        "Purely statistical evidence",
        "A direct quotation from an expert",
      ],
      correctIndex: 1,
      explanation: "Words like \"naturally\", \"reckless\", and \"so-called\" are loaded language that frames opposition dismissively.",
    },
    practiceExercise: {
      instructions: "Read each excerpt and identify the rhetorical technique used.",
      items: [
        {
          prompt: "Identify the technique.",
          passage:
            "Of course, everyone with common sense agrees that this outdated law must be scrapped immediately.",
          options: ["Loaded language / false consensus", "Objective statistic", "Balanced counterargument", "Direct citation"],
          correctIndex: 0,
          explanation: "\"Everyone with common sense agrees\" falsely implies universal consensus while dismissing dissent.",
        },
        {
          prompt: "Identify the technique.",
          passage:
            "The report cites only the three studies that support its conclusion, while ignoring the dozen others that found no effect.",
          options: ["Selective evidence", "Full disclosure", "Random sampling", "Peer review"],
          correctIndex: 0,
          explanation: "Citing only supportive studies while omitting contradicting ones is selective evidence.",
        },
        {
          prompt: "Identify the technique.",
          passage:
            "To be fair to both sides, we'll give equal time to the scientist's data and to the unfounded claims of a single blogger.",
          options: ["False balance", "Strong empirical support", "Objective analysis", "Peer consensus"],
          correctIndex: 0,
          explanation: "Presenting a fringe claim as equally credible to established evidence is false balance.",
        },
        {
          prompt: "Identify the technique.",
          passage:
            "Anyone who opposes this plan clearly doesn't care about the future of our children.",
          options: ["Straw man / emotional appeal", "Neutral summary", "Statistical evidence", "Direct quotation"],
          correctIndex: 0,
          explanation: "This mischaracterizes opposition as not caring, an emotional straw-man appeal rather than addressing their actual argument.",
        },
        {
          prompt: "Identify the technique.",
          passage:
            "The devastating, catastrophic failure of this so-called 'reform' proves what critics knew all along.",
          options: ["Loaded/emotive language", "Precise statistic", "Balanced tone", "Direct evidence citation"],
          correctIndex: 0,
          explanation: "\"Devastating, catastrophic\" and \"so-called\" are emotionally loaded words that signal bias rather than neutral description.",
        },
      ],
    },
  },
];

export default reading;
