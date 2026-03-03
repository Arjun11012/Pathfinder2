import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

// Full list of assessment questions
const MOCK_QUESTIONS = [
  // Interests - Realistic
  { id: 1, text: "I enjoy working with tools, machines, or equipment to build or fix things." },
  { id: 2, text: "I prefer hands-on work over working at a desk with paperwork." },
  { id: 3, text: "I like activities that involve physical coordination and working with my hands." },
  
  // Interests - Investigative
  { id: 4, text: "I enjoy solving complex scientific or mathematical problems that require deep thinking." },
  { id: 5, text: "I like conducting research or experiments to discover how things work." },
  { id: 6, text: "I am naturally curious and enjoy analyzing data to find patterns and insights." },
  
  // Interests - Artistic
  { id: 7, text: "I enjoy creating art, music, writing, or other forms of creative expression." },
  { id: 8, text: "I like working on projects where I can use my imagination and originality." },
  { id: 9, text: "I prefer unstructured, creative work over routine tasks with clear procedures." },
  
  // Interests - Social
  { id: 10, text: "I enjoy helping people solve their problems or overcome challenges." },
  { id: 11, text: "I like teaching, training, or mentoring others to help them grow." },
  { id: 12, text: "I feel fulfilled when I can make a positive difference in someone's life." },
  
  // Interests - Enterprising
  { id: 13, text: "I enjoy leading teams and taking charge of projects to achieve goals." },
  { id: 14, text: "I like persuading others and influencing decisions or outcomes." },
  { id: 15, text: "I am motivated by competition, achievement, and taking on new challenges." },
  
  // Interests - Conventional
  { id: 16, text: "I prefer working with clear procedures, guidelines, and established systems." },
  { id: 17, text: "I enjoy organizing data, maintaining accurate records, and managing details." },
  { id: 18, text: "I like working with numbers, spreadsheets, and detailed information." },
  
  // Personality - Openness
  { id: 19, text: "I actively seek out new experiences and enjoy learning about unfamiliar topics." },
  { id: 20, text: "I have a vivid imagination and like to think creatively about possibilities." },
  { id: 21, text: "I am curious about many different subjects and enjoy intellectual discussions." },
  
  // Personality - Conscientiousness
  { id: 22, text: "I am highly organized and like to plan ahead to ensure everything is done properly." },
  { id: 23, text: "I pay close attention to details and take pride in producing high-quality work." },
  { id: 24, text: "I am disciplined and complete tasks promptly without procrastinating." },
  
  // Personality - Extraversion
  { id: 25, text: "I feel energized when I'm around other people and enjoy social interactions." },
  { id: 26, text: "I am comfortable starting conversations and meeting new people." },
  { id: 27, text: "I don't mind being the center of attention and enjoy leading group discussions." },
  
  // Personality - Agreeableness
  { id: 28, text: "I am naturally sympathetic and can easily understand others' feelings and perspectives." },
  { id: 29, text: "I am cooperative and prefer harmony over conflict in relationships." },
  { id: 30, text: "I often put others' needs before my own and genuinely care about their well-being." },
  
  // Personality - Stability
  { id: 31, text: "I remain calm and composed even in stressful or challenging situations." },
  { id: 32, text: "I don't get easily stressed or anxious about problems or uncertainties." },
  { id: 33, text: "I can handle pressure well and maintain my emotional balance during difficult times." },
  
  // Strengths
  { id: 34, text: "I am skilled at breaking down complex problems into smaller parts and finding logical solutions." },
  { id: 35, text: "I can explain difficult concepts clearly and adapt my communication style to different audiences." },
  { id: 36, text: "I am comfortable working with numbers, statistics, and mathematical calculations." },
  { id: 37, text: "I can easily visualize three-dimensional objects and understand spatial relationships." },
  { id: 38, text: "People find it easy to talk to me, and I build rapport quickly with others." },
  { id: 39, text: "I pick up new software, tools, and technologies quickly and enjoy learning technical skills." },
  { id: 40, text: "I frequently come up with original ideas and innovative solutions to problems." },
  { id: 41, text: "I excel at organizing my workspace, managing my time, and keeping systems running smoothly." },
  { id: 42, text: "People naturally look to me for guidance and direction when working in groups." },
  { id: 43, text: "I notice small errors and inconsistencies that others often overlook." },
  
  // Values
  { id: 44, text: "It is important to me to accomplish challenging goals and see tangible results from my work." },
  { id: 45, text: "I prefer having the freedom to make my own decisions without constant supervision." },
  { id: 46, text: "Being recognized and respected for my expertise and accomplishments matters to me." },
  { id: 47, text: "Building strong, positive relationships with colleagues is essential to my job satisfaction." },
  { id: 48, text: "I value a low-stress work environment with good work-life balance." },
  { id: 49, text: "I want my work to contribute to making the world a better place and helping others." },
  { id: 50, text: "Job stability, steady income, and long-term security are top priorities for me." },
  { id: 51, text: "I need variety and new challenges in my daily tasks to stay engaged and motivated." }
];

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
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  
  const totalPages = Math.ceil(MOCK_QUESTIONS.length / QUESTIONS_PER_PAGE);
  
  // Get questions for the current page
  const currentQuestions = useMemo(() => {
    const start = currentPage * QUESTIONS_PER_PAGE;
    return MOCK_QUESTIONS.slice(start, start + QUESTIONS_PER_PAGE);
  }, [currentPage]);
  
  const progress = (Object.keys(answers).length / MOCK_QUESTIONS.length) * 100;
  
  const handleSelect = (questionId: number, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };
  
  const handlePrevious = () => {
    if (currentPage > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentPage(prev => prev + 1);
    } else {
      setLocation("/results");
    }
  };

  // Check if all questions on the current page are answered
  const isPageComplete = currentQuestions.every(q => answers[q.id] !== undefined);

  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />
      
      {/* Progress Header */}
      <div className="w-full bg-background border-b sticky top-16 z-40 shadow-sm">
        <div className="h-1.5 w-full bg-muted overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="container mx-auto px-4 py-3 flex justify-between text-sm font-medium text-muted-foreground">
          <span>Page {currentPage + 1} of {totalPages}</span>
          <span className="flex items-center gap-2">
            {Object.keys(answers).length} / {MOCK_QUESTIONS.length} Answered
          </span>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center p-4 py-8 md:py-12">
        <div className="w-full max-w-4xl relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col gap-6 md:gap-8"
            >
              {currentQuestions.map((question, index) => {
                const questionNumber = currentPage * QUESTIONS_PER_PAGE + index + 1;
                const isAnswered = answers[question.id] !== undefined;
                
                return (
                  <div 
                    key={question.id} 
                    className={`bg-card rounded-2xl shadow-sm border p-6 md:p-10 transition-all duration-300 ${
                      isAnswered ? "border-primary/20 bg-primary/[0.02]" : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex gap-4 items-start mb-8">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                        isAnswered ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}>
                        {isAnswered ? <CheckCircle2 className="w-5 h-5" /> : questionNumber}
                      </div>
                      <h2 className="text-xl md:text-2xl font-medium leading-relaxed mt-0.5">
                        {question.text}
                      </h2>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row justify-between gap-3 md:gap-4 pl-0 sm:pl-12">
                      {OPTIONS.map((opt) => {
                        const isSelected = answers[question.id] === opt.value;
                        return (
                          <button
                            key={opt.value}
                            onClick={() => handleSelect(question.id, opt.value)}
                            className={`flex-1 py-3 px-2 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 group ${
                              isSelected 
                                ? "border-primary bg-primary/10 text-primary" 
                                : "border-muted bg-background hover:border-primary/40 hover:bg-muted/30 text-foreground"
                            }`}
                          >
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? "border-primary" : "border-muted-foreground/30 group-hover:border-primary/40"
                            }`}>
                              {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                            </div>
                            <span className="text-xs md:text-sm font-medium text-center">{opt.label}</span>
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
        
        {/* Navigation Controls */}
        <div className="w-full max-w-4xl flex justify-between mt-12 mb-8 bg-card p-4 rounded-2xl border shadow-sm sticky bottom-4 z-40">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 0}
            className="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 text-muted-foreground hover:text-foreground h-12 px-6 py-2 rounded-full hover:bg-muted"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous Page
          </button>
          
          <button
            onClick={handleNext}
            disabled={!isPageComplete}
            className={`inline-flex items-center justify-center text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 h-12 px-8 py-2 rounded-full shadow-sm ${
              isPageComplete 
                ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105" 
                : "bg-muted text-muted-foreground"
            }`}
          >
            {currentPage === totalPages - 1 ? "Complete Assessment" : "Next Page"} <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
