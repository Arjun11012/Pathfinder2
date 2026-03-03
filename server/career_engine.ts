interface CareerProfile {
  name: string;
  description: string;
  interestWeights: Record<string, number>;
  personalityWeights: Record<string, number>;
  strengthWeights: string[];
}

interface CareerMatch {
  name: string;
  description: string;
  matchPercentage: number;
  tags: string[];
}

const CAREER_DATABASE: CareerProfile[] = [
  {
    name: "Data Scientist",
    description: "Extracts meaning from complex data sets using statistical methodology and machine learning.",
    interestWeights: { Investigative: 0.5, Conventional: 0.3, Realistic: 0.2 },
    personalityWeights: { Openness: 0.3, Conscientiousness: 0.4, Stability: 0.3 },
    strengthWeights: ["Analytical", "Numerical", "Technical"],
  },
  {
    name: "UX Researcher",
    description: "Studies target users to collect and analyze data that helps inform product design.",
    interestWeights: { Investigative: 0.4, Social: 0.3, Artistic: 0.3 },
    personalityWeights: { Openness: 0.4, Agreeableness: 0.3, Extraversion: 0.3 },
    strengthWeights: ["Communication", "Interpersonal", "Analytical"],
  },
  {
    name: "Clinical Psychologist",
    description: "Diagnoses and treats mental, emotional, and behavioral disorders through therapy.",
    interestWeights: { Social: 0.5, Investigative: 0.3, Artistic: 0.2 },
    personalityWeights: { Agreeableness: 0.4, Openness: 0.3, Stability: 0.3 },
    strengthWeights: ["Interpersonal", "Communication", "Analytical"],
  },
  {
    name: "Product Manager",
    description: "Guides the success of a product and leads the cross-functional team responsible for it.",
    interestWeights: { Enterprising: 0.4, Investigative: 0.3, Social: 0.3 },
    personalityWeights: { Extraversion: 0.3, Conscientiousness: 0.4, Openness: 0.3 },
    strengthWeights: ["Leadership", "Communication", "Analytical"],
  },
  {
    name: "Software Engineer",
    description: "Designs, develops, and maintains software applications and systems.",
    interestWeights: { Investigative: 0.4, Realistic: 0.3, Conventional: 0.3 },
    personalityWeights: { Conscientiousness: 0.4, Openness: 0.3, Stability: 0.3 },
    strengthWeights: ["Analytical", "Technical", "Attention to Detail"],
  },
  {
    name: "Graphic Designer",
    description: "Creates visual concepts to communicate ideas that inspire, inform, and captivate consumers.",
    interestWeights: { Artistic: 0.6, Enterprising: 0.2, Social: 0.2 },
    personalityWeights: { Openness: 0.5, Extraversion: 0.2, Agreeableness: 0.3 },
    strengthWeights: ["Creative", "Spatial", "Communication"],
  },
  {
    name: "Civil Engineer",
    description: "Plans, designs, and oversees construction of infrastructure projects.",
    interestWeights: { Realistic: 0.5, Investigative: 0.3, Conventional: 0.2 },
    personalityWeights: { Conscientiousness: 0.5, Stability: 0.3, Openness: 0.2 },
    strengthWeights: ["Numerical", "Spatial", "Analytical"],
  },
  {
    name: "Human Resources Manager",
    description: "Plans, coordinates, and directs administrative functions of an organization.",
    interestWeights: { Social: 0.4, Enterprising: 0.3, Conventional: 0.3 },
    personalityWeights: { Agreeableness: 0.4, Extraversion: 0.3, Conscientiousness: 0.3 },
    strengthWeights: ["Interpersonal", "Communication", "Organizational"],
  },
  {
    name: "Financial Analyst",
    description: "Provides guidance to businesses and individuals making investment decisions.",
    interestWeights: { Conventional: 0.4, Investigative: 0.3, Enterprising: 0.3 },
    personalityWeights: { Conscientiousness: 0.5, Stability: 0.3, Openness: 0.2 },
    strengthWeights: ["Numerical", "Analytical", "Attention to Detail"],
  },
  {
    name: "Marketing Manager",
    description: "Develops strategies and tactics to promote products or services.",
    interestWeights: { Enterprising: 0.4, Artistic: 0.3, Social: 0.3 },
    personalityWeights: { Extraversion: 0.4, Openness: 0.3, Conscientiousness: 0.3 },
    strengthWeights: ["Creative", "Communication", "Leadership"],
  },
  {
    name: "Teacher / Educator",
    description: "Instructs students, develops curricula, and guides academic growth.",
    interestWeights: { Social: 0.5, Artistic: 0.2, Investigative: 0.3 },
    personalityWeights: { Agreeableness: 0.4, Extraversion: 0.3, Conscientiousness: 0.3 },
    strengthWeights: ["Communication", "Interpersonal", "Organizational"],
  },
  {
    name: "Entrepreneur",
    description: "Identifies business opportunities, builds ventures, and drives innovation.",
    interestWeights: { Enterprising: 0.5, Investigative: 0.2, Artistic: 0.3 },
    personalityWeights: { Openness: 0.4, Extraversion: 0.3, Stability: 0.3 },
    strengthWeights: ["Leadership", "Creative", "Communication"],
  },
];

export function matchCareers(
  normalizedScores: Record<string, Record<string, number>>
): CareerMatch[] {
  const interestScores = normalizedScores["interest"] || {};
  const personalityScores = normalizedScores["personality"] || {};
  const strengthScores = normalizedScores["strength"] || {};

  const results: CareerMatch[] = CAREER_DATABASE.map(career => {
    let interestMatch = 0;
    for (const [dim, weight] of Object.entries(career.interestWeights)) {
      interestMatch += (interestScores[dim] || 0) * weight;
    }

    let personalityMatch = 0;
    for (const [dim, weight] of Object.entries(career.personalityWeights)) {
      personalityMatch += (personalityScores[dim] || 0) * weight;
    }

    let strengthBonus = 0;
    for (const reqStrength of career.strengthWeights) {
      if ((strengthScores[reqStrength] || 0) >= 70) {
        strengthBonus += 5;
      }
    }
    strengthBonus = Math.min(strengthBonus, 15);

    const finalScore = Math.round(
      (interestMatch * 0.6) +
      (personalityMatch * 0.25) +
      (strengthBonus * 0.15 / 15 * 100)
    );

    const tags: string[] = [];
    const topInterest = Object.entries(career.interestWeights)
      .sort((a, b) => b[1] - a[1])[0];
    if (topInterest) tags.push(topInterest[0]);
    
    const topPersonality = Object.entries(career.personalityWeights)
      .sort((a, b) => b[1] - a[1])[0];
    if (topPersonality) tags.push(topPersonality[0]);

    if (career.strengthWeights[0]) tags.push(career.strengthWeights[0]);

    return {
      name: career.name,
      description: career.description,
      matchPercentage: Math.min(finalScore, 99),
      tags,
    };
  });

  return results
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, 5);
}
