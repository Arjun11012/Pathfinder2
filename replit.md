# Career Assessment App

## Overview
Full-stack psychometric career assessment web application for students. Identifies interests (RIASEC), personality traits (Big Five), strengths, and values, then recommends suitable career paths using weighted matching algorithms.

## Architecture
- **Frontend**: React + Vite + TanStack Query + Tailwind CSS v4 + Wouter routing + Framer Motion + Recharts
- **Backend**: Node.js / Express + TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Orange primary palette (HSL 17 100% 55%), Plus Jakarta Sans font, rounded-[2rem] cards

## Key Files
- `shared/schema.ts` - Drizzle ORM models (dimensionTypes, dimensions, questions, submissions, answers, assessmentResults)
- `server/routes.ts` - API endpoints (/api/questions, /api/submissions, /api/submit-answers, /api/results/:id)
- `server/storage.ts` - Database CRUD operations via Drizzle
- `server/scoring_engine.ts` - Calculates raw + normalized scores per dimension type
- `server/career_engine.ts` - Matches careers using weighted interest/personality/strength scoring
- `server/seed.ts` - Seeds 51 questions across 29 dimensions and 4 dimension types
- `client/src/pages/Home.tsx` - Landing page with hero + features
- `client/src/pages/Instructions.tsx` - Pre-assessment info + name/email form
- `client/src/pages/Assessment.tsx` - 51 questions, 5 per page, fetched from API
- `client/src/pages/Results.tsx` - Radar charts, strengths, values, career matches from API

## User Flow
1. Home -> Instructions (enter name/email, creates submission)
2. Assessment (answer 51 questions across 11 pages)
3. Submit -> Backend scores answers, matches careers, stores results
4. Results page shows RIASEC radar, Big Five radar, top strengths, core values, and top 5 career matches

## Database Tables
- `dimension_types` - interest, personality, strength, value
- `dimensions` - 29 dimensions (6 RIASEC + 5 Big Five + 10 strengths + 8 values)
- `questions` - 51 active questions
- `submissions` - user name/email + completion status
- `answers` - individual question responses (1-5 scale)
- `assessment_results` - scored JSON results + career matches
