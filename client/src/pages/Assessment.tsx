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
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Navbar />
      
      {/* Progress Header */}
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
            <span className="text-foreground">{Object.keys(answers).length}</span> / {MOCK_QUESTIONS.length} Answered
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
        
        {/* Navigation Controls */}
        <div className="w-full max-w-4xl flex justify-between mt-12 mb-8 bg-white p-5 rounded-full border border-border/50 shadow-lg sticky bottom-6 z-40">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 0}
            className="inline-flex items-center justify-center font-bold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 text-muted-foreground hover:text-foreground h-14 px-8 rounded-full hover:bg-secondary"
          >
            <ArrowLeft className="mr-3 h-5 w-5" /> Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={!isPageComplete}
            className={`inline-flex items-center justify-center text-base font-bold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 h-14 px-10 rounded-full ${
              isPageComplete 
                ? "bg-primary text-primary-foreground shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5" 
                : "bg-secondary text-muted-foreground"
            }`}
          >
            {currentPage === totalPages - 1 ? "Complete Assessment" : "Next Page"} <ArrowRight className="ml-3 h-5 w-5" />
          </button>
        </div>
      </main>
    </div>
  );
}
