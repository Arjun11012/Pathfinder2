import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { Clock, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Instructions() {
  return (
    <div className="min-h-screen flex flex-col bg-muted/10">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-card rounded-2xl shadow-lg border p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-3">Before You Begin</h1>
            <p className="text-muted-foreground">Read these quick instructions to get the most accurate results.</p>
          </div>
          
          <div className="space-y-6 mb-10">
            <div className="flex gap-4 p-4 rounded-xl bg-blue-50/50 border border-blue-100 dark:bg-blue-950/20 dark:border-blue-900">
              <Clock className="h-6 w-6 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-foreground mb-1">Time Commitment</h3>
                <p className="text-sm text-muted-foreground">The assessment takes approximately 10–15 minutes to complete. Please ensure you have enough uninterrupted time.</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-4 rounded-xl bg-green-50/50 border border-green-100 dark:bg-green-950/20 dark:border-green-900">
              <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-foreground mb-1">Answer Format</h3>
                <p className="text-sm text-muted-foreground">Most questions use a 5-point scale from "Strongly Disagree" to "Strongly Agree". Try not to overthink your responses.</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-4 rounded-xl bg-amber-50/50 border border-amber-100 dark:bg-amber-950/20 dark:border-amber-900">
              <AlertCircle className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-foreground mb-1">Be Honest</h3>
                <p className="text-sm text-muted-foreground">There are no right or wrong answers. The most accurate career matches come from answering exactly how you feel, not how you think you should answer.</p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center pt-4 border-t">
            <Link href="/assessment">
              <button className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-12 px-8 py-2 rounded-full w-full sm:w-auto text-lg">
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
