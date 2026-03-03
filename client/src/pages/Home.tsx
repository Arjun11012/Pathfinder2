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
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-background to-background opacity-60 z-0" />
          <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20 mb-6"
            >
              Sciencifically Validated Assessment
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6"
            >
              Discover Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Ideal Career Path</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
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
                <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-12 px-8 py-2 rounded-full w-full sm:w-auto">
                  Start Assessment <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Three simple steps to finding the career you were meant for.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: "01",
                  title: "Answer Questions",
                  description: "Complete a comprehensive 15-minute evaluation covering personality, interests, and logic.",
                  icon: <Brain className="h-6 w-6 text-primary" />
                },
                {
                  step: "02",
                  title: "Get Detailed Analysis",
                  description: "Receive an in-depth profile detailing your unique psychological traits and core strengths.",
                  icon: <Target className="h-6 w-6 text-primary" />
                },
                {
                  step: "03",
                  title: "Explore Career Matches",
                  description: "Review curated career recommendations ranked by compatibility with your profile.",
                  icon: <Briefcase className="h-6 w-6 text-primary" />
                }
              ].map((item, i) => (
                <div key={i} className="relative p-6 bg-card rounded-2xl shadow-sm border hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    {item.icon}
                  </div>
                  <div className="absolute top-6 right-6 text-5xl font-black text-muted/30 pointer-events-none">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Comprehensive Insights</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Our methodology draws from multiple psychological frameworks to give you a complete picture.</p>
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
              <div key={idx} className="p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors border border-transparent hover:border-border">
                <div className="mb-4 text-primary bg-background w-10 h-10 rounded-lg flex items-center justify-center shadow-sm border">
                  {feature.icon}
                </div>
                <h4 className="font-semibold mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
