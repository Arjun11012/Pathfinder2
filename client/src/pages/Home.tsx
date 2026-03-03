import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { ArrowRight, Brain, Target, Briefcase, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40 bg-grid-pattern">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-50/50 via-background to-background opacity-80 z-0" />
          <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-orange-200/50 bg-orange-50 text-orange-600 mb-8 shadow-sm"
              data-testid="badge-trust"
            >
              <span className="flex h-2 w-2 rounded-full bg-orange-500 mr-2"></span>
              Trusted by 10,000+ students
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6 leading-[1.1]"
              data-testid="text-hero-title"
            >
              Discover Your Ideal <br className="hidden md:block"/>Career Path
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed font-medium"
              data-testid="text-hero-subtitle"
            >
              Take a scientifically designed psychometric assessment based on your interests, personality, strengths, and values.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md"
            >
              <Link href="/instructions">
                <button data-testid="button-start-assessment" className="inline-flex items-center justify-center whitespace-nowrap font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 py-2 rounded-full w-full sm:w-auto text-base shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5">
                  Start Assessment <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold mb-4 tracking-tight" data-testid="text-how-it-works">How It Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">Three simple steps to finding the career you were meant for.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: "Step 1",
                  title: "Answer Questions",
                  description: "Complete a comprehensive 15-minute evaluation covering personality, interests, and logic.",
                  icon: <Brain className="h-6 w-6 text-orange-500" />
                },
                {
                  step: "Step 2",
                  title: "Get Detailed Analysis",
                  description: "Receive an in-depth profile detailing your unique psychological traits and core strengths.",
                  icon: <Target className="h-6 w-6 text-orange-500" />
                },
                {
                  step: "Step 3",
                  title: "Explore Career Matches",
                  description: "Review curated career recommendations ranked by compatibility with your profile.",
                  icon: <Briefcase className="h-6 w-6 text-orange-500" />
                }
              ].map((item, i) => (
                <div key={i} data-testid={`card-step-${i}`} className="group relative p-8 bg-card rounded-3xl shadow-sm border border-border/50 hover:shadow-xl hover:border-orange-100 transition-all duration-300">
                  <div className="flex justify-between items-start mb-6">
                    <div className="h-14 w-14 rounded-2xl bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 group-hover:scale-110 transition-all duration-300">
                      {item.icon}
                    </div>
                    <span className="text-sm font-bold text-orange-500/50 uppercase tracking-wider">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-medium">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 container mx-auto px-4 bg-secondary/30 rounded-[3rem] my-12 border border-border/50 max-w-[95%]">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4 tracking-tight" data-testid="text-insights-title">Comprehensive Insights</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">Our methodology draws from multiple psychological frameworks to give you a complete picture.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Interest Profiling",
                desc: "RIASEC model analysis to find environments where you'll thrive.",
                icon: <Target className="h-5 w-5" />
              },
              {
                title: "Personality Insights",
                desc: "Big Five traits breakdown to understand your working style.",
                icon: <Brain className="h-5 w-5" />
              },
              {
                title: "Strength Mapping",
                desc: "Identify your innate capabilities and cognitive advantages.",
                icon: <Zap className="h-5 w-5" />
              },
              {
                title: "Career Recommendations",
                desc: "Data-driven matching against hundreds of modern professions.",
                icon: <Briefcase className="h-5 w-5" />
              }
            ].map((feature, idx) => (
              <div key={idx} data-testid={`card-feature-${idx}`} className="p-8 rounded-3xl bg-white shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:-translate-y-1">
                <div className="mb-6 text-orange-500 bg-orange-50 w-12 h-12 rounded-xl flex items-center justify-center">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-bold mb-3">{feature.title}</h4>
                <p className="text-muted-foreground leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
