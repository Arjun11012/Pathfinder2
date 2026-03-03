import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSubmissionSchema, submitAnswersSchema } from "@shared/schema";
import { calculateScores } from "./scoring_engine";
import { matchCareers } from "./career_engine";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/questions", async (_req, res) => {
    try {
      const allQuestions = await storage.getActiveQuestions();
      const allDimensions = await storage.getAllDimensions();
      const allTypes = await storage.getAllDimensionTypes();

      const dimMap = new Map(allDimensions.map(d => [d.id, d]));
      const typeMap = new Map(allTypes.map(t => [t.id, t]));

      const grouped: Record<string, { dimensionType: string; dimensionName: string; dimensionCode: string; questions: any[] }> = {};

      for (const q of allQuestions) {
        const dim = dimMap.get(q.dimensionId);
        if (!dim) continue;
        const dt = typeMap.get(dim.dimensionTypeId);
        if (!dt) continue;

        const key = dim.name;
        if (!grouped[key]) {
          grouped[key] = {
            dimensionType: dt.name,
            dimensionName: dim.name,
            dimensionCode: dim.code,
            questions: [],
          };
        }
        grouped[key].questions.push({
          id: q.id,
          text: q.text,
          orderIndex: q.orderIndex,
        });
      }

      res.json({
        questions: allQuestions.map(q => {
          const dim = dimMap.get(q.dimensionId);
          const dt = dim ? typeMap.get(dim.dimensionTypeId) : undefined;
          return {
            id: q.id,
            text: q.text,
            orderIndex: q.orderIndex,
            dimensionName: dim?.name,
            dimensionType: dt?.name,
          };
        }),
        grouped: Object.values(grouped),
        totalCount: allQuestions.length,
      });
    } catch (error) {
      console.error("Error fetching questions:", error);
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  app.post("/api/submissions", async (req, res) => {
    try {
      const parsed = insertSubmissionSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid submission data", errors: parsed.error.errors });
      }
      const submission = await storage.createSubmission(parsed.data);
      res.status(201).json(submission);
    } catch (error) {
      console.error("Error creating submission:", error);
      res.status(500).json({ message: "Failed to create submission" });
    }
  });

  app.post("/api/submit-answers", async (req, res) => {
    try {
      const parsed = submitAnswersSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid answer data", errors: parsed.error.errors });
      }

      const { submissionId, answers: answerData } = parsed.data;

      const submission = await storage.getSubmission(submissionId);
      if (!submission) {
        return res.status(404).json({ message: "Submission not found" });
      }

      const allQuestions = await storage.getActiveQuestions();
      if (answerData.length !== allQuestions.length) {
        return res.status(400).json({
          message: `Expected ${allQuestions.length} answers, received ${answerData.length}`,
        });
      }

      await storage.deleteAnswersBySubmission(submissionId);
      await storage.deleteResultBySubmission(submissionId);
      await storage.resetSubmissionCompletion(submissionId);

      await storage.insertAnswers(submissionId, answerData);

      const allDimensions = await storage.getAllDimensions();
      const allTypes = await storage.getAllDimensionTypes();

      const scoringResult = calculateScores(answerData, allQuestions, allDimensions, allTypes);
      const careerMatches = matchCareers(scoringResult.normalizedScores);

      const result = await storage.saveResult(
        submissionId,
        scoringResult.rawScores,
        scoringResult.normalizedScores,
        scoringResult.topDimensions,
        careerMatches
      );

      await storage.markSubmissionComplete(submissionId);

      res.json({
        scores: scoringResult.rawScores,
        normalizedScores: scoringResult.normalizedScores,
        topDimensions: scoringResult.topDimensions,
        careerMatches,
      });
    } catch (error) {
      console.error("Error submitting answers:", error);
      res.status(500).json({ message: "Failed to submit answers" });
    }
  });

  app.get("/api/results/:submissionId", async (req, res) => {
    try {
      const submissionId = parseInt(req.params.submissionId);
      if (isNaN(submissionId)) {
        return res.status(400).json({ message: "Invalid submission ID" });
      }

      const result = await storage.getResult(submissionId);
      if (!result) {
        return res.status(404).json({ message: "Result not found" });
      }

      res.json({
        scores: result.scoresJson,
        normalizedScores: result.normalizedScoresJson,
        topDimensions: result.topDimensionsJson,
        careerMatches: result.careerMatchesJson,
      });
    } catch (error) {
      console.error("Error fetching results:", error);
      res.status(500).json({ message: "Failed to fetch results" });
    }
  });

  return httpServer;
}
