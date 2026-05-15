import { TooltipProvider } from "@/components/ui/tooltip";
import SmoothScroll from "./components/SmoothScroll";
import ThreeScene from "./components/ThreeScene";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Achievements from "./components/Achievements";
import Evolution from "./components/Evolution";
import Showcase from "./components/Showcase";
import CommunitySection from "./components/CommunitySection";
import ImageMarquee from "./components/ImageMarquee";
import CommunityCTA from "./components/CommunityCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <TooltipProvider>
      <SmoothScroll>
        <div className="relative min-h-screen selection:bg-neon-green selection:text-primary-black overflow-x-hidden pt-0 dark">
          <div className="noise" />
          
          {/* Background Atmosphere */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-deep-violet opacity-20 blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-neon-green opacity-10 blur-[120px]"></div>
            <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-electric-blue opacity-15 blur-[100px]"></div>
            <div className="grid-overlay" />
          </div>

          <ThreeScene />
          <Navbar />
          <main className="relative z-10 w-full">
            <Hero />
            <Achievements />
            <Evolution />
            <Showcase />
            <CommunitySection />
            <ImageMarquee />
            <CommunityCTA />
            <Footer />
          </main>
        </div>
      </SmoothScroll>
    </TooltipProvider>
  );
}

