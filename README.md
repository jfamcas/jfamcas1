# Action Plan Coach

A responsive web app that helps English learners identify one strength and
one difficulty, complete a short diagnostic, receive a personalized
10–15-minute action plan, practice in-app, submit evidence, and reflect on
their performance — all adapted to the student's CEFR level (A1–C2).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Prisma + SQLite
- Custom auth: bcrypt password hashing + JWT session cookie (`jose`)

## Getting started

```bash
npm install
cp .env.example .env   # then edit SESSION_SECRET for anything beyond local dev
npx prisma db push
npm run db:seed        # creates demo teacher/student accounts
npm run dev
```

Demo accounts (created by `npm run db:seed`):

- Teacher: `teacher@example.com` / `password123`
- Student: `student@example.com` / `password123`

## How it works

1. **Diagnostic** (`/student/diagnostic`) — a fixed set of 21 short items:
   one objectively-graded multiple-choice question per CEFR level (A1–C2)
   for Grammar, Vocabulary, and Reading (18 items), plus one self-rating
   question each for Writing, Listening, and Speaking (3 items). Scoring
   determines an overall CEFR level and identifies the student's strongest
   and weakest skill area (`src/lib/diagnosticEngine.ts`).

2. **Action plan generation** (`src/lib/planEngine.ts`) — combines the
   diagnosed difficulty area and CEFR level to produce a fully specific,
   measurable action plan with all required components: one specific
   difficulty, one measurable weekly goal, one immediate practice task,
   target grammar/vocabulary, repetition requirements, success criteria,
   self-assessment prompt, and one next action. Content for all 36
   (skill area × level) combinations lives in `src/lib/content/`.

3. **Practice** — an in-app multiple-choice exercise matching the plan's
   target grammar/vocabulary, with immediate per-item feedback.

4. **Evidence & reflection** — students submit written evidence of their
   practice and complete a structured self-assessment (confidence rating,
   whether the weekly goal was met, a specific example, and their next
   action). Meeting the goal marks the plan complete.

5. **Teacher dashboard** (`/teacher`) — one row per student showing their
   difficulty, assigned plan, completion status, submitted evidence,
   progress percentage, and a concrete recommended next step
   (`src/lib/teacherInsights.ts`).

UI copy (instructions, feedback language) adapts to the student's CEFR tier
(beginner/intermediate/advanced) via `src/lib/uiCopy.ts`.

## Project layout

```
src/
  app/            Next.js routes (pages + API routes)
  components/     Shared UI components
  lib/
    content/      CEFR-leveled diagnostic + practice content per skill area
    types.ts      Shared domain types (roles, CEFR levels, skill areas)
    diagnosticEngine.ts   Diagnostic question set + scoring
    planEngine.ts         Action plan field generation
    teacherInsights.ts    Progress % + recommended next step
    uiCopy.ts             CEFR-tier-adapted UI copy
    auth.ts / db.ts       Session + Prisma client
prisma/
  schema.prisma   Data model
  seed.ts         Demo data
```
