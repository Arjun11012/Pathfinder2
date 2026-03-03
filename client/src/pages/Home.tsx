import { Navbar } from "@/components/Navbar";
import { Link } from "wouter";
import { ArrowRight, Sparkles, MessageSquare, PenTool, Brain, Target, Zap, Search } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] font-sans text-foreground">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 pb-32">
        
        {/* Hero Section */}
        <section className="pt-20 pb-20 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center rounded-full border border-border/80 bg-white px-3 py-1.5 text-xs font-medium text-foreground mb-8 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 mr-2 text-foreground/70" />
            Reduce response time by 85%
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-foreground max-w-4xl mb-6 leading-[1.05]"
          >
            Generate engaging content instantly ready to publish
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-10 leading-relaxed"
          >
            Find key clauses, extract data, and collaborate effortlessly. workflow with enterprise-grade AI that understands context and delivers
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md"
          >
            <button className="inline-flex items-center justify-center text-sm font-medium transition-colors bg-foreground text-background hover:bg-foreground/90 h-12 px-8 rounded-full w-full sm:w-auto shadow-md">
              Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            <button className="inline-flex items-center justify-center text-sm font-medium transition-colors bg-white border border-border/80 text-foreground hover:bg-muted/50 h-12 px-8 rounded-full w-full sm:w-auto shadow-sm">
              Book A Demo <ArrowRight className="ml-2 h-4 w-4 text-muted-foreground" />
            </button>
          </motion.div>
        </section>

        {/* 3-Card Hero Mockup Grid */}
        <section className="mb-32">
          <div className="grid md:grid-cols-3 gap-6 h-auto">
            
            {/* Left Card */}
            <div className="bg-white border border-border/60 rounded-3xl p-8 shadow-sm flex flex-col items-center text-center relative overflow-hidden h-[420px]">
              <h3 className="text-lg font-semibold mb-12 w-full text-left">Always with our live chat</h3>
              
              <div className="w-48 h-48 bg-[#FFF4E5] rounded-[2rem] flex flex-col items-center justify-center shadow-sm border border-[#FFE8CC] mb-8 p-6 relative">
                 <div className="w-10 h-10 bg-[#FFE8CC] rounded-xl flex items-center justify-center mb-4">
                   <div className="w-4 h-4 bg-[#FFB020] rounded-full"></div>
                 </div>
                 <div className="text-4xl font-bold mb-2 text-foreground">300K</div>
                 <div className="text-xs font-medium text-muted-foreground">Daily Conversations</div>
                 
                 {/* Floating Elements mimicking the image */}
                 <div className="absolute top-8 left-4 w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-sm">
                   <img src="https://i.pravatar.cc/100?img=1" alt="avatar" />
                 </div>
                 <div className="absolute bottom-8 right-4 w-8 h-8 rounded-full border-2 border-white overflow-hidden shadow-sm">
                   <img src="https://i.pravatar.cc/100?img=2" alt="avatar" />
                 </div>
              </div>
              
              <div className="flex -space-x-3 mt-auto">
                {[3,4,5,6].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-muted flex items-center justify-center overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/100?img=${i}`} alt="avatar" className="w-full h-full object-cover" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-white text-muted-foreground flex items-center justify-center text-xs font-semibold z-10 shadow-sm">
                  +2K
                </div>
              </div>
            </div>

            {/* Center Card */}
            <div className="bg-white border border-border/60 rounded-3xl p-8 shadow-sm flex flex-col relative h-[420px]">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <PenTool className="w-5 h-5" />
                  <h3 className="font-semibold text-lg">AI writing Assistant</h3>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground/20"></div>
                  <div className="w-2 h-2 rounded-full bg-muted-foreground/20"></div>
                  <div className="w-2 h-2 rounded-full bg-muted-foreground/20"></div>
                </div>
              </div>
              
              <div className="flex-1 flex flex-col">
                <div className="text-xs font-medium text-muted-foreground mb-2">AI Generated</div>
                <div className="text-sm text-foreground/80 mb-6 leading-relaxed">
                  Transform Your Body in 30 Days!<br/>
                  Join thousands who've already achieved their fitness goals with our personalized workout plans.
                </div>
                
                <div className="flex items-center gap-2 text-sm font-medium mb-auto">
                  <Sparkles className="w-4 h-4 text-muted-foreground" /> Start your free trial today!
                </div>
                
                <div className="mt-8 border border-border/60 rounded-2xl p-4 bg-white shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <PenTool className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Write a facebook ad for a fitness app...</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                      <span className="flex items-center gap-1"><Sparkles className="w-3 h-3"/> CREATE</span>
                      <span className="text-foreground">PROMPT</span>
                      <span>WRITE</span>
                      <span>LEARN</span>
                      <span>CODE</span>
                    </div>
                    <button className="w-8 h-8 bg-[#FF6B4A] hover:bg-[#FF6B4A]/90 text-white rounded-lg flex items-center justify-center transition-colors shadow-sm">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div className="bg-white border border-border/60 rounded-3xl p-8 shadow-sm flex flex-col h-[420px]">
              <h3 className="font-semibold text-lg mb-8">Chat with us in AI Support</h3>
              
              <div className="flex-1 flex flex-col gap-6 text-sm">
                <div className="self-start max-w-[85%]">
                  <div className="text-[10px] font-medium text-muted-foreground mb-1">Customer · 10:30 AM</div>
                  <div className="bg-[#FAFAFA] border border-border/60 px-4 py-3 rounded-2xl rounded-tl-sm text-foreground/80 shadow-sm">
                    Hello! How are you?
                  </div>
                </div>
                
                <div className="self-end max-w-[85%] text-right">
                  <div className="text-[10px] font-medium text-muted-foreground mb-1">AI Assistant · 10:30 AM</div>
                  <div className="bg-foreground text-background px-4 py-3 rounded-2xl rounded-tr-sm inline-block text-left shadow-sm">
                    I'm fine! Can I help you?
                  </div>
                </div>

                <div className="self-start max-w-[85%]">
                  <div className="text-[10px] font-medium text-muted-foreground mb-1">Customer · 10:30 AM</div>
                  <div className="bg-[#FAFAFA] border border-border/60 px-4 py-3 rounded-2xl rounded-tl-sm text-foreground/80 shadow-sm">
                    It says my password is incorrect
                  </div>
                  <div className="flex gap-1.5 mt-3 ml-2">
                    <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce delay-75"></div>
                    <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </section>

        {/* Logos Section */}
        <section className="mb-32 text-center border-t border-border/40 pt-16">
          <p className="text-sm font-semibold text-muted-foreground mb-10">Trusted by leading companies worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-80">
            <div className="flex items-center gap-2 text-2xl font-bold font-serif tracking-tight">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/></svg>
              blend
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <span className="font-serif">B</span> bitpanda
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              hippo
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              Cerebral <span className="text-sm ml-1">∇</span>
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold font-serif tracking-tight">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/></svg>
              blend
            </div>
            <div className="flex items-center gap-2 text-2xl font-bold font-serif tracking-tight">
              cameo
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="mb-32">
          <div className="max-w-2xl mb-12">
            <h2 className="text-4xl font-semibold mb-4 tracking-tight">Powerful features for modern marketing</h2>
            <p className="text-muted-foreground text-lg">From setup to deployment in minutes, our platform handles customer conversations delivers exceptional results.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white border border-border/60 rounded-3xl p-8 shadow-sm h-[400px] flex flex-col">
              <h3 className="font-semibold text-xl mb-2">Tone Control</h3>
              <p className="text-sm text-muted-foreground mb-8">Choose from friendly, professional</p>
              
              <div className="space-y-3 flex-1 relative">
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10"></div>
                <div className="bg-white border border-border/60 rounded-2xl p-4 flex items-start gap-4 shadow-sm relative z-0">
                  <div className="bg-orange-50 text-orange-500 p-2 rounded-lg mt-0.5"><Brain className="w-5 h-5" /></div>
                  <div>
                    <div className="font-semibold text-sm">friendly</div>
                    <div className="text-[11px] text-muted-foreground mt-1 leading-relaxed">Warm, approachable, and conversational</div>
                  </div>
                </div>
                <div className="bg-red-50/40 border-2 border-red-100 rounded-2xl p-4 flex items-start gap-4 relative z-0">
                  <div className="bg-red-100 text-red-500 p-2 rounded-lg mt-0.5"><Target className="w-5 h-5" /></div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">empathetic</div>
                    <div className="text-[11px] text-muted-foreground mt-1 leading-relaxed">Understanding, caring, and supportive</div>
                  </div>
                </div>
                <div className="bg-white border border-border/60 rounded-2xl p-4 flex items-start gap-4 shadow-sm relative z-0">
                  <div className="bg-blue-50 text-blue-500 p-2 rounded-lg mt-0.5"><Zap className="w-5 h-5" /></div>
                  <div>
                    <div className="font-semibold text-sm">confident</div>
                    <div className="text-[11px] text-muted-foreground mt-1 leading-relaxed">Bold, assertive, and authoritative</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border border-border/60 rounded-3xl p-8 shadow-sm h-[400px] flex flex-col">
              <h3 className="font-semibold text-xl mb-2">SEO Optimization</h3>
              <p className="text-sm text-muted-foreground mb-8">Built-in keyword suggestions to help</p>
              
              <div className="bg-[#FAFAFA] border border-border/60 rounded-2xl p-5 flex-1 relative overflow-hidden">
                <div className="flex items-center gap-3 bg-white border border-border/60 rounded-xl p-3 text-sm mb-6 shadow-sm">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground text-xs">Search transaction</span>
                </div>
                
                <div className="space-y-6 relative z-0">
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FAFAFA] to-transparent z-10"></div>
                  <div>
                    <div className="flex justify-between text-xs mb-2 font-medium">
                      <span>content optimization</span>
                      <span className="text-muted-foreground">94%</span>
                    </div>
                    <div className="h-1.5 w-full bg-orange-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-400 w-[94%] rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-2 font-medium">
                      <span>SEO ranking strategy</span>
                      <span className="text-muted-foreground">84%</span>
                    </div>
                    <div className="h-1.5 w-full bg-orange-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-400 w-[84%] rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-2 font-medium">
                      <span>keyword density</span>
                      <span className="text-muted-foreground">72%</span>
                    </div>
                    <div className="h-1.5 w-full bg-orange-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-400 w-[72%] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border border-border/60 rounded-3xl p-8 shadow-sm h-[400px] flex flex-col">
              <h3 className="font-semibold text-xl mb-2">Multi-Language</h3>
              <p className="text-sm text-muted-foreground mb-8">Break Language Barriers</p>
              
              <div className="space-y-3 flex-1 relative">
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10"></div>
                <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted transition-colors border border-transparent hover:border-border/50">
                  <div className="w-8 h-8 rounded-full bg-[#112340] border-2 border-white shadow-sm overflow-hidden flex-shrink-0 flex items-center justify-center">
                    <div className="w-full h-[3px] bg-red-600 rotate-45"></div>
                  </div>
                  <span className="font-medium text-sm">Australian english</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-red-200 shadow-sm text-red-500 relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-red-500 rounded-l-2xl"></div>
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-red-100 overflow-hidden flex-shrink-0 flex items-center justify-center text-red-600 font-bold">
                    <span className="text-xl leading-none -mt-1">+</span>
                  </div>
                  <span className="font-medium text-sm text-foreground">Canadian English</span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted transition-colors border border-transparent hover:border-border/50">
                  <div className="w-8 h-8 rounded-full bg-[#002664] border-2 border-white shadow-sm overflow-hidden flex-shrink-0 flex items-center justify-center">
                     <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                       <div className="bg-white rounded-[1px]"></div><div className="bg-red-500 rounded-[1px]"></div>
                       <div className="bg-red-500 rounded-[1px]"></div><div className="bg-white rounded-[1px]"></div>
                     </div>
                  </div>
                  <span className="font-medium text-sm">American English</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
