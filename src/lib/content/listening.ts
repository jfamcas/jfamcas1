import { LevelContent } from "../types";

// Note: without audio playback, listening practice is simulated using written
// transcripts of spoken dialogue/monologue, framed explicitly as "listening" tasks.
const listening: LevelContent[] = [
  {
    level: "A1",
    subtopic: "Catching key words in slow, clear speech",
    difficultyDetail:
      "Missing key words (names, numbers, places) in short, slow spoken exchanges because of focusing on unfamiliar words instead of the important ones.",
    targetFocus: "Identifying key words (names, numbers, times) in short spoken exchanges",
    nextAction:
      "Find one short English audio or video clip (under 1 minute), write down 3 key words you heard, then submit your notes as evidence.",
    practiceExercise: {
      instructions: "Read the transcript of a short spoken exchange, then answer the question as if you had heard it.",
      items: [
        {
          prompt: "What time does the meeting start?",
          passage: "Transcript: \"The meeting starts at three o'clock in Room 12.\"",
          options: ["Two o'clock", "Three o'clock", "Twelve o'clock", "Room 3"],
          correctIndex: 1,
          explanation: "The key word \"three\" gives the meeting time.",
        },
        {
          prompt: "What is the speaker's name?",
          passage: "Transcript: \"Hi, my name's Anna, and I'm calling about the job advert.\"",
          options: ["Anna", "Job", "Advert", "Hi"],
          correctIndex: 0,
          explanation: "The speaker states her name directly: \"my name's Anna\".",
        },
        {
          prompt: "How many people are coming?",
          passage: "Transcript: \"There will be five of us coming to dinner tonight.\"",
          options: ["Three", "Four", "Five", "Six"],
          correctIndex: 2,
          explanation: "The key number \"five\" tells how many people are coming.",
        },
        {
          prompt: "Where is the bus stop?",
          passage: "Transcript: \"The bus stop is next to the pharmacy, near the corner.\"",
          options: ["Next to the pharmacy", "Inside the mall", "Behind the school", "Across the river"],
          correctIndex: 0,
          explanation: "The location keyword is \"next to the pharmacy\".",
        },
        {
          prompt: "What is the phone number's last digit mentioned?",
          passage: "Transcript: \"You can reach me at zero, seven, seven, nine.\"",
          options: ["Zero", "Seven", "Nine", "Eight"],
          correctIndex: 2,
          explanation: "The last number mentioned is \"nine\".",
        },
      ],
    },
  },
  {
    level: "A2",
    subtopic: "Following simple spoken instructions and directions",
    difficultyDetail:
      "Losing track of the correct sequence of steps when listening to simple spoken instructions or directions (e.g. mixing up \"turn left then right\" with \"turn right then left\").",
    targetFocus: "Sequencing spoken instructions and directions correctly",
    nextAction:
      "Listen to one short English direction-giving clip or ask someone to give you directions aloud, then write the steps in the correct order and submit them as evidence.",
    practiceExercise: {
      instructions: "Read the transcript of spoken directions, then answer the question as if you had heard it.",
      items: [
        {
          prompt: "What should you do first?",
          passage: "Transcript: \"First, turn left at the bank. Then go straight for two blocks.\"",
          options: ["Go straight for two blocks", "Turn left at the bank", "Turn right", "Stop at the bank"],
          correctIndex: 1,
          explanation: "\"First\" signals the initial step: turn left at the bank.",
        },
        {
          prompt: "In what order should you add the ingredients?",
          passage: "Transcript: \"Add the flour first, then the eggs, and finally the milk.\"",
          options: ["Milk, eggs, flour", "Flour, eggs, milk", "Eggs, flour, milk", "Flour, milk, eggs"],
          correctIndex: 1,
          explanation: "The sequence words \"first\", \"then\", \"finally\" give the order: flour, eggs, milk.",
        },
        {
          prompt: "What is the last step?",
          passage: "Transcript: \"Fill out the form, sign it, and finally hand it to the receptionist.\"",
          options: ["Fill out the form", "Sign it", "Hand it to the receptionist", "Call the office"],
          correctIndex: 2,
          explanation: "\"Finally\" marks the last step: hand it to the receptionist.",
        },
        {
          prompt: "What do you do before crossing the street?",
          passage: "Transcript: \"Before you cross the street, look both ways and wait for the green light.\"",
          options: ["Cross first", "Look both ways and wait for the green light", "Run quickly", "Call someone"],
          correctIndex: 1,
          explanation: "\"Before you cross\" signals what must happen prior: look both ways and wait.",
        },
        {
          prompt: "What is the second step?",
          passage: "Transcript: \"Turn on the machine, then press the green button, and after that select your program.\"",
          options: ["Select your program", "Turn on the machine", "Press the green button", "Turn off the machine"],
          correctIndex: 2,
          explanation: "The second step, after turning on the machine, is pressing the green button.",
        },
      ],
    },
  },
  {
    level: "B1",
    subtopic: "Understanding main points in natural-speed conversations",
    difficultyDetail:
      "Getting lost in natural-speed conversation and missing the overall point being discussed, even when individual words are understood.",
    targetFocus: "Identifying the main point/topic of a natural conversation",
    nextAction:
      "Listen to one short natural conversation clip (podcast excerpt, video) and write one sentence stating its main topic, then submit it as evidence.",
    practiceExercise: {
      instructions: "Read the transcript of a natural conversation, then answer the question as if you had heard it.",
      items: [
        {
          prompt: "What are the speakers mainly discussing?",
          passage:
            "Transcript: A: \"Did you see the game last night?\" B: \"Yeah, it was crazy, I can't believe they scored in the last minute.\" A: \"I know, I was shouting at the TV!\"",
          options: ["A cooking recipe", "A sports match", "A job interview", "A weather forecast"],
          correctIndex: 1,
          explanation: "References to \"the game\", scoring, and reacting to it indicate a sports match discussion.",
        },
        {
          prompt: "What is the main topic?",
          passage:
            "Transcript: A: \"I've been trying to eat healthier.\" B: \"Same, I cut out sugar last month.\" A: \"I still struggle with snacks though.\"",
          options: ["Traveling abroad", "Healthy eating habits", "Buying a car", "Learning a language"],
          correctIndex: 1,
          explanation: "The conversation centers around eating healthier and diet struggles.",
        },
        {
          prompt: "What is the main topic?",
          passage:
            "Transcript: A: \"How was the flight?\" B: \"Delayed by three hours, and then we lost a bag.\" A: \"Oh no, what a nightmare trip.\"",
          options: ["A difficult travel experience", "A new job", "A birthday party", "A cooking class"],
          correctIndex: 0,
          explanation: "Flight delays and lost luggage indicate the topic is a difficult travel experience.",
        },
        {
          prompt: "What is the main topic?",
          passage:
            "Transcript: A: \"I'm thinking about switching majors.\" B: \"Really? To what?\" A: \"Maybe computer science, I've always liked coding.\"",
          options: ["Choosing a university major", "Planning a vacation", "A sports injury", "Buying furniture"],
          correctIndex: 0,
          explanation: "The exchange is about deciding on a university major.",
        },
        {
          prompt: "What is the main topic?",
          passage:
            "Transcript: A: \"The landlord still hasn't fixed the heater.\" B: \"That's the third time you've called, right?\" A: \"Yes, I might have to contact a lawyer.\"",
          options: ["A dispute with a landlord", "A cooking mishap", "A new pet", "A school assignment"],
          correctIndex: 0,
          explanation: "Repeated complaints about a heater and mention of a lawyer signal a landlord dispute.",
        },
      ],
    },
  },
  {
    level: "B2",
    subtopic: "Following extended talks with unfamiliar vocabulary",
    difficultyDetail:
      "Losing the thread of an extended talk or lecture when encountering unfamiliar vocabulary, instead of using context to keep following the overall argument.",
    targetFocus: "Using context clues to keep following extended talks despite unfamiliar words",
    nextAction:
      "Listen to one short talk or lecture excerpt (5+ minutes) with unfamiliar vocabulary, and write down the main argument despite the unknown words, then submit it as evidence.",
    practiceExercise: {
      instructions: "Read the transcript excerpt, then answer the question using context to handle unfamiliar words.",
      items: [
        {
          prompt: "What is the speaker's main point, even without knowing every word?",
          passage:
            "Transcript: \"...this phenomenon, often called 'urban heat island effect', occurs because concrete and asphalt absorb and re-emit heat more than natural landscapes, making cities significantly warmer than surrounding rural areas...\"",
          options: [
            "Cities are cooler than rural areas.",
            "Building materials in cities cause them to be warmer than surrounding areas.",
            "Rural areas have more concrete than cities.",
            "The speaker is discussing food production.",
          ],
          correctIndex: 1,
          explanation: "Even without knowing every term, the context clarifies that city materials cause extra warmth.",
        },
        {
          prompt: "What is the main argument?",
          passage:
            "Transcript: \"...despite the initial skepticism from regulators, the biotech firm's novel therapy demonstrated efficacy comparable to existing treatments, but with markedly fewer side effects...\"",
          options: [
            "The new therapy failed completely.",
            "The new therapy works as well as existing ones with fewer side effects.",
            "Regulators fully supported the therapy from the start.",
            "The therapy has no side effects information available.",
          ],
          correctIndex: 1,
          explanation: "Context words \"efficacy comparable\" and \"fewer side effects\" indicate the therapy's relative success.",
        },
        {
          prompt: "What is being explained?",
          passage:
            "Transcript: \"...the algorithm's tendency to overfit the training data meant it performed poorly when exposed to new, unseen examples...\"",
          options: [
            "The algorithm performs equally well on all data.",
            "The algorithm performs worse on new data because it over-adapted to training data.",
            "The algorithm was never tested.",
            "The training data was insufficient in size.",
          ],
          correctIndex: 1,
          explanation: "\"Overfit\" plus \"performed poorly...on new, unseen examples\" gives the meaning through context.",
        },
        {
          prompt: "What is the speaker's main point?",
          passage:
            "Transcript: \"...although the merger was expected to yield significant synergies, integration challenges between the two corporate cultures ultimately eroded much of the anticipated value...\"",
          options: [
            "The merger exceeded all expectations.",
            "Cultural integration problems reduced the merger's expected benefits.",
            "The two companies had identical cultures.",
            "No challenges occurred during the merger.",
          ],
          correctIndex: 1,
          explanation: "\"Integration challenges...eroded much of the anticipated value\" signals the benefits were undermined.",
        },
        {
          prompt: "What is the main idea?",
          passage:
            "Transcript: \"...the committee's recommendations, while well-intentioned, failed to account for the logistical constraints faced by rural clinics...\"",
          options: [
            "The recommendations perfectly fit rural clinics' needs.",
            "The recommendations overlooked practical limitations of rural clinics.",
            "Rural clinics have no logistical constraints.",
            "The committee had no intentions at all.",
          ],
          correctIndex: 1,
          explanation: "\"Failed to account for the logistical constraints\" signals a mismatch between the plan and reality.",
        },
      ],
    },
  },
  {
    level: "C1",
    subtopic: "Understanding implied attitude and tone in speech",
    difficultyDetail:
      "Missing a speaker's implied attitude (sarcasm, hesitation, skepticism) conveyed through word choice and phrasing rather than stated directly.",
    targetFocus: "Detecting implied tone/attitude (sarcasm, skepticism, enthusiasm) in spoken language",
    nextAction:
      "Listen to one short interview or podcast clip and write down one moment where the speaker's tone implied something beyond their literal words, then submit it as evidence.",
    practiceExercise: {
      instructions: "Read the transcript excerpt and identify the speaker's implied attitude.",
      items: [
        {
          prompt: "What is the speaker's attitude?",
          passage: "Transcript: \"Oh sure, because THAT plan worked out so well last time.\"",
          options: ["Genuine praise", "Sarcasm/skepticism", "Neutral description", "Enthusiastic agreement"],
          correctIndex: 1,
          explanation: "The exaggerated \"THAT\" and ironic phrasing signal sarcasm, implying the plan did not work well.",
        },
        {
          prompt: "What is the speaker's attitude?",
          passage: "Transcript: \"I mean... I guess it's fine, if that's what everyone wants.\"",
          options: ["Enthusiastic support", "Reluctant, hesitant agreement", "Strong disagreement", "Complete indifference"],
          correctIndex: 1,
          explanation: "Hedges like \"I mean\", \"I guess\", and \"if that's what everyone wants\" signal reluctant agreement.",
        },
        {
          prompt: "What is the speaker's attitude?",
          passage: "Transcript: \"Well, isn't that convenient timing.\"",
          options: ["Genuine delight", "Implied suspicion/skepticism", "Total agreement", "Confusion"],
          correctIndex: 1,
          explanation: "The phrase \"isn't that convenient\" implies suspicion that the timing wasn't accidental.",
        },
        {
          prompt: "What is the speaker's attitude?",
          passage: "Transcript: \"Wow, I can't WAIT to sit through another three-hour meeting.\"",
          options: ["Genuine excitement", "Sarcastic dread", "Complete neutrality", "Confusion about the schedule"],
          correctIndex: 1,
          explanation: "The stressed \"WAIT\" combined with a negative context (long meeting) signals sarcasm.",
        },
        {
          prompt: "What is the speaker's attitude?",
          passage: "Transcript: \"Sure, if you say so.\"",
          options: ["Full agreement", "Polite but unconvinced doubt", "Strong enthusiasm", "Complete confusion"],
          correctIndex: 1,
          explanation: "\"If you say so\" implies polite doubt rather than genuine agreement.",
        },
      ],
    },
  },
  {
    level: "C2",
    subtopic: "Following fast, idiomatic native speech in debate or media",
    difficultyDetail:
      "Struggling to follow fast-paced native speech full of idioms, overlapping speech, and colloquial reductions typical of debates or unscripted media.",
    targetFocus: "Parsing idiomatic expressions and reduced/colloquial speech forms in fast native speech",
    nextAction:
      "Watch one unscripted native-speed debate or interview clip and write down 3 idiomatic expressions or reduced forms you heard, then submit them as evidence.",
    practiceExercise: {
      instructions: "Read the transcript excerpt of fast, idiomatic speech, then answer the question.",
      items: [
        {
          prompt: "What does \"that argument doesn't hold water\" mean?",
          passage: "Transcript: \"With all due respect, that argument just doesn't hold water.\"",
          options: ["The argument is very strong", "The argument is not valid/logical", "The argument is about water", "The argument is unfinished"],
          correctIndex: 1,
          explanation: "\"Doesn't hold water\" is an idiom meaning an argument isn't logically sound.",
        },
        {
          prompt: "What does \"let's not beat around the bush\" signal?",
          passage: "Transcript: \"Let's not beat around the bush here—the plan failed.\"",
          options: ["The speaker will speak directly and plainly", "The speaker will avoid the topic", "The speaker is talking about gardening", "The speaker is confused"],
          correctIndex: 0,
          explanation: "This idiom signals the speaker will get straight to the point.",
        },
        {
          prompt: "What does \"gonna\" represent in fast speech?",
          passage: "Transcript: \"I'm gonna need more evidence before I believe that.\"",
          options: ["\"Going to\" reduced in casual speech", "A separate word meaning \"maybe\"", "A mistake", "\"Got a\""],
          correctIndex: 0,
          explanation: "\"Gonna\" is the common reduced/colloquial form of \"going to\" in fast native speech.",
        },
        {
          prompt: "What does \"it's a moot point\" mean here?",
          passage: "Transcript: \"Whether we agree or not, it's a moot point now—the decision's already been made.\"",
          options: ["It's an important point to debate further", "It's no longer relevant to discuss", "It's a very confusing topic", "It's a new topic"],
          correctIndex: 1,
          explanation: "\"Moot point\" means the matter is no longer practically relevant to discuss.",
        },
        {
          prompt: "What does \"wanna\" represent?",
          passage: "Transcript: \"I wanna push back on that a little, if I can.\"",
          options: ["\"Want to\", reduced in fast casual speech", "\"Want a\", referring to an object", "An error in the transcript", "A different word entirely"],
          correctIndex: 0,
          explanation: "\"Wanna\" is the reduced colloquial form of \"want to\".",
        },
      ],
    },
  },
];

export default listening;
