import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Brain, Menu, LogIn, LogOut, User, Settings, ShieldCheck, FileText, Video as VideoIcon, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { auth, loginWithGoogle, logout, firebaseService } from "@/lib/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ProfileModal from "./ProfileModal";

const NAV_LINKS = [
  { name: "Achievements", href: "#achievements" },
  { name: "Evolution", href: "#evolution" },
  { name: "Capabilities", href: "#capabilities" },
  { name: "Community", href: "#community" },
  { name: "Media", href: "#articles-videos" },
];

interface PendingCounts {
  articles: number;
  posts: number;
  videos: number;
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [pendingCounts, setPendingCounts] = useState<PendingCounts>({ articles: 0, posts: 0, videos: 0 });

  const isAdmin = user?.email === 'nikunjrustagi1@gmail.com' && user?.emailVerified;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      unsubscribeAuth();
    };
  }, []);

  useEffect(() => {
    if (!isAdmin || !user) {
      setPendingCounts({ articles: 0, posts: 0, videos: 0 });
      return;
    }

    const unsubArticles = firebaseService.getArticles((articles) => {
      if (!articles) return;
      setPendingCounts(prev => ({ ...prev, articles: articles.filter(a => a?.status === 'pending').length }));
    }, user, true);

    const unsubPosts = firebaseService.getPosts((posts) => {
      if (!posts) return;
      setPendingCounts(prev => ({ ...prev, posts: posts.filter(p => p?.status === 'pending').length }));
    }, user, true);

    const unsubVideos = firebaseService.getVideos((videos) => {
      if (!videos) return;
      setPendingCounts(prev => ({ ...prev, videos: videos.filter(v => v?.status === 'pending').length }));
    }, user, true);

    return () => {
      unsubArticles();
      unsubPosts();
      unsubVideos();
    };
  }, [isAdmin, user]);

  const scrollToId = (id: string) => {
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6"
    >
      <nav
        className={`flex items-center justify-between w-full max-w-7xl px-8 lg:px-12 py-5 rounded-full transition-all duration-300 ${
          isScrolled ? "glass-dark shadow-2xl py-3" : "bg-white/5 border border-white/5"
        }`}
      >
        <div 
          className="flex items-center gap-3 shrink-0 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-10 h-10 bg-neon-green rounded-full flex items-center justify-center glow-green transition-transform group-hover:scale-110">
            <Brain className="text-primary-black w-6 h-6" />
          </div>
          <span className="font-black text-xl tracking-tighter hidden lg:block ml-2 text-white">CLAUDE.FAN</span>
        </div>

        <div className="hidden md:flex items-center justify-center gap-1 lg:gap-3 xl:gap-10 flex-1 px-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToId(link.href)}
              className="text-[9px] lg:text-[11px] xl:text-[13px] font-black uppercase tracking-[0.1em] xl:tracking-[0.2em] text-white/50 hover:text-white transition-all hover:bg-white/5 px-2 lg:px-4 py-2 rounded-full whitespace-nowrap cursor-pointer"
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 lg:gap-4 shrink-0 justify-end">
          {user ? (
            <div className="flex items-center gap-2 lg:gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <button className="flex items-center gap-2 bg-white/5 px-2 lg:px-4 py-2 rounded-full border border-white/10 cursor-pointer hover:bg-white/10 transition-colors group outline-none focus-visible:ring-2 focus-visible:ring-neon-green/50">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt={user.displayName || ""} className="w-5 h-5 lg:w-7 lg:h-7 rounded-full" />
                      ) : (
                        <User className="w-4 h-4 text-white/50" />
                      )}
                      <span className="text-[10px] lg:text-sm font-black text-white/80 group-hover:text-white truncate max-w-[50px] sm:max-w-[100px] lg:max-w-[150px]">{user.displayName?.split(' ')[0]}</span>
                    </button>
                  }
                />
                <DropdownMenuContent align="end" className="w-56 bg-primary-black border-white/10 text-white rounded-2xl p-2 mt-2 glass-dark shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="px-3 py-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-white/30">Intelligence Hub</p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-white/5" />
                    <DropdownMenuItem onClick={() => setIsProfileOpen(true)} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-neon-green hover:text-primary-black transition-all cursor-pointer group">
                      <Settings className="w-4 h-4 text-neon-green group-hover:text-primary-black" />
                      <span className="font-bold text-sm">System Profile</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  {isAdmin && (
                    <>
                      <DropdownMenuSeparator className="bg-white/5" />
                      <DropdownMenuGroup>
                        <DropdownMenuLabel className="px-3 py-2">
                          <p className="text-[10px] font-black uppercase tracking-widest text-white/30">Pending Approvals</p>
                        </DropdownMenuLabel>
                        <div className="px-3 py-2 space-y-2">
                          <div className="grid grid-cols-3 gap-2">
                            <div className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
                              <FileText className="w-3 h-3 text-neon-green mx-auto mb-1" />
                              <p className="text-xs font-black">{pendingCounts.articles}</p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
                              <MessageSquare className="w-3 h-3 text-neon-green mx-auto mb-1" />
                              <p className="text-xs font-black">{pendingCounts.posts}</p>
                            </div>
                            <div className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
                              <VideoIcon className="w-3 h-3 text-neon-green mx-auto mb-1" />
                              <p className="text-xs font-black">{pendingCounts.videos}</p>
                            </div>
                          </div>
                        </div>
                        <DropdownMenuItem 
                          onClick={() => scrollToId('#articles-videos')}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-neon-green hover:text-primary-black transition-all cursor-pointer group"
                        >
                          <ShieldCheck className="w-4 h-4 text-neon-green group-hover:text-primary-black" />
                          <span className="font-bold text-sm">Admin Access</span>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </>
                  )}
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem onClick={logout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-500 hover:text-white transition-all cursor-pointer group">
                    <LogOut className="w-4 h-4 text-red-500 group-hover:text-white" />
                    <span className="font-bold text-sm">Terminate Session</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Button 
              onClick={loginWithGoogle}
              className="hidden sm:flex bg-neon-green text-primary-black hover:bg-neon-green/80 rounded-full font-black uppercase italic tracking-wider glow-green border-none h-10 px-6 gap-2 transition-all active:scale-95"
            >
              <LogIn className="w-4 h-4" /> Sign In
            </Button>
          )}
          
          <Sheet>
            <SheetTrigger
              render={
                <button className="md:hidden text-white hover:bg-white/10 rounded-full p-2 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-neon-green/50">
                  <Menu className="w-6 h-6" />
                </button>
              }
            />
            <SheetContent side="right" className="bg-primary-black border-white/10 text-white w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-12">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => {
                      scrollToId(link.href);
                    }}
                    className="text-2xl font-black uppercase italic tracking-tighter text-left hover:text-neon-green transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
                {isAdmin && (
                  <div className="space-y-4">
                    <button
                      onClick={() => scrollToId("#articles-videos")}
                      className="text-2xl font-black uppercase italic tracking-tighter text-left text-neon-green"
                    >
                      Admin Dashboard
                    </button>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                        <FileText className="w-4 h-4 text-neon-green mb-2" />
                        <p className="text-xl font-black">{pendingCounts.articles}</p>
                        <p className="text-[8px] font-black uppercase tracking-widest text-white/30">Articles</p>
                      </div>
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                        <MessageSquare className="w-4 h-4 text-neon-green mb-2" />
                        <p className="text-xl font-black">{pendingCounts.posts}</p>
                        <p className="text-[8px] font-black uppercase tracking-widest text-white/30">Posts</p>
                      </div>
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                        <VideoIcon className="w-4 h-4 text-neon-green mb-2" />
                        <p className="text-xl font-black">{pendingCounts.videos}</p>
                        <p className="text-[8px] font-black uppercase tracking-widest text-white/30">Videos</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="mt-8 space-y-4">
                  {!user && (
                      <Button 
                        onClick={loginWithGoogle}
                        className="bg-neon-green text-primary-black hover:bg-neon-green/80 rounded-full font-black uppercase italic tracking-widest w-full py-8 text-xl glow-green"
                      >
                        Sign In
                      </Button>
                  )}
                  {user && (
                     <Button 
                     onClick={logout}
                     className="bg-white/5 text-white hover:bg-red-500 rounded-full font-black uppercase italic tracking-widest w-full py-8 text-xl"
                   >
                     Terminate Session
                   </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>

    {user && (
      <ProfileModal 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
        user={user} 
      />
    )}
    </>
  );
}
