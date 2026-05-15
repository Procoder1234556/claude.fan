import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Code, Edit3, Search, MessageSquare, Shield, Globe } from "lucide-react";
import TiltCard from "./ui/TiltCard";

const CAPABILITIES = [
  { icon: <Code className="w-8 h-8" />, color: "text-electric-blue", title: "Technical Coding", desc: "Complex software engineering and architectural design with precision." },
  { icon: <Edit3 className="w-8 h-8" />, color: "text-neon-green", title: "Creative Synthesis", desc: "Generating unique perspectives and high-quality long-form content." },
  { icon: <Search className="w-8 h-8" />, color: "text-ai-purple", title: "Deep Research", desc: "Analyzing massive datasets with human-equivalent context understanding." },
  { icon: <MessageSquare className="w-8 h-8" />, color: "text-holographic-cyan", title: "Nuanced Dialogue", desc: "Engaging in helpful, honest, and harmless conversational flows." },
  { icon: <Shield className="w-8 h-8" />, color: "text-white", title: "Safety Native", desc: "Built with Constitutional AI principles for reliable ethical boundaries." },
  { icon: <Globe className="w-8 h-8" />, color: "text-electric-blue", title: "Multimodal Power", desc: "Understanding images, documents, and visual abstractions instantly." },
];

export default function Showcase() {
  return (
    <section id="capabilities" className="bg-primary-black py-32 md:py-48 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:max-w-xl"
          >
            <h2 className="text-6xl md:text-8xl font-black text-white leading-none uppercase italic mb-8">
              Limitless <br />
              Ability.
            </h2>
            <p className="text-xl text-muted-foreground font-medium italic">
              From sophisticated coding to nuanced cultural understanding, Claude is built to be your most capable partner.
            </p>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onClick={() => {
              window.dispatchEvent(new CustomEvent("community-switch-tab", { detail: { tab: "videos" } }));
              setTimeout(() => {
                document.getElementById("articles-videos")?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="flex items-center gap-4 text-neon-green font-bold uppercase tracking-widest text-sm group hover:scale-105 transition-all"
          >
            <div className="w-12 h-[1px] bg-neon-green transition-all group-hover:w-16" />
            Watch Video Showcase
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CAPABILITIES.map((cap, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                type: "spring",
                stiffness: 80,
                damping: 15,
                delay: i * 0.1 
              }}
              className="group"
            >
              <TiltCard className="holographic-card">
                <div className="bg-white/5 h-full rounded-[31px] p-10 flex flex-col gap-8 transition-colors group-hover:bg-white/10">
                  <div className={`${cap.color} transition-transform duration-500 group-hover:scale-110 group-hover:glow-blue`}>
                    {cap.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4 uppercase">{cap.title}</h3>
                    <p className="text-muted-foreground font-medium leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-electric-blue/5 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-ai-purple/5 rounded-full blur-[150px]" />
    </section>
  );
}
