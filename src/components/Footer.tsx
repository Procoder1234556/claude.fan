import { Github, Twitter, Linkedin, Brain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-20 bg-primary-black border-t border-white/5 pt-24 pb-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-neon-green rounded-2xl flex items-center justify-center glow-green">
              <Brain className="text-primary-black w-7 h-7" />
            </div>
            <span className="font-bold text-3xl tracking-tighter">CLAUDE.FAN</span>
          </div>
          <p className="text-muted-foreground text-xl max-w-md leading-relaxed">
            The leading fan platform dedicated to exploring the evolution and achievements of Anthropic's Claude AI.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-xs opacity-50">Platform</h4>
          <ul className="flex flex-col gap-4 text-muted-foreground font-medium">
            <li><a href="#" className="hover:text-neon-green transition-colors">Achievements</a></li>
            <li><a href="#" className="hover:text-neon-green transition-colors">Evolution</a></li>
            <li><a href="#" className="hover:text-neon-green transition-colors">Benchmarks</a></li>
            <li><a href="#" className="hover:text-neon-green transition-colors">Safety Research</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-xs opacity-50">Connect</h4>
          <div className="flex gap-6 mb-8 text-muted-foreground">
            <a href="#" className="hover:text-neon-green transition-colors ring-1 ring-white/10 p-3 rounded-xl hover:bg-white/5"><Twitter className="w-6 h-6" /></a>
            <a href="#" className="hover:text-neon-green transition-colors ring-1 ring-white/10 p-3 rounded-xl hover:bg-white/5"><Github className="w-6 h-6" /></a>
            <a href="#" className="hover:text-neon-green transition-colors ring-1 ring-white/10 p-3 rounded-xl hover:bg-white/5"><Linkedin className="w-6 h-6" /></a>
          </div>
          <p className="text-sm text-muted-foreground/60 italic">
            © 2026 Claude Evolution Fan Platform. Not affiliated with Anthropic.
          </p>
        </div>
      </div>

      {/* Achievement Status Bar */}
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-wrap gap-12">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Industry Status</span>
            <span className="text-sm font-bold text-neon-green">● SOTA PERFORMANCE</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Safety Grade</span>
            <span className="text-sm font-bold text-white">CONSTITUTIONAL L3</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Global Influence</span>
            <span className="text-sm font-bold text-white">12M+ DEVELOPERS</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            <div className="w-8 h-8 rounded-full border-2 border-primary-black bg-ai-purple"></div>
            <div className="w-8 h-8 rounded-full border-2 border-primary-black bg-electric-blue"></div>
            <div className="w-8 h-8 rounded-full border-2 border-primary-black bg-neon-green"></div>
          </div>
          <span className="text-xs font-medium text-white/50 tracking-tight">Trusted by AI researchers worldwide</span>
        </div>
      </div>
    </footer>
  );
}
