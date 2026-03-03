import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { Clock, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Instructions() {
  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12 px-4 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-50/40 via-transparent to-transparent opacity-80 z-0" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-white rounded-[2rem] shadow-xl border border-border/50 p-8 md:p-14 relative z-10"
        >
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-4 tracking-tight">Before You Begin</h1>
            <p className="text-lg text-muted-foreground font-medium">Read these quick instructions to get the most accurate results.</p>
          </div>
          
          <div className="space-y-6 mb-12">
            <div className="flex gap-5 p-6 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground mb-1">Time Commitment</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">The assessment takes approximately 10–15 minutes to complete. Please ensure you have enough uninterrupted time.</p>
              </div>
            </div>
            
            <div className="flex gap-5 p-6 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground mb-1">Answer Format</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">Most questions use a 5-point scale from "Strongly Disagree" to "Strongly Agree". Try not to overthink your responses.</p>
              </div>
            </div>
            
            <div className="flex gap-5 p-6 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                <AlertCircle className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground mb-1">Be Honest</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">There are no right or wrong answers. The most accurate career matches come from answering exactly how you feel, not how you think you should answer.</p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center pt-8 border-t border-border/50">
            <Link href="/assessment">
              <button className="inline-flex items-center justify-center whitespace-nowrap font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 py-2 rounded-full w-full sm:w-auto text-lg shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5">
                Begin Assessment <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
