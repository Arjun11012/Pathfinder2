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
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12 md:py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center rounded-full bg-green-100 text-green-700 px-3 py-1 text-sm font-medium mb-4">
            <CheckCircle2 className="w-4 h-4 mr-2" /> Assessment Complete
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Your Professional Profile</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Based on your responses, we've generated a comprehensive analysis of your psychological profile and ideal career paths.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* RIASEC Chart */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl shadow-sm border p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Compass className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold">Interest Profile (RIASEC)</h2>
            </div>
            <RadarChartComponent data={riasecData} color="#3b82f6" />
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Your profile indicates a strong inclination towards Investigative and Social environments.
            </p>
          </motion.div>

          {/* Big Five Chart */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl shadow-sm border p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-semibold">Personality Profile (Big Five)</h2>
            </div>
            <RadarChartComponent data={bigFiveData} color="#4f46e5" />
            <p className="text-sm text-muted-foreground mt-4 text-center">
              High Openness and Conscientiousness suggest you excel in structured yet innovative roles.
            </p>
          </motion.div>
        </div>

        {/* Strengths & Values */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" /> Top Strengths
            </h3>
            <div className="flex flex-wrap gap-2">
              {strengths.map(s => (
                <div key={s} className="px-4 py-2 bg-white border rounded-xl shadow-sm font-medium text-sm">
                  {s}
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" /> Core Values
            </h3>
            <div className="flex flex-wrap gap-2">
              {values.map(v => (
                <div key={v} className="px-4 py-2 bg-primary/5 text-primary border border-primary/20 rounded-xl font-medium text-sm">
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
        >
          <div className="mb-8 border-b pb-4">
            <h2 className="text-2xl font-bold">Recommended Career Paths</h2>
            <p className="text-muted-foreground">Based on an 85%+ alignment with your overall profile.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {careers.map((career, i) => (
              <div key={i} className="bg-card rounded-2xl border shadow-sm hover:shadow-md transition-all p-6 flex flex-col h-full group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{career.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {career.tags.map(tag => (
                        <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="text-2xl font-black text-primary">{career.match}%</div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Match</div>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-6 flex-1">
                  {career.desc}
                </p>
                
                <div className="pt-4 border-t flex justify-between items-center text-sm font-medium text-primary group-hover:text-primary/80 transition-colors">
                  View Details <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
