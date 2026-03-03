import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLocation } from "wouter";
import { Clock, CheckCircle2, AlertCircle, ArrowRight, User, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";

export default function Instructions() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValid = name.trim().length >= 2 && email.includes("@") && email.includes(".");

  const handleStart = async () => {
    if (!isValid) return;
    setLoading(true);
    setError("");
    try {
      const res = await apiRequest("POST", "/api/submissions", {
        userName: name.trim(),
        userEmail: email.trim(),
      });
      const submission = await res.json();
      setLocation(`/assessment?sid=${submission.id}`);
    } catch (err: any) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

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
          
          <div className="space-y-6 mb-10">
            <div className="flex gap-5 p-6 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground mb-1">Time Commitment</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">The assessment takes approximately 10-15 minutes to complete. Please ensure you have enough uninterrupted time.</p>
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

          <div className="border-t border-border/50 pt-8 space-y-5">
            <h3 className="text-lg font-bold text-center mb-2">Enter your details to begin</h3>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                data-testid="input-name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full h-14 pl-12 pr-4 rounded-2xl border border-border/50 bg-white text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                data-testid="input-email"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full h-14 pl-12 pr-4 rounded-2xl border border-border/50 bg-white text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
            {error && (
              <p className="text-red-500 text-sm font-medium text-center">{error}</p>
            )}
            <div className="flex justify-center pt-4">
              <button
                data-testid="button-begin-assessment"
                onClick={handleStart}
                disabled={!isValid || loading}
                className="inline-flex items-center justify-center whitespace-nowrap font-bold transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 py-2 rounded-full w-full sm:w-auto text-lg shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5"
              >
                {loading ? "Starting..." : "Begin Assessment"} <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
