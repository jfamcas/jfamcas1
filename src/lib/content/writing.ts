import { LevelContent } from "../types";

const writing: LevelContent[] = [
  {
    level: "A1",
    subtopic: "Simple sentences with correct word order",
    difficultyDetail:
      "Writing sentences with incorrect basic word order (e.g. \"I like very much pizza\" instead of \"I like pizza very much\").",
    targetFocus: "Basic English word order: Subject + Verb + Object (+ adverb)",
    nextAction:
      "Write 4 simple sentences about your favorite things using correct Subject-Verb-Object word order, then submit them as evidence.",
    practiceExercise: {
      instructions: "Choose the sentence with correct word order.",
      items: [
        {
          prompt: "Choose the correct sentence.",
          options: ["I like very much pizza.", "I like pizza very much.", "Very much I like pizza.", "Pizza I like very much."],
          correctIndex: 1,
          explanation: "Standard order: Subject + Verb + Object + adverb phrase.",
        },
        {
          prompt: "Choose the correct sentence.",
          options: ["Every day plays football he.", "He plays every day football.", "He plays football every day.", "Football he plays every day."],
          correctIndex: 2,
          explanation: "Subject + Verb + Object, then time expression at the end.",
        },
        {
          prompt: "Choose the correct sentence.",
          options: ["My sister has a red car.", "My sister a red car has.", "Has my sister a red car.", "A red car my sister has."],
          correctIndex: 0,
          explanation: "Standard Subject + Verb + Object order.",
        },
        {
          prompt: "Choose the correct sentence.",
          options: ["Not I understand.", "I not understand.", "I don't understand.", "I understand not."],
          correctIndex: 2,
          explanation: "Negation in the present simple uses \"don't/doesn't\" + base verb.",
        },
        {
          prompt: "Choose the correct sentence.",
          options: ["We watch TV usually at night.", "We usually watch TV at night.", "Usually we TV watch at night.", "We watch usually TV at night."],
          correctIndex: 1,
          explanation: "The frequency adverb goes before the main verb; the time phrase goes at the end.",
        },
      ],
    },
  },
  {
    level: "A2",
    subtopic: "Linking ideas with and, but, because",
    difficultyDetail:
      "Writing disconnected short sentences instead of joining related ideas with basic connectors (and, but, because), making writing feel choppy.",
    targetFocus: "Basic connectors: and (addition), but (contrast), because (reason)",
    nextAction:
      "Combine 4 pairs of short sentences from your own experience using and/but/because, then submit them as evidence.",
    practiceExercise: {
      instructions: "Choose the connector that correctly joins the two ideas.",
      items: [
        {
          prompt: "I wanted to go out, ___ it was raining.",
          options: ["and", "but", "because", "so"],
          correctIndex: 1,
          explanation: "\"But\" shows contrast between wanting to go out and the rain stopping it.",
        },
        {
          prompt: "She stayed home ___ she was feeling sick.",
          options: ["and", "but", "because", "or"],
          correctIndex: 2,
          explanation: "\"Because\" introduces the reason for staying home.",
        },
        {
          prompt: "We bought bread ___ milk at the shop.",
          options: ["and", "but", "because", "so"],
          correctIndex: 0,
          explanation: "\"And\" simply adds one item to another.",
        },
        {
          prompt: "He studied hard, ___ he still failed the test.",
          options: ["and", "but", "because", "so"],
          correctIndex: 1,
          explanation: "\"But\" shows an unexpected contrast between studying hard and failing.",
        },
        {
          prompt: "I was late ___ the bus didn't come.",
          options: ["and", "but", "because", "or"],
          correctIndex: 2,
          explanation: "\"Because\" gives the reason for being late.",
        },
      ],
    },
  },
  {
    level: "B1",
    subtopic: "Paragraph organization: topic sentence + supporting details",
    difficultyDetail:
      "Writing paragraphs without a clear topic sentence, so the main point is unclear and supporting details feel unconnected to a central idea.",
    targetFocus: "Paragraph structure: one clear topic sentence followed by 2-3 supporting details",
    nextAction:
      "Write one paragraph (4-5 sentences) with a clear topic sentence followed by supporting details on a topic of your choice, then submit it as evidence.",
    practiceExercise: {
      instructions: "Choose the best topic sentence for the paragraph's supporting details.",
      items: [
        {
          prompt: "Supporting details: \"It has a large park, a river, and many cafes near the center.\" Which topic sentence fits best?",
          options: [
            "My city has many attractive features in its center.",
            "I went to the city yesterday.",
            "The weather was nice.",
            "I don't like traveling much.",
          ],
          correctIndex: 0,
          explanation: "This topic sentence introduces the general idea that the supporting details then explain.",
        },
        {
          prompt: "Supporting details: \"First, it saves money. Second, it's better for the environment. Third, it keeps you fit.\" Which topic sentence fits?",
          options: [
            "Cycling to work has several clear benefits.",
            "I bought a new bicycle last week.",
            "Cars are expensive to maintain.",
            "The weather affects my mood.",
          ],
          correctIndex: 0,
          explanation: "This topic sentence states the general claim (\"benefits\") that the following details support.",
        },
        {
          prompt: "Which sentence does NOT belong in a paragraph about \"the benefits of reading\"?",
          options: [
            "Reading improves vocabulary.",
            "Reading reduces stress.",
            "My neighbor recently painted his fence.",
            "Reading can improve focus and concentration.",
          ],
          correctIndex: 2,
          explanation: "This detail is unrelated to the topic sentence about the benefits of reading.",
        },
        {
          prompt: "Supporting details: \"It is quiet, affordable, and close to my job.\" Which topic sentence fits?",
          options: [
            "My new apartment is a great choice for me.",
            "I moved last month.",
            "The city is very crowded.",
            "I like cooking at home.",
          ],
          correctIndex: 0,
          explanation: "The topic sentence should introduce the general claim the details support.",
        },
        {
          prompt: "Which is the clearest topic sentence for a paragraph with details about diet, sleep, and exercise?",
          options: [
            "Yesterday I went for a run.",
            "There are several simple ways to improve your health.",
            "My friend is a doctor.",
            "I ate breakfast this morning.",
          ],
          correctIndex: 1,
          explanation: "This sentence introduces a general idea that diet, sleep, and exercise details can all support.",
        },
      ],
    },
  },
  {
    level: "B2",
    subtopic: "Cohesive devices for logical flow",
    difficultyDetail:
      "Overusing simple connectors (\"and\", \"so\") or omitting cohesive devices, making it hard for the reader to follow logical relationships like contrast, consequence, or addition between sentences.",
    targetFocus: "Cohesive devices (however, therefore, in addition, as a result, on the other hand)",
    nextAction:
      "Write 4 sentences that each connect two ideas using a different cohesive device, then submit them as evidence.",
    practiceExercise: {
      instructions: "Choose the cohesive device that correctly links the two sentences.",
      items: [
        {
          prompt: "The plan was well-researched. ___, it failed due to unforeseen circumstances.",
          options: ["In addition", "However", "For example", "Similarly"],
          correctIndex: 1,
          explanation: "\"However\" signals contrast between being well-researched and still failing.",
        },
        {
          prompt: "Sales dropped sharply. ___, the company had to cut staff.",
          options: ["As a result", "In contrast", "Similarly", "For instance"],
          correctIndex: 0,
          explanation: "\"As a result\" signals a consequence.",
        },
        {
          prompt: "Public transport is convenient. ___, it reduces traffic congestion.",
          options: ["On the other hand", "In addition", "Nevertheless", "Instead"],
          correctIndex: 1,
          explanation: "\"In addition\" adds a further supporting point.",
        },
        {
          prompt: "Some prefer working from home. ___, others miss the office environment.",
          options: ["Therefore", "As a result", "On the other hand", "In addition"],
          correctIndex: 2,
          explanation: "\"On the other hand\" introduces a contrasting viewpoint.",
        },
        {
          prompt: "The evidence was inconclusive. ___, the committee postponed its decision.",
          options: ["Therefore", "For example", "Similarly", "In addition"],
          correctIndex: 0,
          explanation: "\"Therefore\" signals a logical conclusion/consequence.",
        },
      ],
    },
  },
  {
    level: "C1",
    subtopic: "Register consistency in formal essays",
    difficultyDetail:
      "Mixing informal and formal register within the same piece of formal writing (e.g. using contractions or colloquial phrases in an academic essay), which undermines consistency and professionalism.",
    targetFocus: "Maintaining consistent formal register (no contractions, precise vocabulary, objective tone)",
    nextAction:
      "Revise one paragraph you've written to remove all contractions and informal phrases, keeping the register consistently formal, then submit before/after versions as evidence.",
    practiceExercise: {
      instructions: "Choose the sentence with consistent formal register.",
      items: [
        {
          prompt: "Choose the sentence appropriate for a formal essay.",
          options: [
            "It's pretty obvious that the policy didn't work.",
            "It is evident that the policy was not effective.",
            "The policy just didn't cut it, you know?",
            "Honestly, the policy was a total flop.",
          ],
          correctIndex: 1,
          explanation: "This option avoids contractions and colloquialisms, maintaining a formal, objective tone.",
        },
        {
          prompt: "Choose the sentence appropriate for a formal essay.",
          options: [
            "The data shows we should rethink stuff.",
            "The data suggests that the approach warrants reconsideration.",
            "The data's kind of confusing, honestly.",
            "The data don't really back this up.",
          ],
          correctIndex: 1,
          explanation: "This maintains formal vocabulary and subject-verb agreement without colloquial hedges.",
        },
        {
          prompt: "Choose the sentence appropriate for a formal essay.",
          options: [
            "Researchers can't agree on the cause.",
            "Researchers have not reached consensus on the cause.",
            "Researchers are like, totally split on this.",
            "No one really knows why, tbh.",
          ],
          correctIndex: 1,
          explanation: "This avoids contractions and informal filler while stating the same idea formally.",
        },
        {
          prompt: "Choose the sentence appropriate for a formal essay.",
          options: [
            "This isn't going to work out well.",
            "This approach is unlikely to succeed.",
            "This ain't gonna cut it.",
            "This is gonna be a problem, big time.",
          ],
          correctIndex: 1,
          explanation: "This uses precise, contraction-free formal language.",
        },
        {
          prompt: "Choose the sentence appropriate for a formal essay.",
          options: [
            "The results were kind of surprising.",
            "The results were somewhat unexpected.",
            "The results totally surprised everyone.",
            "The results were, like, shocking.",
          ],
          correctIndex: 1,
          explanation: "\"Somewhat unexpected\" is precise and register-appropriate, unlike the informal alternatives.",
        },
      ],
    },
  },
  {
    level: "C2",
    subtopic: "Nuanced argumentation and hedging language",
    difficultyDetail:
      "Overstating claims with absolute language (\"proves\", \"always\", \"definitely\") instead of using precise hedging language appropriate for nuanced academic or professional argumentation.",
    targetFocus: "Hedging language (suggests, may indicate, tends to, arguably, to some extent)",
    nextAction:
      "Rewrite 4 overstated claims using appropriate hedging language, then submit before/after versions as evidence.",
    practiceExercise: {
      instructions: "Choose the sentence with appropriately nuanced, hedged language for academic argumentation.",
      items: [
        {
          prompt: "Choose the more nuanced, defensible claim.",
          options: [
            "This proves that social media causes depression.",
            "This suggests a possible link between social media use and depression.",
            "Social media definitely causes depression in everyone.",
            "It is a fact that social media causes depression.",
          ],
          correctIndex: 1,
          explanation: "\"Suggests a possible link\" appropriately hedges a correlational finding rather than overstating causation.",
        },
        {
          prompt: "Choose the more nuanced, defensible claim.",
          options: [
            "The policy will always fail.",
            "The policy may struggle to succeed under certain conditions.",
            "The policy is guaranteed to fail.",
            "Everyone knows the policy will fail.",
          ],
          correctIndex: 1,
          explanation: "This uses hedging (\"may\", \"under certain conditions\") rather than absolute claims.",
        },
        {
          prompt: "Choose the more nuanced, defensible claim.",
          options: [
            "This data proves the theory beyond doubt.",
            "This data lends some support to the theory.",
            "This data is undeniable proof.",
            "No one can question this data.",
          ],
          correctIndex: 1,
          explanation: "\"Lends some support\" is an appropriately measured claim about evidence strength.",
        },
        {
          prompt: "Choose the more nuanced, defensible claim.",
          options: [
            "This approach is arguably more effective in certain contexts.",
            "This approach is always the best.",
            "This approach never fails.",
            "This is the only correct approach.",
          ],
          correctIndex: 0,
          explanation: "\"Arguably\" and \"in certain contexts\" appropriately qualify the claim.",
        },
        {
          prompt: "Choose the more nuanced, defensible claim.",
          options: [
            "The trend will definitely continue forever.",
            "The trend tends to persist, though exceptions exist.",
            "The trend is permanent.",
            "This trend can never change.",
          ],
          correctIndex: 1,
          explanation: "\"Tends to persist, though exceptions exist\" is a nuanced, defensible claim.",
        },
      ],
    },
  },
];

export default writing;
