import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const dimensionTypes = pgTable("dimension_types", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 50 }).notNull().unique(),
});

export const dimensions = pgTable("dimensions", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  code: varchar("code", { length: 10 }).notNull(),
  dimensionTypeId: integer("dimension_type_id").notNull().references(() => dimensionTypes.id),
  description: text("description"),
});

export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  text: text("text").notNull(),
  dimensionId: integer("dimension_id").notNull().references(() => dimensions.id),
  weight: integer("weight").notNull().default(1),
  orderIndex: integer("order_index").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
});

export const submissions = pgTable("submissions", {
  id: serial("id").primaryKey(),
  userName: varchar("user_name", { length: 200 }).notNull(),
  userEmail: varchar("user_email", { length: 200 }).notNull(),
  completed: boolean("completed").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const answers = pgTable("answers", {
  id: serial("id").primaryKey(),
  submissionId: integer("submission_id").notNull().references(() => submissions.id),
  questionId: integer("question_id").notNull().references(() => questions.id),
  scoreValue: integer("score_value").notNull(),
});

export const assessmentResults = pgTable("assessment_results", {
  id: serial("id").primaryKey(),
  submissionId: integer("submission_id").notNull().references(() => submissions.id),
  scoresJson: jsonb("scores_json").notNull(),
  normalizedScoresJson: jsonb("normalized_scores_json").notNull(),
  topDimensionsJson: jsonb("top_dimensions_json").notNull(),
  careerMatchesJson: jsonb("career_matches_json").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSubmissionSchema = createInsertSchema(submissions).pick({
  userName: true,
  userEmail: true,
}).refine(data => data.userName.trim().length >= 2, {
  message: "Name must be at least 2 characters",
  path: ["userName"],
}).refine(data => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.userEmail), {
  message: "Please enter a valid email address",
  path: ["userEmail"],
});

export const submitAnswersSchema = z.object({
  submissionId: z.number(),
  answers: z.array(z.object({
    questionId: z.number(),
    scoreValue: z.number().min(1).max(5),
  })),
});

export type DimensionType = typeof dimensionTypes.$inferSelect;
export type Dimension = typeof dimensions.$inferSelect;
export type Question = typeof questions.$inferSelect;
export type Submission = typeof submissions.$inferSelect;
export type Answer = typeof answers.$inferSelect;
export type AssessmentResult = typeof assessmentResults.$inferSelect;
export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;
export type SubmitAnswers = z.infer<typeof submitAnswersSchema>;
