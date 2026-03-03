import type { Question, Dimension, DimensionType } from "@shared/schema";

interface AnswerInput {
  questionId: number;
  scoreValue: number;
}

interface ScoringResult {
  rawScores: Record<string, Record<string, number>>;
  normalizedScores: Record<string, Record<string, number>>;
  topDimensions: Record<string, string[]>;
}

export function calculateScores(
  answersInput: AnswerInput[],
  questions: Question[],
  dimensions: Dimension[],
  dimensionTypes: DimensionType[]
): ScoringResult {
  const dimMap = new Map(dimensions.map(d => [d.id, d]));
  const typeMap = new Map(dimensionTypes.map(t => [t.id, t]));
  const questionMap = new Map(questions.map(q => [q.id, q]));

  const rawScores: Record<string, Record<string, number>> = {};
  const maxScores: Record<string, Record<string, number>> = {};

  for (const dt of dimensionTypes) {
    rawScores[dt.name] = {};
    maxScores[dt.name] = {};
  }

  for (const q of questions) {
    const dim = dimMap.get(q.dimensionId);
    if (!dim) continue;
    const dt = typeMap.get(dim.dimensionTypeId);
    if (!dt) continue;

    if (!maxScores[dt.name][dim.name]) {
      maxScores[dt.name][dim.name] = 0;
      rawScores[dt.name][dim.name] = 0;
    }
    maxScores[dt.name][dim.name] += 5 * q.weight;
  }

  for (const ans of answersInput) {
    const q = questionMap.get(ans.questionId);
    if (!q) continue;
    const dim = dimMap.get(q.dimensionId);
    if (!dim) continue;
    const dt = typeMap.get(dim.dimensionTypeId);
    if (!dt) continue;

    rawScores[dt.name][dim.name] += ans.scoreValue * q.weight;
  }

  const normalizedScores: Record<string, Record<string, number>> = {};
  for (const [typeName, dims] of Object.entries(rawScores)) {
    normalizedScores[typeName] = {};
    for (const [dimName, raw] of Object.entries(dims)) {
      const max = maxScores[typeName]?.[dimName] || 1;
      normalizedScores[typeName][dimName] = Math.round((raw / max) * 100);
    }
  }

  const topDimensions: Record<string, string[]> = {};
  for (const [typeName, dims] of Object.entries(normalizedScores)) {
    const sorted = Object.entries(dims)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([name]) => name);
    topDimensions[typeName] = sorted;
  }

  return { rawScores, normalizedScores, topDimensions };
}
