import { motion } from "motion/react";
import { Brain, Cpu, History, Milestone, Users, Zap } from "lucide-react";
import TiltCard from "./ui/TiltCard";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  align: "left" | "right";
  people?: string[];
}

const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: "2014–2015",
    title: "Google & Baidu Research",
    description: "Dario Amodei and Chris Olah pioneer deep learning and neural network interpretability at Google Brain and Baidu.",
    icon: <Cpu className="w-5 h-5" />,
    align: "left",
    people: ["Dario Amodei", "Chris Olah"]
  },
  {
    year: "2015–2020",
    title: "The OpenAI Era",
    description: "The core founding group leads development of GPT-2 and GPT-3, while Daniela Amodei leads Stripe's Risk operations.",
    icon: <Zap className="w-5 h-5" />,
    align: "right",
    people: ["Dario Amodei", "Daniela Amodei", "Tom Brown", "Jared Kaplan"]
  },
  {
    year: "2021",
    title: "Anthropic Founded",
    description: "Split from OpenAI over safety concerns. Seven co-founders commit to building an AI safety-first research company.",
    icon: <Users className="w-5 h-5" />,
    align: "left",
    people: ["Jack Clark", "Sam McCandlish", "Ben Mann"]
  },
  {
    year: "2022",
    title: "Claude Incubation",
    description: "Internal training of the first Claude models with Constitutional AI principles for safer alignment.",
    icon: <Brain className="w-5 h-5" />,
    align: "right"
  },
  {
    year: "2023",
    title: "Public Launch",
    description: "Claude is released to the world, setting new benchmarks in coding, reasoning, and human-AI safety.",
    icon: <Milestone className="w-5 h-5" />,
    align: "left"
  }
];

export default function Evolution() {
  return (
    <section id="evolution" className="relative py-32 md:py-48 px-6 bg-deep-violet text-white overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,#8D7CFF,transparent_70%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8"
        >
          <History className="w-4 h-4 text-neon-green" />
          <span className="text-xs font-black uppercase tracking-[0.2em] text-white/70">Lineage of Intelligence</span>
        </motion.div>
        
        <h2 className="text-6xl md:text-8xl font-black mb-8 leading-none tracking-tight uppercase">
          Founding <span className="text-neon-green">Roots</span>
        </h2>
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-medium mb-12">
          The journey from OpenAI research to the safety-first constitutional AI revolutionary known as Claude.
        </p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          onClick={() => document.getElementById("timeline-content")?.scrollIntoView({ behavior: "smooth" })}
          className="bg-neon-green text-primary-black px-10 py-5 rounded-full font-black uppercase italic glow-green hover:scale-105 transition-all text-sm"
        >
          View Full Milestones
        </motion.button>
      </div>

      <div id="timeline-content" className="max-w-5xl mx-auto relative px-4 sm:px-0">
        {/* Central Vertical Line with Animation */}
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          whileInView={{ height: '100%', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute left-1/2 top-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent transform -translate-x-1/2 hidden md:block" 
        />

        <div className="space-y-16 md:space-y-32">
          {TIMELINE_DATA.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ 
                opacity: 0, 
                x: event.align === "left" ? -30 : 30,
                y: 20,
                scale: 0.95
              }}
              whileInView={{ 
                opacity: 1, 
                x: 0,
                y: 0,
                scale: 1
              }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 0.1
              }}
              className={`relative flex flex-col md:flex-row items-center justify-between gap-8 ${
                event.align === "right" ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Node */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring" }}
                className="absolute left-1/2 top-0 transform -translate-x-1/2 w-4 h-4 bg-neon-green rounded-full glow-green hidden md:block z-20" 
              />

              {/* Content Card */}
              <div className="w-full md:w-[42%]">
                <TiltCard className="glass p-8 lg:p-12 rounded-[40px] border-white/10 hover:border-neon-green/30 shadow-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-neon-green group-hover:scale-110 group-hover:bg-neon-green group-hover:text-primary-black transition-all">
                      {event.icon}
                    </div>
                    <span className="text-2xl font-black text-neon-green">{event.year}</span>
                  </div>
                  
                  <h3 className="text-3xl font-black mb-4 uppercase tracking-tight leading-none group-hover:text-neon-green transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed font-medium mb-6">
                    {event.description}
                  </p>

                  {event.people && (
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                      {event.people.map((person, pIdx) => (
                        <span key={pIdx} className="text-[10px] font-black uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full text-white/40">
                          {person}
                        </span>
                      ))}
                    </div>
                  )}
                </TiltCard>
              </div>

              {/* Spacer for symmetrical layout */}
              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-electric-blue/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-green/10 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
}
