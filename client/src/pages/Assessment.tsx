import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface QuestionItem {
  id: number;
  text: string;
  orderIndex: number;
  dimensionName: string;
  dimensionType: string;
}

const OPTIONS = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" },
];

const QUESTIONS_PER_PAGE = 5;

export default function Assessment() {
  const [, setLocation] = useLocation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const submissionId = parseInt(params.get("sid") || "0");

  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const { data, isLoading, error } = useQuery<{ questions: QuestionItem[]; totalCount: number }>({
    queryKey: ["/api/questions"],
  });

  const allQuestions = data?.questions || [];
  const totalPages = Math.ceil(allQuestions.length / QUESTIONS_PER_PAGE);

  const currentQuestions = useMemo(() => {
    const start = currentPage * QUESTIONS_PER_PAGE;
    return allQuestions.slice(start, start + QUESTIONS_PER_PAGE);
  }, [currentPage, allQuestions]);

  const progress = allQuestions.length > 0 ? (Object.keys(answers).length / allQuestions.length) * 100 : 0;

  const handleSelect = (questionId: number, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleNext = async () => {
    if (currentPage < totalPages - 1) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentPage(prev => prev + 1);
    } else {
      setSubmitting(true);
      setSubmitError("");
      try {
        const answerPayload = Object.entries(answers).map(([qId, score]) => ({
          questionId: parseInt(qId),
          scoreValue: score,
        }));

        await apiRequest("POST", "/api/submit-answers", {
          submissionId,
          answers: answerPayload,
        });

        setLocation(`/results?sid=${submissionId}`);
      } catch (err: any) {
        setSubmitError("Failed to submit your answers. Please try again.");
        setSubmitting(false);
      }
    }
  };

  const isPageComplete = currentQuestions.every(q => answers[q.id] !== undefined);

  if (!submissionId) {
    return (
      <div className="min-h-screen flex flex-col bg-grid-pattern">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold mb-4">No Assessment Session</h2>
            <p className="text-muted-foreground mb-6">Please start from the instructions page to begin your assessment.</p>
            <button
              data-testid="button-go-instructions"
              onClick={() => setLocation("/instructions")}
              className="bg-primary text-primary-foreground font-bold px-8 py-3 rounded-full shadow-lg"
            >
              Go to Instructions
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
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || allQuestions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-grid-pattern">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold mb-4">Unable to Load Questions</h2>
            <p className="text-muted-foreground">Please try refreshing the page.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Navbar />
      
      <div className="w-full bg-white/80 backdrop-blur-md border-b border-border/40 sticky top-20 z-40">
        <div className="h-2 w-full bg-secondary overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
        <div className="container mx-auto px-4 py-4 flex justify-between text-sm font-bold text-muted-foreground uppercase tracking-wider">
          <span>Page {currentPage + 1} of {totalPages}</span>
          <span className="flex items-center gap-2">
            <span className="text-foreground">{Object.keys(answers).length}</span> / {allQuestions.length} Answered
          </span>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center p-4 py-12 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-50/40 via-transparent to-transparent opacity-80 z-0 pointer-events-none" />
        <div className="w-full max-w-4xl relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col gap-8"
            >
              {currentQuestions.map((question, index) => {
                const questionNumber = currentPage * QUESTIONS_PER_PAGE + index + 1;
                const isAnswered = answers[question.id] !== undefined;
                
                return (
                  <div 
                    key={question.id} 
                    data-testid={`card-question-${question.id}`}
                    className={`bg-white rounded-[2rem] shadow-sm border p-8 md:p-12 transition-all duration-300 ${
                      isAnswered ? "border-orange-200/50 bg-orange-50/10" : "border-border/50 hover:border-orange-200/50 hover:shadow-md"
                    }`}
                  >
                    <div className="flex gap-5 items-start mb-10">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-base transition-colors ${
                        isAnswered ? "bg-primary text-primary-foreground shadow-md shadow-orange-500/20" : "bg-secondary text-muted-foreground"
                      }`}>
                        {isAnswered ? <CheckCircle2 className="w-6 h-6" /> : questionNumber}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold leading-tight text-foreground tracking-tight">
                        {question.text}
                      </h2>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row justify-between gap-4 md:gap-5 pl-0 sm:pl-16">
                      {OPTIONS.map((opt) => {
                        const isSelected = answers[question.id] === opt.value;
                        return (
                          <button
                            key={opt.value}
                            data-testid={`button-option-${question.id}-${opt.value}`}
                            onClick={() => handleSelect(question.id, opt.value)}
                            className={`flex-1 py-4 px-3 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-3 group ${
                              isSelected 
                                ? "border-primary bg-orange-50" 
                                : "border-border/50 bg-white hover:border-orange-300/50 hover:bg-orange-50/30 hover:-translate-y-1 hover:shadow-sm"
                            }`}
                          >
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                              isSelected ? "border-primary" : "border-muted-foreground/30 group-hover:border-primary/50"
                            }`}>
                              {isSelected && <motion.div layoutId={`dot-${question.id}`} className="w-3 h-3 rounded-full bg-primary" />}
                            </div>
                            <span className={`text-sm font-bold text-center ${isSelected ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`}>
                              {opt.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="w-full max-w-4xl mt-12 mb-8 sticky bottom-6 z-40">
          {submitError && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-6 py-3 mb-4 font-medium text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {submitError}
            </div>
          )}
          <div className="flex justify-between bg-white p-5 rounded-full border border-border/50 shadow-lg">
            <button
              data-testid="button-previous"
              onClick={handlePrevious}
              disabled={currentPage === 0}
              className="inline-flex items-center justify-center font-bold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 text-muted-foreground hover:text-foreground h-14 px-8 rounded-full hover:bg-secondary"
            >
              <ArrowLeft className="mr-3 h-5 w-5" /> Previous
            </button>
            
            <button
              data-testid="button-next"
              onClick={handleNext}
              disabled={!isPageComplete || submitting}
              className={`inline-flex items-center justify-center text-base font-bold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 h-14 px-10 rounded-full ${
                isPageComplete 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5" 
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {submitting ? (
                <><Loader2 className="mr-3 h-5 w-5 animate-spin" /> Submitting...</>
              ) : currentPage === totalPages - 1 ? (
                <>Complete Assessment <ArrowRight className="ml-3 h-5 w-5" /></>
              ) : (
                <>Next Page <ArrowRight className="ml-3 h-5 w-5" /></>
              )}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
