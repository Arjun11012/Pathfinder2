import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RadarChartComponent } from "@/components/RadarChartComponent";
import { CheckCircle2, ChevronRight, Award, Compass, Star } from "lucide-react";
import { motion } from "framer-motion";

// Dummy Data
const riasecData = [
  { subject: 'Realistic', A: 45, fullMark: 100 },
  { subject: 'Investigative', A: 85, fullMark: 100 },
  { subject: 'Artistic', A: 65, fullMark: 100 },
  { subject: 'Social', A: 70, fullMark: 100 },
  { subject: 'Enterprising', A: 60, fullMark: 100 },
  { subject: 'Conventional', A: 40, fullMark: 100 },
];

const bigFiveData = [
  { subject: 'Openness', A: 80, fullMark: 100 },
  { subject: 'Conscientiousness', A: 75, fullMark: 100 },
  { subject: 'Extraversion', A: 55, fullMark: 100 },
  { subject: 'Agreeableness', A: 65, fullMark: 100 },
  { subject: 'Neuroticism', A: 35, fullMark: 100 },
];

const strengths = [
  "Analytical Thinking", 
  "Problem Solving", 
  "Empathy", 
  "Adaptability"
];

const values = ["Intellectual Stimulation", "Autonomy", "Helping Others", "Innovation"];

const careers = [
  {
    title: "Data Scientist",
    match: 92,
    tags: ["Investigative", "Analytical", "High Demand"],
    desc: "Extracts meaning from complex data sets using statistical methodology."
  },
  {
    title: "UX Researcher",
    match: 88,
    tags: ["Investigative", "Social", "Creative"],
    desc: "Studies target users to collect and analyze data that helps inform product design."
  },
  {
    title: "Clinical Psychologist",
    match: 85,
    tags: ["Social", "Investigative", "Empathetic"],
    desc: "Diagnoses and treats mental, emotional, and behavioral disorders."
  },
  {
    title: "Product Manager",
    match: 81,
    tags: ["Enterprising", "Analytical", "Leadership"],
    desc: "Guides the success of a product and leads the cross-functional team."
  }
];

export default function Results() {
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
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Your Professional Profile</h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Based on your responses, we've generated a comprehensive analysis of your psychological profile and ideal career paths.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16 relative z-10">
          {/* RIASEC Chart */}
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
              Your profile indicates a strong inclination towards Investigative and Social environments.
            </p>
          </motion.div>

          {/* Big Five Chart */}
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
              High Openness and Conscientiousness suggest you excel in structured yet innovative roles.
            </p>
          </motion.div>
        </div>

        {/* Strengths & Values */}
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
              {strengths.map(s => (
                <div key={s} className="px-4 py-2.5 bg-white border border-border/50 rounded-xl shadow-sm font-bold text-sm text-foreground hover:border-orange-200 transition-colors cursor-default">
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
              {values.map(v => (
                <div key={v} className="px-4 py-2.5 bg-orange-50/50 text-orange-600 border border-orange-200/50 rounded-xl font-bold text-sm hover:bg-orange-50 transition-colors cursor-default">
                  {v}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Career Matches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative z-10"
        >
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold mb-3 tracking-tight">Recommended Career Paths</h2>
            <p className="text-lg text-muted-foreground font-medium">Based on an 85%+ alignment with your overall profile.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
            {careers.map((career, i) => (
              <div key={i} className="bg-white rounded-[2rem] border border-border/50 shadow-sm hover:shadow-xl hover:border-orange-200/50 transition-all duration-300 p-8 flex flex-col h-full group cursor-pointer hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground tracking-tight">{career.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {career.tags.map(tag => (
                        <span key={tag} className="text-xs font-bold bg-secondary text-muted-foreground px-3 py-1.5 rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end shrink-0 ml-4">
                    <div className="text-3xl font-black text-primary">{career.match}%</div>
                    <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider mt-1">Match</div>
                  </div>
                </div>
                
                <p className="text-base text-muted-foreground mb-8 flex-1 font-medium leading-relaxed">
                  {career.desc}
                </p>
                
                <div className="pt-6 border-t border-border/50 flex justify-between items-center text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                  View Details 
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </main>
      <Footer />
    </div>
  );
}
