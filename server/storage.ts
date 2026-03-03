import { drizzle } from "drizzle-orm/node-postgres";
import { eq, asc, and } from "drizzle-orm";
import {
  dimensionTypes, dimensions, questions, submissions,
  answers, assessmentResults,
  type DimensionType, type Dimension, type Question,
  type Submission, type Answer, type AssessmentResult,
  type InsertSubmission,
} from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

export const db = drizzle(process.env.DATABASE_URL);

export interface IStorage {
  getAllDimensionTypes(): Promise<DimensionType[]>;
  getAllDimensions(): Promise<Dimension[]>;
  getActiveQuestions(): Promise<Question[]>;
  createSubmission(data: InsertSubmission): Promise<Submission>;
  getSubmission(id: number): Promise<Submission | undefined>;
  markSubmissionComplete(id: number): Promise<void>;
  resetSubmissionCompletion(id: number): Promise<void>;
  deleteAnswersBySubmission(submissionId: number): Promise<void>;
  deleteResultBySubmission(submissionId: number): Promise<void>;
  insertAnswers(submissionId: number, answerData: { questionId: number; scoreValue: number }[]): Promise<void>;
  saveResult(submissionId: number, scores: any, normalized: any, topDims: any, careers: any): Promise<AssessmentResult>;
  getResult(submissionId: number): Promise<AssessmentResult | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getAllDimensionTypes(): Promise<DimensionType[]> {
    return db.select().from(dimensionTypes);
  }

  async getAllDimensions(): Promise<Dimension[]> {
    return db.select().from(dimensions);
  }

  async getActiveQuestions(): Promise<Question[]> {
    return db.select().from(questions).where(eq(questions.isActive, true)).orderBy(asc(questions.orderIndex));
  }

  async createSubmission(data: InsertSubmission): Promise<Submission> {
    const [submission] = await db.insert(submissions).values(data).returning();
    return submission;
  }

  async getSubmission(id: number): Promise<Submission | undefined> {
    const [submission] = await db.select().from(submissions).where(eq(submissions.id, id));
    return submission;
  }

  async markSubmissionComplete(id: number): Promise<void> {
    await db.update(submissions).set({ completed: true }).where(eq(submissions.id, id));
  }

  async resetSubmissionCompletion(id: number): Promise<void> {
    await db.update(submissions).set({ completed: false }).where(eq(submissions.id, id));
  }

  async deleteAnswersBySubmission(submissionId: number): Promise<void> {
    await db.delete(answers).where(eq(answers.submissionId, submissionId));
  }

  async deleteResultBySubmission(submissionId: number): Promise<void> {
    await db.delete(assessmentResults).where(eq(assessmentResults.submissionId, submissionId));
  }

  async insertAnswers(submissionId: number, answerData: { questionId: number; scoreValue: number }[]): Promise<void> {
    const rows = answerData.map(a => ({
      submissionId,
      questionId: a.questionId,
      scoreValue: a.scoreValue,
    }));
    await db.insert(answers).values(rows);
  }

  async saveResult(submissionId: number, scores: any, normalized: any, topDims: any, careers: any): Promise<AssessmentResult> {
    const [result] = await db.insert(assessmentResults).values({
      submissionId,
      scoresJson: scores,
      normalizedScoresJson: normalized,
      topDimensionsJson: topDims,
      careerMatchesJson: careers,
    }).returning();
    return result;
  }

  async getResult(submissionId: number): Promise<AssessmentResult | undefined> {
    const [result] = await db.select().from(assessmentResults).where(eq(assessmentResults.submissionId, submissionId));
    return result;
  }
}

export const storage = new DatabaseStorage();
