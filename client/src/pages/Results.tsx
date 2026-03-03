import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RadarChartComponent } from "@/components/RadarChartComponent";
import { CheckCircle2, ChevronRight, Award, Compass, Star, Loader2, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";

interface ResultData {
  scores: Record<string, Record<string, number>>;
  normalizedScores: Record<string, Record<string, number>>;
  topDimensions: Record<string, string[]>;
  careerMatches: {
    name: string;
    description: string;
    matchPercentage: number;
    tags: string[];
  }[];
}

function buildRadarData(scores: Record<string, number>) {
  return Object.entries(scores).map(([subject, value]) => ({
    subject,
    A: value,
    fullMark: 100,
  }));
}

export default function Results() {
  const [, setLocation] = useLocation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const submissionId = params.get("sid");

  const { data, isLoading, error } = useQuery<ResultData>({
    queryKey: [`/api/results/${submissionId}`],
    enabled: !!submissionId,
  });

  if (!submissionId) {
    return (
      <div className="min-h-screen flex flex-col bg-grid-pattern">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold mb-4">No Results Available</h2>
            <p className="text-muted-foreground mb-6">Please complete the assessment to view your results.</p>
            <button
              data-testid="button-go-instructions"
              onClick={() => setLocation("/instructions")}
              className="bg-primary text-primary-foreground font-bold px-8 py-3 rounded-full shadow-lg"
            >
              Start Assessment
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-grid-pattern">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-lg text-muted-foreground font-medium">Analyzing your responses...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col bg-grid-pattern">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold mb-4">Results Not Found</h2>
            <p className="text-muted-foreground mb-6">Please complete the assessment first.</p>
            <button
              data-testid="button-go-instructions-error"
              onClick={() => setLocation("/instructions")}
              className="bg-primary text-primary-foreground font-bold px-8 py-3 rounded-full shadow-lg"
            >
              Start Assessment
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const interestScores = data.normalizedScores.interest || {};
  const personalityScores = data.normalizedScores.personality || {};
  const strengthScores = data.normalizedScores.strength || {};
  const valueScores = data.normalizedScores.value || {};

  const riasecData = buildRadarData(interestScores);
  const bigFiveData = buildRadarData(personalityScores);

  const topInterests = data.topDimensions.interest || [];
  const topPersonality = data.topDimensions.personality || [];

  const topStrengths = Object.entries(strengthScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name]) => name);

  const topValues = Object.entries(valueScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name]) => name);

  const interestSummary = topInterests.length >= 2
    ? `Your profile indicates a strong inclination towards ${topInterests[0]} and ${topInterests[1]} environments.`
    : "Your interest profile has been calculated.";

  const personalitySummary = topPersonality.length >= 2
    ? `High ${topPersonality[0]} and ${topPersonality[1]} suggest you excel in structured yet innovative roles.`
    : "Your personality profile has been calculated.";

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12 md:py-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-50/40 via-transparent to-transparent opacity-80 z-0 pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center relative z-10"
        >
          <div className="inline-flex items-center rounded-full bg-green-50 border border-green-200/50 text-green-600 px-4 py-1.5 text-sm font-bold mb-6 shadow-sm">
            <CheckCircle2 className="w-4 h-4 mr-2" /> Assessment Complete
          </div>
          <h1 data-testid="text-results-title" className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Your Professional Profile</h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Based on your responses, we've generated a comprehensive analysis of your psychological profile and ideal career paths.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-[2rem] shadow-md border border-border/50 p-8 md:p-10 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-orange-50 text-orange-500 rounded-xl">
                <Compass className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">Interest Profile (RIASEC)</h2>
            </div>
            <RadarChartComponent data={riasecData} color="#f97316" />
            <p className="text-base text-muted-foreground mt-6 text-center font-medium">
              {interestSummary}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[2rem] shadow-md border border-border/50 p-8 md:p-10 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-orange-50 text-orange-500 rounded-xl">
                <Award className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">Personality Profile (Big Five)</h2>
            </div>
            <RadarChartComponent data={bigFiveData} color="#f97316" />
            <p className="text-base text-muted-foreground mt-6 text-center font-medium">
              {personalitySummary}
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-[2rem] p-8 border border-border/50 shadow-sm"
          >
            <h3 className="text-xl font-bold flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-50 text-amber-500 rounded-lg">
                <Star className="w-5 h-5" />
              </div>
              Top Strengths
            </h3>
            <div className="flex flex-wrap gap-3">
              {topStrengths.map(s => (
                <div key={s} data-testid={`text-strength-${s}`} className="px-4 py-2.5 bg-white border border-border/50 rounded-xl shadow-sm font-bold text-sm text-foreground hover:border-orange-200 transition-colors cursor-default">
                  {s}
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-[2rem] p-8 border border-border/50 shadow-sm"
          >
            <h3 className="text-xl font-bold flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-50 text-orange-500 rounded-lg">
                <Award className="w-5 h-5" />
              </div>
              Core Values
            </h3>
            <div className="flex flex-wrap gap-3">
              {topValues.map(v => (
                <div key={v} data-testid={`text-value-${v}`} className="px-4 py-2.5 bg-orange-50/50 text-orange-600 border border-orange-200/50 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors cursor-default">
                  {v}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative z-10"
        >
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold mb-3 tracking-tight">Recommended Career Paths</h2>
            <p className="text-lg text-muted-foreground font-medium">Matched against your combined interest, personality, and strength profile.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
            {data.careerMatches.map((career, i) => (
              <div key={i} data-testid={`card-career-${i}`} className="bg-white rounded-[2rem] border border-border/50 shadow-sm hover:shadow-xl hover:border-orange-200/50 transition-all duration-300 p-8 flex flex-col h-full group hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground tracking-tight">{career.name}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {career.tags.map(tag => (
                        <span key={tag} className="text-xs font-bold bg-secondary text-muted-foreground px-3 py-1.5 rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end shrink-0 ml-4">
                    <div className="text-3xl font-black text-primary">{career.matchPercentage}%</div>
                    <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider mt-1">Match</div>
                  </div>
                </div>
                
                <p className="text-base text-muted-foreground flex-1 font-medium leading-relaxed">
                  {career.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative z-10 mt-16 flex justify-center"
        >
          <button
            data-testid="button-retake"
            onClick={() => setLocation("/instructions")}
            className="inline-flex items-center justify-center font-bold transition-all bg-white border border-border/50 text-foreground hover:border-orange-200 hover:bg-orange-50/30 h-14 px-10 rounded-full shadow-sm hover:shadow-md"
          >
            <RefreshCw className="mr-3 h-5 w-5" /> Retake Assessment
          </button>
        </motion.div>

      </main>
      <Footer />
    </div>
  );
}
