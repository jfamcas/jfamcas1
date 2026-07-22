import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const teacher = await prisma.user.upsert({
    where: { email: "teacher@example.com" },
    update: {},
    create: {
      name: "Ms. Rivera",
      email: "teacher@example.com",
      passwordHash,
      role: "TEACHER",
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@example.com" },
    update: {},
    create: {
      name: "Alex Chen",
      email: "student@example.com",
      passwordHash,
      role: "STUDENT",
    },
  });

  const existingDiagnostic = await prisma.diagnosticAttempt.findFirst({
    where: { studentId: student.id },
  });

  if (!existingDiagnostic) {
    const diagnostic = await prisma.diagnosticAttempt.create({
      data: {
        studentId: student.id,
        cefrLevel: "B1",
        strengthArea: "VOCABULARY",
        difficultyArea: "GRAMMAR",
        scoresJson: JSON.stringify({
          GRAMMAR: 50,
          VOCABULARY: 83,
          READING: 67,
          WRITING: 60,
          LISTENING: 60,
          SPEAKING: 40,
        }),
      },
    });

    const plan = await prisma.actionPlan.create({
      data: {
        studentId: student.id,
        diagnosticId: diagnostic.id,
        cefrLevel: "B1",
        difficultyArea: "GRAMMAR",
        difficultyDetail:
          "Confusing Past Simple and Present Perfect when describing finished actions with a specific past time versus experiences/unfinished time periods (e.g. saying \"I have seen him yesterday\" instead of \"I saw him yesterday\").",
        weeklyGoal:
          'By next Tuesday, score at least 4/5 (80%) on two separate practice attempts targeting "Past Simple vs. Present Perfect".',
        practiceTaskTitle: "Practice now: Past Simple vs. Present Perfect",
        practiceTaskDetail:
          "Choose the sentence with the correct tense for the time reference given. This 5-item exercise takes about 5-7 minutes — do it now.",
        targetFocus: "Past Simple (finished time) vs. Present Perfect (unfinished time / experience)",
        repetitionRequirement:
          "Repeat this 5-item exercise 3 times this week, on 3 different days (not back-to-back).",
        successCriteria:
          'You have succeeded when you score at least 4/5 (80%) on at least 2 of your 3 attempts, and can correctly use "Past Simple (finished time) vs. Present Perfect (unfinished time / experience)" in one piece of your own original writing without checking a reference.',
        selfAssessmentPrompt:
          'After each attempt, rate your confidence (1-5) using "Past Simple vs. Present Perfect" correctly, and write down one specific example from the exercise where you got it right or wrong.',
        nextAction:
          "Write 5 sentences about your week: 2 using Past Simple with a specific time word, and 3 using Present Perfect for experiences, then submit them as evidence.",
        status: "IN_PROGRESS",
        practiceAttempts: {
          create: [
            { itemsTotal: 5, itemsCorrect: 3 },
            { itemsTotal: 5, itemsCorrect: 4 },
          ],
        },
        evidence: {
          create: [
            {
              type: "Written response",
              content:
                "1. I saw my grandmother last weekend.\n2. I have already finished my homework.\n3. She has never been to Japan.",
            },
          ],
        },
      },
    });

    console.log(`Seeded plan ${plan.id} for ${student.email}`);
  }

  console.log("Seed complete.");
  console.log(`Teacher login: ${teacher.email} / password123`);
  console.log(`Student login: ${student.email} / password123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
