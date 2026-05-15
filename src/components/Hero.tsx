import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code, ShieldCheck, Zap, MessageSquare } from "lucide-react";
import { useRef } from "react";
import TiltCard from "./ui/TiltCard";

const ACHIEVEMENT_CARDS = [
  { icon: <MessageSquare className="w-6 h-6 text-electric-blue" />, title: "Reasoning", subtitle: "98th Percentile Benchmarked" },
  { icon: <Code className="w-6 h-6 text-neon-green" />, title: "Coding ACE", subtitle: "Live Evolution: Python, Rust, TS" },
  { icon: <Zap className="w-6 h-6 text-ai-purple" />, title: "Active Memory", subtitle: "200K Token Context Window" },
];

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-32 pb-48 overflow-hidden px-6 lg:px-16">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Content */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ y: headingY, opacity }}
            className="lg:col-span-7 text-left"
          >
            <div className="inline-block px-4 py-1.5 mb-8 bg-deep-violet/20 border border-deep-violet/30 rounded-full glow-blue">
              <span className="text-ai-purple text-xs font-bold tracking-[0.2em] uppercase">Leading the AI Frontier</span>
            </div>
            
            <h1 className="text-[clamp(48px,10vw,100px)] font-black leading-[0.95] tracking-tight text-white mb-10 uppercase italic">
              Claude&nbsp;is <br />
              <span className="text-neon-green">Redefining</span> <br />
              Intelligence
            </h1>

            <p className="max-w-xl text-xl md:text-2xl text-white/60 font-medium mb-12 leading-tight">
              Experience the next generation of reasoning, creativity, and safety. A dedicated fan platform showcasing the achievements of Anthropic's most advanced model.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Button 
                onClick={() => document.getElementById("evolution")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto bg-soft-white text-primary-black hover:bg-neon-green rounded-full font-black h-16 px-12 text-lg shadow-2xl transition-all duration-300"
              >
                VIEW MILESTONES
              </Button>
              <div 
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("community-switch-tab", { detail: { tab: "videos" } }));
                  setTimeout(() => {
                    document.getElementById("articles-videos")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="flex items-center gap-4 text-white/40 hover:text-white cursor-pointer group transition-colors"
              >
                <div className="w-14 h-14 border border-white/20 rounded-full flex items-center justify-center group-hover:border-white transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
                <span className="font-bold tracking-widest text-xs uppercase">Watch Showcase</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Floating Static Cards on Desktop */}
          <div className="lg:col-span-5 relative h-[600px] hidden lg:block">
            {ACHIEVEMENT_CARDS.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50, rotate: idx % 2 === 0 ? -5 : 5 }}
                animate={{ opacity: 1, x: 0, rotate: idx === 0 ? -6 : idx === 1 ? 8 : -4 }}
                transition={{ delay: 0.3 + idx * 0.2, duration: 1 }}
                className="absolute z-10 w-[320px]"
                style={{
                  top: idx === 0 ? "5%" : idx === 1 ? "35%" : "65%",
                  left: idx === 1 ? "-10%" : "10%",
                }}
              >
                <TiltCard className="p-8 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                    {card.icon}
                  </div>
                  <h3 className="text-3xl font-black mb-2 uppercase text-white tracking-tighter">{card.title}</h3>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">{card.subtitle}</p>
                  
                  {idx === 1 && (
                    <div className="mt-8 space-y-3">
                      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[85%] bg-gradient-to-r from-neon-green to-electric-blue"></div>
                      </div>
                      <div className="flex justify-between text-[10px] font-bold text-white/30 uppercase">
                        <span>Python</span>
                        <span>Rust</span>
                        <span>TypeScript</span>
                      </div>
                    </div>
                  )}
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Cinematic Lighting Spites */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-electric-blue/20 rounded-full blur-[160px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-ai-purple/20 rounded-full blur-[180px] -z-10" />
    </section>
  );
}
