import { drizzle } from "drizzle-orm/node-postgres";
import { dimensionTypes, dimensions, questions } from "@shared/schema";

export async function ensureSeeded() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL not set");
  const db = drizzle(process.env.DATABASE_URL);
  const existing = await db.select().from(questions).limit(1);
  if (existing.length > 0) {
    console.log("Database already seeded, skipping.");
    return;
  }
  console.log("Database empty, auto-seeding...");
  await seedDatabase(db);
}

async function seedDatabase(db: ReturnType<typeof drizzle>) {
  const typeRows = await db.insert(dimensionTypes).values([
    { name: "interest" },
    { name: "personality" },
    { name: "strength" },
    { name: "value" },
  ]).returning();

  const typeMap: Record<string, number> = {};
  for (const t of typeRows) typeMap[t.name] = t.id;

  const dimRows = await db.insert(dimensions).values([
    { name: "Realistic", code: "R", dimensionTypeId: typeMap.interest, description: "Hands-on, practical activities" },
    { name: "Investigative", code: "I", dimensionTypeId: typeMap.interest, description: "Analytical, intellectual activities" },
    { name: "Artistic", code: "A", dimensionTypeId: typeMap.interest, description: "Creative, expressive activities" },
    { name: "Social", code: "S", dimensionTypeId: typeMap.interest, description: "Helping, teaching, counseling others" },
    { name: "Enterprising", code: "E", dimensionTypeId: typeMap.interest, description: "Leading, persuading, managing" },
    { name: "Conventional", code: "C", dimensionTypeId: typeMap.interest, description: "Organizing, detail-oriented work" },
    { name: "Openness", code: "O", dimensionTypeId: typeMap.personality, description: "Curiosity and openness to experience" },
    { name: "Conscientiousness", code: "CO", dimensionTypeId: typeMap.personality, description: "Organization and dependability" },
    { name: "Extraversion", code: "EX", dimensionTypeId: typeMap.personality, description: "Social energy and assertiveness" },
    { name: "Agreeableness", code: "AG", dimensionTypeId: typeMap.personality, description: "Cooperation and trust" },
    { name: "Stability", code: "ST", dimensionTypeId: typeMap.personality, description: "Emotional resilience and calmness" },
    { name: "Analytical", code: "AN", dimensionTypeId: typeMap.strength, description: "Breaking down complex problems" },
    { name: "Creative", code: "CR", dimensionTypeId: typeMap.strength, description: "Generating novel ideas" },
    { name: "Leadership", code: "LD", dimensionTypeId: typeMap.strength, description: "Guiding and inspiring others" },
    { name: "Communication", code: "CM", dimensionTypeId: typeMap.strength, description: "Expressing ideas clearly" },
    { name: "Interpersonal", code: "IP", dimensionTypeId: typeMap.strength, description: "Building relationships" },
    { name: "Numerical", code: "NM", dimensionTypeId: typeMap.strength, description: "Working with numbers" },
    { name: "Spatial", code: "SP", dimensionTypeId: typeMap.strength, description: "Visualizing and manipulating objects" },
    { name: "Technical", code: "TC", dimensionTypeId: typeMap.strength, description: "Working with technology" },
    { name: "Organizational", code: "OR", dimensionTypeId: typeMap.strength, description: "Planning and managing resources" },
    { name: "Attention to Detail", code: "AD", dimensionTypeId: typeMap.strength, description: "Precision in work" },
    { name: "Achievement", code: "ACH", dimensionTypeId: typeMap.value, description: "Accomplishing meaningful goals" },
    { name: "Independence", code: "IND", dimensionTypeId: typeMap.value, description: "Working autonomously" },
    { name: "Helping Others", code: "HLP", dimensionTypeId: typeMap.value, description: "Making a difference in lives" },
    { name: "Security", code: "SEC", dimensionTypeId: typeMap.value, description: "Stability and predictability" },
    { name: "Creativity", code: "CRV", dimensionTypeId: typeMap.value, description: "Expressing yourself creatively" },
    { name: "Prestige", code: "PRS", dimensionTypeId: typeMap.value, description: "Gaining recognition and status" },
    { name: "Work-Life Balance", code: "WLB", dimensionTypeId: typeMap.value, description: "Maintaining personal time" },
    { name: "Variety", code: "VAR", dimensionTypeId: typeMap.value, description: "Diverse tasks and experiences" },
  ]).returning();

  const dimMap: Record<string, number> = {};
  for (const d of dimRows) dimMap[d.name] = d.id;

  const questionData = [
    { text: "I enjoy building, fixing, or working with my hands.", dimensionName: "Realistic", order: 1 },
    { text: "I like working outdoors or being physically active.", dimensionName: "Realistic", order: 2 },
    { text: "I prefer operating tools, machines, or equipment.", dimensionName: "Realistic", order: 3 },
    { text: "I enjoy investigating how things work.", dimensionName: "Investigative", order: 4 },
    { text: "I like solving complex puzzles or problems.", dimensionName: "Investigative", order: 5 },
    { text: "I enjoy analyzing data and information.", dimensionName: "Investigative", order: 6 },
    { text: "I enjoy creating art, music, or writing.", dimensionName: "Artistic", order: 7 },
    { text: "I like expressing myself through creative media.", dimensionName: "Artistic", order: 8 },
    { text: "I prefer work that allows for imagination and originality.", dimensionName: "Artistic", order: 9 },
    { text: "I enjoy teaching, mentoring, or helping others learn.", dimensionName: "Social", order: 10 },
    { text: "I like listening to people's problems and offering advice.", dimensionName: "Social", order: 11 },
    { text: "I prefer working in teams and collaborative settings.", dimensionName: "Social", order: 12 },
    { text: "I enjoy leading projects or managing teams.", dimensionName: "Enterprising", order: 13 },
    { text: "I like persuading others or negotiating deals.", dimensionName: "Enterprising", order: 14 },
    { text: "I enjoy taking initiative and making business decisions.", dimensionName: "Enterprising", order: 15 },
    { text: "I enjoy organizing files, data, or schedules.", dimensionName: "Conventional", order: 16 },
    { text: "I prefer following clear rules and established procedures.", dimensionName: "Conventional", order: 17 },
    { text: "I like working with numbers, spreadsheets, and records.", dimensionName: "Conventional", order: 18 },
    { text: "I enjoy exploring new ideas and trying unconventional approaches.", dimensionName: "Openness", order: 19 },
    { text: "I am curious about different cultures and philosophies.", dimensionName: "Openness", order: 20 },
    { text: "I often come up with creative solutions to problems.", dimensionName: "Openness", order: 21 },
    { text: "I keep my workspace and schedule well-organized.", dimensionName: "Conscientiousness", order: 22 },
    { text: "I set high standards for my work and hold myself accountable.", dimensionName: "Conscientiousness", order: 23 },
    { text: "I consistently follow through on my commitments.", dimensionName: "Conscientiousness", order: 24 },
    { text: "I feel energized after spending time with groups of people.", dimensionName: "Extraversion", order: 25 },
    { text: "I am comfortable speaking up and sharing my ideas.", dimensionName: "Extraversion", order: 26 },
    { text: "I enjoy meeting new people and making connections.", dimensionName: "Extraversion", order: 27 },
    { text: "I consider other people's feelings when making decisions.", dimensionName: "Agreeableness", order: 28 },
    { text: "I am known for being supportive and understanding.", dimensionName: "Agreeableness", order: 29 },
    { text: "I prefer cooperation over competition.", dimensionName: "Agreeableness", order: 30 },
    { text: "I remain calm under stressful situations.", dimensionName: "Stability", order: 31 },
    { text: "I recover quickly from setbacks and disappointments.", dimensionName: "Stability", order: 32 },
    { text: "I maintain a positive outlook even during challenges.", dimensionName: "Stability", order: 33 },
    { text: "I can easily break down complex problems into simpler parts.", dimensionName: "Analytical", order: 34 },
    { text: "I enjoy coming up with original ideas or solutions.", dimensionName: "Creative", order: 35 },
    { text: "I can motivate and guide others to achieve goals.", dimensionName: "Leadership", order: 36 },
    { text: "I can explain complex ideas in a simple way.", dimensionName: "Communication", order: 37 },
    { text: "I build strong relationships with diverse groups of people.", dimensionName: "Interpersonal", order: 38 },
    { text: "I am comfortable working with statistics and calculations.", dimensionName: "Numerical", order: 39 },
    { text: "I can visualize objects and spaces in three dimensions.", dimensionName: "Spatial", order: 40 },
    { text: "I quickly learn and adapt to new technologies.", dimensionName: "Technical", order: 41 },
    { text: "I am skilled at planning and managing projects.", dimensionName: "Organizational", order: 42 },
    { text: "I pay close attention to details and accuracy.", dimensionName: "Attention to Detail", order: 43 },
    { text: "It's important to me to achieve meaningful goals.", dimensionName: "Achievement", order: 44 },
    { text: "I value being able to work independently.", dimensionName: "Independence", order: 45 },
    { text: "Helping others is a core part of who I am.", dimensionName: "Helping Others", order: 46 },
    { text: "I prioritize job stability and financial security.", dimensionName: "Security", order: 47 },
    { text: "I want a career that allows me to express creativity.", dimensionName: "Creativity", order: 48 },
    { text: "Being recognized and respected in my field matters to me.", dimensionName: "Prestige", order: 49 },
    { text: "I value having time for my personal life and hobbies.", dimensionName: "Work-Life Balance", order: 50 },
    { text: "I prefer a career with diverse tasks rather than routine work.", dimensionName: "Variety", order: 51 },
  ];

  await db.insert(questions).values(
    questionData.map(q => ({
      text: q.text,
      dimensionId: dimMap[q.dimensionName],
      weight: 1,
      orderIndex: q.order,
      isActive: true,
    }))
  );

  console.log("Seeded successfully!");
  console.log(`  ${typeRows.length} dimension types`);
  console.log(`  ${dimRows.length} dimensions`);
  console.log(`  ${questionData.length} questions`);
}

const isDirectRun = process.argv[1]?.includes("seed");
if (isDirectRun) {
  (async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL not set");
    const db = drizzle(process.env.DATABASE_URL);
    await seedDatabase(db);
    process.exit(0);
  })().catch(err => { console.error("Seed failed:", err); process.exit(1); });
}
