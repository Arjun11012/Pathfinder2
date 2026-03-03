import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

// Mock data
const MOCK_QUESTIONS = [
  // Interests (RIASEC)
  { id: 1, text: "I enjoy working with tools, machines, or equipment to build or fix things." },
  { id: 2, text: "I enjoy solving complex scientific or mathematical problems that require deep thinking." },
  { id: 3, text: "I enjoy creating art, music, writing, or other forms of creative expression." },
  { id: 4, text: "I enjoy helping people solve their problems or overcome challenges." },
  { id: 5, text: "I enjoy leading teams and taking charge of projects to achieve goals." },
  { id: 6, text: "I enjoy organizing data, maintaining accurate records, and managing details." },
  
  // Personality
  { id: 7, text: "I feel energized when I'm around other people and enjoy social interactions." },
  { id: 8, text: "I am naturally sympathetic and can easily understand others' feelings and perspectives." },
  { id: 9, text: "I remain calm and composed even in stressful or challenging situations." },
  { id: 10, text: "I am highly organized and like to plan ahead to ensure everything is done properly." },
  { id: 11, text: "I actively seek out new experiences and enjoy learning about unfamiliar topics." },

  // Strengths
  { id: 12, text: "I am skilled at breaking down complex problems into smaller parts and finding logical solutions." },
  { id: 13, text: "I can easily visualize three-dimensional objects and understand spatial relationships." },
  { id: 14, text: "People find it easy to talk to me, and I build rapport quickly with others." },
  { id: 15, text: "I frequently come up with original ideas and innovative solutions to problems." },

  // Values
  { id: 16, text: "It is important to me to accomplish challenging goals and see tangible results from my work." },
  { id: 17, text: "I prefer having the freedom to make my own decisions without constant supervision." },
  { id: 18, text: "I want my work to contribute to making the world a better place and helping others." },
  { id: 19, text: "Job stability, steady income, and long-term security are top priorities for me." }
];

const OPTIONS = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" },
];

export default function Assessment() {
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  
  const question = MOCK_QUESTIONS[currentIndex];
  const progress = ((currentIndex) / MOCK_QUESTIONS.length) * 100;
  
  const handleSelect = (value: number) => {
    setAnswers(prev => ({ ...prev, [question.id]: value }));
    
    // Auto advance after slight delay
    setTimeout(() => {
      if (currentIndex < MOCK_QUESTIONS.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        // Complete
        setLocation("/results");
      }
    }, 400);
  };
  
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />
      
      {/* Progress Header */}
      <div className="w-full bg-background border-b sticky top-16 z-40">
        <div className="h-1.5 w-full bg-muted overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="container mx-auto px-4 py-3 flex justify-between text-sm font-medium text-muted-foreground">
          <span>Question {currentIndex + 1} of {MOCK_QUESTIONS.length}</span>
          <span>{Math.round(progress)}% Completed</span>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-3xl relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full absolute inset-0 flex flex-col justify-center"
            >
              <div className="bg-card rounded-2xl shadow-md border p-8 md:p-12 mb-8">
                <h2 className="text-2xl md:text-3xl font-medium text-center mb-12 leading-relaxed">
                  "{question.text}"
                </h2>
                
                <div className="flex flex-col md:flex-row justify-between gap-3 md:gap-4">
                  {OPTIONS.map((opt) => {
                    const isSelected = answers[question.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => handleSelect(opt.value)}
                        className={`flex-1 py-4 px-2 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 group ${
                          isSelected 
                            ? "border-primary bg-primary/5 text-primary" 
                            : "border-muted bg-background hover:border-primary/50 hover:bg-muted/50 text-foreground"
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? "border-primary" : "border-muted-foreground/30 group-hover:border-primary/50"
                        }`}>
                          {isSelected && <div className="w-3 h-3 rounded-full bg-primary" />}
                        </div>
                        <span className="text-xs md:text-sm font-medium text-center">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Navigation Controls */}
        <div className="w-full max-w-3xl flex justify-between mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 text-muted-foreground hover:text-foreground h-10 px-4 py-2"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
          </button>
          
          <button
            onClick={() => {
              if (answers[question.id] && currentIndex < MOCK_QUESTIONS.length - 1) {
                setCurrentIndex(prev => prev + 1);
              } else if (answers[question.id]) {
                setLocation("/results");
              }
            }}
            disabled={!answers[question.id]}
            className="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6 py-2 rounded-full"
          >
            {currentIndex === MOCK_QUESTIONS.length - 1 ? "View Results" : "Next"} <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
