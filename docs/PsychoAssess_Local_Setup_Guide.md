# PsychoAssess: Complete Local Setup & Full-Stack Guide
## How to Download, Set Up, and Run This Project Locally in VS Code

**For:** React developers new to backend/Node.js  
**Prerequisite:** Basic React knowledge  
**Date:** March 2026

---

# PART 1: Environment Setup

## 1.1 Software You Need Installed

Before touching any code, make sure these are on your computer:

### Node.js (v18 or v20 recommended)

Node.js is the engine that runs JavaScript outside the browser. Your backend (Express server) runs on Node.js.

**Download:** https://nodejs.org (choose the LTS version)

**Verify installation:**

```bash
node -v
# Expected output: v20.x.x (any version 18+ works)

npm -v
# Expected output: 10.x.x (comes bundled with Node.js)
```

If either command says "command not found", Node.js is not installed or not in your system PATH.

### VS Code

**Download:** https://code.visualstudio.com

Recommended extensions to install inside VS Code:
- **ESLint** — catches JavaScript/TypeScript mistakes
- **Prettier** — auto-formats code
- **Thunder Client** — test API endpoints without leaving VS Code (alternative to Postman)

### PostgreSQL (Database)

This project uses PostgreSQL to store questions, answers, and results.

**Download:** https://www.postgresql.org/download/

