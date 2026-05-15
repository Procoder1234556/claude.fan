import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CommunityCTA() {
  return (
    <section id="community" className="bg-primary-black py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 60, scale: 0.95 }}
           whileInView={{ opacity: 1, y: 0, scale: 1 }}
           viewport={{ once: true }}
           transition={{ type: "spring", stiffness: 50, damping: 20 }}
           className="relative glass-dark rounded-[48px] p-12 md:p-24 overflow-hidden group shadow-2xl border-white/5"
         >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(184,255,59,0.1),transparent_70%)]" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-neon-green rounded-2xl flex items-center justify-center mb-8 glow-green animate-bounce">
              <Sparkles className="text-primary-black w-8 h-8" />
            </div>
            
            <h2 className="text-4xl md:text-7xl font-black text-white mb-10 max-w-4xl uppercase tracking-tight italic">
              Experience the Future of AI with <span className="text-neon-green ml-2">Claude.</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl font-medium">
              Join thousands of enthusiasts exploring the edge of intelligence. Start your journey today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
              <Button className="bg-neon-green text-primary-black hover:bg-neon-green/80 rounded-full font-bold h-16 px-12 text-xl glow-green group overflow-hidden border-none">
                Get Started Now <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 rounded-full h-16 px-12 text-xl font-bold">
                Learn More
              </Button>
            </div>
          </div>

          {/* Animated background elements */}
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -right-1/2 w-full h-full border-[1px] border-white/5 rounded-full"
          />
          <motion.div
            animate={{ 
              rotate: -360,
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/2 -left-1/2 w-full h-full border-[1px] border-white/5 rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
