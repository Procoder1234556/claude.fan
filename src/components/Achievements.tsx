import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Brain, Code, Cpu } from "lucide-react";
import TiltCard from "./ui/TiltCard";

const STATS = [
  { label: "Context Window", value: "200K+", icon: <Sparkles className="w-5 h-5" /> },
  { label: "Reasoning Score", value: "98.2%", icon: <Brain className="w-5 h-5" /> },
  { label: "Code Mastery", value: "Elite", icon: <Code className="w-5 h-5" /> },
  { label: "Safety Align", value: "Verified", icon: <Cpu className="w-5 h-5" /> },
];

export default function Achievements() {
  return (
    <section id="achievements" className="bg-soft-white py-32 md:py-48 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-secondary font-bold uppercase tracking-[0.3em] text-sm block mb-8">
            Global Benchmarks
          </span>
          <h2 className="text-[clamp(44px,7vw,100px)] font-black text-primary-black leading-[1.1] tracking-tight uppercase">
            Surpassing Human <br className="hidden md:block" />
            <span className="inline-flex items-center gap-4 bg-primary-black text-soft-white px-8 py-2 rounded-full transform -rotate-1 mx-2">
              <Sparkles className="w-12 h-12 text-neon-green" /> Excellence
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 12,
                delay: idx * 0.1 
              }}
              className="group"
            >
              <TiltCard className="bg-white p-8 lg:p-10 rounded-[32px] border border-black/5 flex flex-col justify-between group-hover:bg-primary-black transition-colors duration-500 shadow-xl shadow-black/5" glareColor="rgba(0,0,0,0.05)">
                <div className="w-14 h-14 rounded-[20px] bg-soft-white flex items-center justify-center text-primary-black transition-all duration-500 group-hover:scale-110 group-hover:bg-neon-green mb-8">
                  {stat.icon}
                </div>
                <div>
                  <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs block mb-4 group-hover:text-white/50">
                    {stat.label}
                  </span>
                  <span className="text-5xl md:text-6xl font-black text-primary-black block group-hover:text-white transition-colors">
                    {stat.value}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-32 text-center"
        >
          <p className="text-3xl md:text-5xl font-bold text-primary-black max-w-5xl mx-auto leading-tight italic">
            "Claude doesn't just process data; it understands context, nuances, and the underlying intent of human interaction with unprecedented clarity."
          </p>
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="w-40 h-[1px] bg-black/10" />
            <span className="font-bold text-primary-black/40 uppercase tracking-widest text-sm">Industry consensus 2026</span>
            <div className="w-40 h-[1px] bg-black/10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