During installation:
- Remember the **password** you set for the `postgres` user
- Default port is **5432** (don't change it)
- After installation, verify:

```bash
psql --version
# Expected: psql (PostgreSQL) 16.x
```

**Alternative:** Use a free cloud PostgreSQL database:
- **Neon** (https://neon.tech) — free tier, no installation needed
- **Supabase** (https://supabase.com) — free tier with dashboard

### Git (Optional but Recommended)

```bash
git --version
# If not installed: https://git-scm.com/downloads
```

## 1.2 Quick Checklist

```
[  ] Node.js v18+ installed       → node -v
[  ] npm v9+ installed            → npm -v
[  ] VS Code installed
[  ] PostgreSQL installed          → psql --version
[  ] Git installed (optional)      → git --version
```

---

# PART 2: Project Structure Explanation

## 2.1 How This Full-Stack Project Is Organized

Unlike a simple React app (which has one folder), a full-stack app has **multiple layers**:

```
project-root/
|
+-- server/              ← BACKEND (Node.js + Express)
|   +-- index.ts         ← Server entry point
|   +-- routes.ts        ← API endpoint definitions
|   +-- storage.ts       ← Database operations
|   +-- scoring_engine.ts← Score calculation logic
|   +-- career_engine.ts ← Career matching logic
|   +-- seed.ts          ← Database seeding script
|
+-- shared/              ← SHARED CODE (used by both frontend & backend)
|   +-- schema.ts        ← Database table definitions + validation
|
+-- client/              ← FRONTEND (React + Vite)
|   +-- src/
|   |   +-- pages/       ← Page components (Home, Assessment, Results)
|   |   +-- components/  ← Reusable UI components
|   |   +-- lib/         ← API client utilities
|   +-- index.html       ← HTML template
|
+-- package.json         ← Project dependencies & scripts
+-- tsconfig.json        ← TypeScript configuration
+-- drizzle.config.ts    ← Database ORM configuration
```

## 2.2 Why Frontend and Backend Are Separate

Think of a restaurant:
- **Frontend (React)** = the dining area where customers sit (what users see)
- **Backend (Express)** = the kitchen where food is prepared (where logic runs)
- **Database (PostgreSQL)** = the pantry where ingredients are stored (where data lives)

The customer (user) never goes into the kitchen directly. They place an order (HTTP request), the kitchen prepares it (processes data), and sends the plate back (HTTP response).

## 2.3 How They Communicate

```
Browser (React on port 5173)
    |
    |  HTTP Request: POST /api/submit-answers
    |  Body: { submissionId: 5, answers: [...] }
    |
    v
Server (Express on port 5000)
    |
    |  SQL Query: INSERT INTO answers ...
    |
    v
Database (PostgreSQL on port 5432)
```

### What Are Ports?

A port is like an apartment number in a building. Your computer (the building) has 65,535 ports. Different services use different ports:

| Service     | Default Port | URL                         |
|------------|-------------|------------------------------|
| React (Vite)| 5173       | http://localhost:5173        |
| Express API | 5000       | http://localhost:5000        |
| PostgreSQL  | 5432       | (not accessed via browser)   |

### What Is localhost?

`localhost` means "this computer." When you type `http://localhost:5000`, you're saying: "Connect to port 5000 on MY computer."

It's the same as `http://127.0.0.1:5000`.

**Important:** In this project, both the React frontend and the Express API run on the **same port (5000)** using Vite's dev server middleware. This means you only need to start one server, not two.

---

# PART 3: Import Project into VS Code

## Step-by-Step: Getting the Code

### Option A: Download ZIP from Replit

1. Open your Replit project
2. Click the three dots menu (⋮) in the file panel
3. Select **"Download as ZIP"**
4. Save the ZIP file to your computer (e.g., Desktop)
5. **Right-click** the ZIP file → **Extract All** (Windows) or **double-click** (Mac)
6. You now have a folder like `psychoassess-main/`

### Option B: Use Git (if project is on GitHub)

```bash
git clone https://github.com/yourusername/psychoassess.git
cd psychoassess
```

### Opening in VS Code

1. Open VS Code
2. Click **File → Open Folder** (or press `Ctrl+K Ctrl+O`)
3. Navigate to the extracted project folder
4. Select the **root folder** (the one containing `package.json`)
5. Click **"Select Folder"**

You should now see the full project tree in the VS Code sidebar:

```
EXPLORER
  > client/
  > server/
  > shared/
    .gitignore
    drizzle.config.ts
    package.json
    tsconfig.json
```

### Open the Terminal in VS Code

Press `` Ctrl+` `` (backtick) or go to **Terminal → New Terminal**.

This opens a command line at the bottom of VS Code, already pointing to your project folder.

---

# PART 4: Backend Setup

## 4.1 Install Dependencies

In the VS Code terminal, run:

```bash
npm install
```

### What Does `npm install` Do?

It reads `package.json` and downloads every package listed under `dependencies` and `devDependencies` into a folder called `node_modules/`.

**package.json** is like a recipe card — it lists all the ingredients (packages) your project needs:

```json
{
  "dependencies": {
    "express": "^4.21.x",       // Web framework
    "drizzle-orm": "^0.38.x",   // Database ORM
    "zod": "^3.24.x",           // Input validation
    "pg": "^8.x.x"              // PostgreSQL driver
  },
  "devDependencies": {
    "typescript": "^5.x.x",     // TypeScript compiler
    "tsx": "^4.x.x",            // Runs TypeScript directly
    "vite": "^6.x.x"            // Frontend build tool
  }
}
```

**node_modules/** is the folder where all downloaded packages live. It can be huge (hundreds of MB) — that's normal. Never edit files inside it. Never commit it to Git.

## 4.2 Set Up the Database

### Create a PostgreSQL Database

Open a new terminal and run:

```bash
# Connect to PostgreSQL as the default user
psql -U postgres

# Inside the psql shell, create a database:
CREATE DATABASE psychoassess;

# Exit psql:
\q
```

### Set the DATABASE_URL Environment Variable

Create a file called `.env` in the project root:

```bash
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/psychoassess
```

Replace `YOUR_PASSWORD` with the password you set during PostgreSQL installation.

**What is DATABASE_URL?**

It's a connection string that tells your app how to connect to the database:

```
postgresql://USERNAME:PASSWORD@HOST:PORT/DATABASE_NAME
             postgres  mypass   localhost 5432 psychoassess
```

### Push the Schema to the Database

```bash
npx drizzle-kit push
```

This reads your table definitions from `shared/schema.ts` and creates the actual tables in PostgreSQL. You'll see output like:

```
[✓] Created table dimension_types
[✓] Created table dimensions
[✓] Created table questions
[✓] Created table submissions
[✓] Created table answers
[✓] Created table assessment_results
```

### Seed the Database with Questions

```bash
npx tsx server/seed.ts
```

This populates:
- 4 dimension types (interest, personality, strength, value)
- 29 dimensions (Realistic, Investigative, Openness, etc.)
- 51 assessment questions

## 4.3 Start the Server

```bash
npm run dev
```

You should see:

```
10:30:00 AM [express] serving on port 5000
```

### How to Verify It's Working

Open a browser and go to: **http://localhost:5000/api/questions**

You should see a JSON response with all 51 questions. If you see this, your backend is running correctly.

Alternatively, test with curl in a new terminal:

```bash
curl http://localhost:5000/api/questions | head -c 200
```

## 4.4 Common Backend Errors and Fixes

### Error: "EADDRINUSE: address already in use 0.0.0.0:5000"

**What it means:** Another process is already using port 5000.

**Fix (Windows):**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**Fix (Mac/Linux):**
```bash
lsof -i :5000
kill -9 <PID>
```

### Error: "MODULE_NOT_FOUND: Cannot find module 'express'"

**What it means:** Dependencies aren't installed.

**Fix:**
```bash
npm install
```

### Error: "DATABASE_URL is not set"

**What it means:** The `.env` file is missing or the variable isn't set.

**Fix:** Create a `.env` file in the project root with your `DATABASE_URL`.

### Error: "connection refused" or "ECONNREFUSED"

**What it means:** PostgreSQL is not running.

**Fix (Windows):** Open Services app → find "postgresql" → Start it.

**Fix (Mac):**
```bash
brew services start postgresql
```

**Fix (Linux):**
```bash
sudo systemctl start postgresql
```

---

# PART 5: Frontend Setup

## 5.1 Understanding the Dev Server

In this project, **you do NOT need a separate terminal for the frontend**. The `npm run dev` command starts both:
- The Express API server (handles `/api/*` routes)
- The Vite dev server (serves React files, handles hot reload)

Both run on **port 5000** together. Vite is integrated into the Express server as middleware during development.

### What Is Vite?

Vite is a modern build tool for React (replacement for Webpack/Create React App). It's much faster because it uses native ES modules.

- In **development**: Vite serves your React code with hot module replacement (changes appear instantly without refreshing)
- In **production**: Vite bundles your React code into optimized static files

### Why One Port Instead of Two?

Many tutorials show React on port 3000 and Express on port 5000. This creates CORS issues (more on that later). Our project avoids this by running both on port 5000:

```
Traditional Setup (two ports):
  React (port 3000) --CORS--> Express (port 5000)
  ❌ Requires CORS configuration
  ❌ Two terminals needed

Our Project (one port):
  Vite + Express (port 5000)
  ✓ No CORS issues
  ✓ One terminal needed
  ✓ API calls use relative URLs (/api/questions)
```

## 5.2 Accessing the Application

After running `npm run dev`, open your browser to:

**http://localhost:5000**

You'll see the PsychoAssess home page. Everything is served from one server.

---

# PART 6: Connecting Frontend to Backend

## 6.1 How the Frontend Makes API Requests

In `client/src/lib/queryClient.ts`, there's a helper function:

```typescript
export async function apiRequest(method: string, url: string, body?: any) {
  const response = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Request failed");
  }

  return response;
}
```

**How it's used in components:**

```typescript
// In Instructions.tsx — creating a submission session
const response = await apiRequest("POST", "/api/submissions", {
  userName: "John Doe",
  userEmail: "john@example.com",
});
const submission = await response.json();
// submission = { id: 5, userName: "John Doe", ... }

// In Assessment.tsx — submitting all answers
const response = await apiRequest("POST", "/api/submit-answers", {
  submissionId: 5,
  answers: [
    { questionId: 1, scoreValue: 4 },
    { questionId: 2, scoreValue: 5 },
    // ... 51 total answers
  ],
});
```

**Key insight:** The URL is `/api/submissions`, not `http://localhost:5000/api/submissions`. Because frontend and backend run on the same port, we use **relative URLs**. The browser automatically prepends the current origin.

## 6.2 What Is CORS?

CORS (Cross-Origin Resource Sharing) is a browser security feature. It blocks requests from one origin to a different origin:

```
Same Origin (allowed by default):
  http://localhost:5000 → http://localhost:5000/api/questions  ✓

Cross Origin (blocked by default):
  http://localhost:3000 → http://localhost:5000/api/questions  ✗
  (different port = different origin)
```

**Our project avoids CORS entirely** because everything runs on port 5000.

If you ever build a project with separate ports, you'd add CORS to Express:

```typescript
import cors from 'cors';
app.use(cors({ origin: 'http://localhost:3000' }));
```

## 6.3 What Is TanStack Query?

The project uses **TanStack Query** (React Query) for data fetching. It provides:
- **Automatic caching:** Fetched data is cached so repeated page visits are instant
- **Loading/error states:** Built-in `isLoading` and `isError` flags
- **Refetching:** Automatically refetches stale data

```typescript
// In Assessment.tsx
const { data, isLoading, error } = useQuery({
  queryKey: ["/api/questions"],
  queryFn: async () => {
    const res = await apiRequest("GET", "/api/questions");
    return res.json();
  },
});
// data.questions = [{id: 1, text: "...", ...}, ...]
```

---

# PART 7: Full Request Flow Explanation

## What Happens When the User Clicks "Complete Assessment"

Here is the **exact sequence** of events, step by step:

```
+------------------+
| 1. USER CLICKS   |
| "Complete        |
|  Assessment"     |
+--------+---------+
         |
         v
+--------+---------+
| 2. REACT builds  |
| JSON payload:    |
| {                |
|  submissionId: 5,|
|  answers: [      |
|   {qId:1, s:4},  |
|   {qId:2, s:5},  |
|   ...51 total    |
|  ]               |
| }                |
+--------+---------+
         |
         | HTTP POST /api/submit-answers
         | Content-Type: application/json
         v
+--------+---------+
| 3. EXPRESS       |
| receives request |
|                  |
| express.json()   |
| middleware parses|
| JSON into        |
| req.body object  |
+--------+---------+
         |
         v
+--------+---------+
| 4. ROUTE HANDLER |
| in routes.ts     |
|                  |
| Zod validates:   |
| - submissionId   |
|   is a number    |
| - answers is     |
|   array of 51    |
| - each scoreValue|
|   is 1-5         |
+--------+---------+
         |
         v
+--------+---------+
| 5. STORAGE LAYER |
| in storage.ts    |
|                  |
| Clears old data  |
| (retake support) |
| Inserts 51 new   |
| answer rows      |
| into PostgreSQL  |
+--------+---------+
         |
         v
+--------+---------+
| 6. SCORING       |
| ENGINE           |
| scoring_engine.ts|
|                  |
| Loops through    |
| 51 answers,      |
| groups by        |
| dimension type,  |
| normalizes to    |
| 0-100% scale     |
+--------+---------+
         |
         v
+--------+---------+
| 7. CAREER        |
| ENGINE           |
| career_engine.ts |
|                  |
| Compares user    |
| profile against  |
| 12 career        |
| templates using  |
| weighted formula |
| Returns top 5    |
+--------+---------+
         |
         v
+--------+---------+
| 8. SAVE RESULTS  |
| storage.ts       |
|                  |
| INSERT into      |
| assessment_      |
| results table    |
| as JSONB         |
+--------+---------+
         |
         | HTTP 200 OK
         | JSON Response:
         | { normalizedScores,
         |   careerMatches: [{
         |     name: "Data Scientist",
         |     matchPercentage: 85
         |   }, ...] }
         v
+--------+---------+
| 9. REACT         |
| receives response|
|                  |
| Navigates to     |
| /results?sid=5   |
|                  |
| Results.tsx      |
| fetches GET      |
| /api/results/5   |
|                  |
| Renders radar    |
| charts + career  |
| cards            |
+------------------+
```

### How to Narrate This in an Interview

"When the user completes the assessment, the React frontend collects all 51 answers into a JSON payload and sends an HTTP POST request to the Express server. The server first validates the input using Zod schemas to ensure all answers are present and score values are between 1 and 5. It then stores the answers in PostgreSQL and runs two computation engines in sequence: the scoring engine normalizes raw Likert-scale responses into percentages across 29 dimensions, and the career matching engine calculates weighted compatibility scores against 12 career profiles. The top 5 career matches are returned as JSON, and React renders them as interactive cards with radar charts."

---

# PART 8: How to Build From Scratch

If you wanted to recreate this entire project from zero, here's the exact order:

## Phase 1: Backend Foundation (Days 1-2)

```bash
# 1. Create project folder
mkdir psychoassess && cd psychoassess

# 2. Initialize Node.js project
npm init -y

# 3. Install backend dependencies
npm install express pg drizzle-orm zod drizzle-zod
npm install -D typescript tsx drizzle-kit @types/express

# 4. Create TypeScript config
npx tsc --init

# 5. Create folder structure
mkdir server shared
```

## Phase 2: Data Model (Day 2)

```
Write shared/schema.ts:
  → Define 6 database tables using Drizzle ORM
  → Define Zod validation schemas
  → Export TypeScript types
```

**Why data model first?** Everything else depends on your data structure. If you change a table later, you'll need to update routes, storage, and frontend.

## Phase 3: Database Layer (Day 3)

```
Write server/storage.ts:
  → Define IStorage interface with all CRUD methods
  → Implement DatabaseStorage class
  → Export singleton instance

Push schema to database:
  → npx drizzle-kit push

Seed reference data:
  → Write server/seed.ts
  → Run npx tsx server/seed.ts
```

## Phase 4: API Routes (Day 3-4)

```
Write server/routes.ts:
  → GET /api/questions
  → POST /api/submissions
  → POST /api/submit-answers
  → GET /api/results/:id

Test each endpoint:
  → Use Thunder Client, Postman, or curl
  → Verify responses are correct JSON
```

**Testing with curl:**

```bash
# Test questions endpoint
curl http://localhost:5000/api/questions

# Test creating a submission
curl -X POST http://localhost:5000/api/submissions \
  -H "Content-Type: application/json" \
  -d '{"userName":"Test User","userEmail":"test@test.com"}'

# Test submitting answers (after creating submission)
curl -X POST http://localhost:5000/api/submit-answers \
  -H "Content-Type: application/json" \
  -d '{"submissionId":1,"answers":[{"questionId":1,"scoreValue":4},...]}'
```

## Phase 5: Business Logic (Day 4-5)

```
Write server/scoring_engine.ts:
  → Implement Likert scale accumulation
  → Implement normalization formula
  → Test with sample data

Write server/career_engine.ts:
  → Define career profiles with weights
  → Implement weighted matching formula
  → Test match calculations by hand
```

## Phase 6: Frontend (Days 5-8)

```
Set up React with Vite:
  → npm create vite@latest client -- --template react-ts
  → Install dependencies: wouter, recharts, @tanstack/react-query

Build pages in order:
  1. Home.tsx (landing page)
  2. Instructions.tsx (name/email form → POST /api/submissions)
  3. Assessment.tsx (fetch questions → display 5 per page → submit)
  4. Results.tsx (fetch results → render charts + career cards)
```

## Phase 7: Integration & Polish (Days 8-10)

```
Connect everything:
  → Wire up API calls in each page
  → Handle loading and error states
  → Add retake assessment flow
  → Test complete user journey end-to-end
```

### The Development Workflow

```
1. Write code
2. Save file
3. Check terminal for errors
4. Check browser for result
5. If error → read the error message carefully → fix → repeat
6. If working → move to next feature
```

---

# PART 9: Common Beginner Mistakes

## Mistake 1: Running Frontend but Backend Not Running

**Symptom:** React loads but all API calls fail with "Failed to fetch"

**Fix:** Make sure `npm run dev` is running in your terminal. Check for the message "serving on port 5000".

## Mistake 2: Wrong Port Number

**Symptom:** "This site can't be reached" in browser

**Fix:** Check your terminal output for the actual port. It should say `serving on port 5000`. Open `http://localhost:5000`.

## Mistake 3: Forgetting `npm install`

**Symptom:** `Error: Cannot find module 'express'`

**Fix:** Run `npm install` in the project root. This downloads all dependencies.

## Mistake 4: Not Using async/await

**Symptom:** API responses are `Promise { <pending> }` instead of actual data

**Wrong:**
```typescript
const data = fetch('/api/questions');
console.log(data); // Promise { <pending> }
```

**Right:**
```typescript
const response = await fetch('/api/questions');
const data = await response.json();
console.log(data); // { questions: [...], totalCount: 51 }
```

## Mistake 5: CORS Error

**Symptom:** Browser console shows "Access to fetch at ... has been blocked by CORS policy"

**When it happens:** Only if your frontend and backend run on different ports.

**Fix:** In our project, this doesn't happen because everything runs on port 5000. If you modify the setup to use separate ports, add CORS middleware to Express.

## Mistake 6: Incorrect API URL

**Symptom:** 404 Not Found response

**Wrong:**
```typescript
fetch('http://localhost:5000/api/question')   // missing 's'
fetch('/questions')                           // missing '/api' prefix
```

**Right:**
```typescript
fetch('/api/questions')
```

## Mistake 7: Not Setting DATABASE_URL

**Symptom:** Server crashes with "DATABASE_URL is not set"

**Fix:** Create a `.env` file in the project root:
```
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/psychoassess
```

## Mistake 8: PostgreSQL Not Running

**Symptom:** "ECONNREFUSED 127.0.0.1:5432"

**Fix:** Start the PostgreSQL service on your computer (it doesn't auto-start on all systems).

## Mistake 9: Editing Files in node_modules

**Symptom:** Changes disappear after running `npm install`

**Rule:** Never edit anything in `node_modules/`. It's auto-generated from `package.json`.

## Mistake 10: Not Reading Error Messages

This is the most important mistake. **Always read the full error message.** It usually tells you exactly what's wrong and where:

```
Error: Cannot find module './scoring_engine'
  at server/routes.ts:6:1
```

This tells you: the file `scoring_engine` is missing, and the error is in `routes.ts` line 6.

---

# PART 10: Interview Confidence Section

## How to Answer Common Interview Questions

### "How did you run this project locally?"

"I cloned the project, ran `npm install` to download dependencies, set up a PostgreSQL database with the connection string in an environment variable, pushed the database schema using Drizzle Kit, seeded it with 51 assessment questions, and started the dev server with `npm run dev`. The Express backend and React frontend both run on port 5000 using Vite's dev server middleware."

### "How do the frontend and backend communicate?"

"The React frontend makes HTTP requests to the Express backend using the Fetch API. All API endpoints are under the `/api` prefix — for example, `GET /api/questions` returns the assessment questions and `POST /api/submit-answers` sends all 51 answers for scoring. Because both run on the same port, we use relative URLs and don't need CORS configuration. Data is exchanged as JSON."

### "How does the backend server start?"

"The entry point is `server/index.ts`. It creates an Express application, registers middleware for JSON parsing and request logging, loads all API route handlers from `routes.ts`, sets up an error handling middleware, and starts listening on port 5000. In development mode, it also attaches the Vite dev server for serving the React frontend with hot module replacement."

### "What happens when the API is called?"

"When a request comes in, it passes through the middleware chain: `express.json()` parses the JSON body, then the logging middleware records the request. The Express router matches the URL to the correct handler in `routes.ts`. The handler validates input with Zod, calls the storage layer for database operations, and if it's the answer submission endpoint, it also runs the scoring engine and career matching engine before returning the response."

### "How are dependencies managed?"

"Dependencies are listed in `package.json` under two sections: `dependencies` for runtime packages like Express and Drizzle, and `devDependencies` for build tools like TypeScript and Vite. Running `npm install` downloads them all into `node_modules/`. The `package-lock.json` file pins exact versions so every developer gets identical packages."

### "Explain the database setup."

"We use PostgreSQL with Drizzle ORM. The schema is defined in TypeScript in `shared/schema.ts` — tables like `questions`, `submissions`, `answers`, and `assessment_results`. Drizzle Kit's `push` command syncs the TypeScript definitions to the actual database tables. The schema file is shared between frontend and backend so both sides agree on data types."

### "What is the project's architecture?"

"It's a layered architecture. The schema layer defines data models shared across the stack. The storage layer (`storage.ts`) handles all database CRUD operations through an interface called `IStorage`. The routes layer (`routes.ts`) handles HTTP requests and calls storage methods. Business logic is isolated in two pure functions: the scoring engine normalizes Likert-scale responses across 29 psychological dimensions, and the career engine computes weighted match percentages against 12 career profiles."

### "How would you deploy this to production?"

"Replit handles deployment with one click — it builds the React frontend into static files, runs the Express server, provisions a PostgreSQL database, and provides a public URL with TLS. For manual deployment, I'd use a platform like Railway or Render: push to GitHub, connect the repo, set the DATABASE_URL environment variable, and configure the build command (`npm run build`) and start command (`npm start`)."

---

## Quick Reference Card

```
+----------------------------------------------------------+
|                   QUICK COMMANDS                          |
+----------------------------------------------------------+
| Install dependencies:    npm install                      |
| Start dev server:        npm run dev                      |
| Push DB schema:          npx drizzle-kit push             |
| Seed database:           npx tsx server/seed.ts           |
| Check Node version:      node -v                          |
| Check npm version:       npm -v                           |
| Test API:                curl http://localhost:5000/api/questions |
| Kill port 5000 (Mac):    lsof -i :5000 && kill -9 <PID>  |
| Kill port 5000 (Win):    netstat -ano | findstr :5000     |
+----------------------------------------------------------+
|                                                          |
|  App URL:       http://localhost:5000                     |
|  API Base:      http://localhost:5000/api                 |
|  DB Port:       5432 (PostgreSQL)                        |
|  Server Port:   5000 (Express + Vite)                    |
|                                                          |
+----------------------------------------------------------+
```

---

*PsychoAssess Local Setup Guide - March 2026*
