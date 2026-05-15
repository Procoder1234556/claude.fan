import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, User, Save, MapPin, Twitter, Github, Info } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { User as FirebaseUser } from "firebase/auth";
import { firebaseService, UserProfile } from "@/lib/firebase";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: FirebaseUser;
}

export default function ProfileModal({ isOpen, onClose, user }: ProfileModalProps) {
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    uid: user.uid,
    displayName: user.displayName || "",
    email: user.email || "",
    photoURL: user.photoURL || "",
    bio: "",
    location: "",
    twitter: "",
    github: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadProfile();
    }
  }, [isOpen, user.uid]);

  const loadProfile = async () => {
    setLoading(true);
    const data = await firebaseService.getUserProfile(user.uid);
    if (data) {
      setProfile(prev => ({ ...prev, ...data }));
    }
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    await firebaseService.updateUserProfile(profile as UserProfile);
    setSaving(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-primary-black border border-white/10 rounded-[40px] shadow-2xl overflow-hidden glass-dark"
          >
            <div className="p-8 md:p-12">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-neon-green rounded-2xl shadow-[0_0_20px_rgba(184,255,59,0.3)]">
                    <User className="w-6 h-6 text-primary-black" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-white italic uppercase tracking-tight">Your <span className="text-neon-green">Profile</span></h2>
                    <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Personal Ecosystem</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {loading ? (
                <div className="py-20 flex flex-col items-center justify-center gap-4">
                  <div className="w-12 h-12 border-4 border-neon-green/20 border-t-neon-green rounded-full animate-spin" />
                  <p className="text-white/40 font-bold uppercase text-[10px] tracking-widest">Accessing Intelligence...</p>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-1 space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-1">Display Identity</label>
                        <Input
                          value={profile.displayName}
                          onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                          placeholder="Your Name"
                          className="bg-white/5 border-white/10 rounded-2xl py-6 focus:border-neon-green/50 transition-all text-white placeholder:text-white/20"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-1">Location / Coordinates</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                          <Input
                            value={profile.location}
                            onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                            placeholder="San Francisco, CA"
                            className="bg-white/5 border-white/10 rounded-2xl py-6 pl-12 focus:border-neon-green/50 transition-all text-white placeholder:text-white/20"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:w-48 flex flex-col items-center gap-4">
                      <div className="w-32 h-32 rounded-[40px] overflow-hidden border-4 border-neon-green shadow-[0_0_30px_rgba(184,255,59,0.2)]">
                        {profile.photoURL ? (
                          <img src={profile.photoURL} alt={profile.displayName} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-white/5 flex items-center justify-center">
                            <User className="w-12 h-12 text-white/10" />
                          </div>
                        )}
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-white/30">System Avatar</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-1">Personal Directives (Bio)</label>
                    <Textarea
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      placeholder="Share your purpose in the ecosystem..."
                      className="bg-white/5 border-white/10 rounded-[32px] min-h-[120px] focus:border-neon-green/50 transition-all text-white placeholder:text-white/20 p-6 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-1">Twitter Network</label>
                      <div className="relative">
                        <Twitter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                        <Input
                          value={profile.twitter}
                          onChange={(e) => setProfile({ ...profile, twitter: e.target.value })}
                          placeholder="@username"
                          className="bg-white/5 border-white/10 rounded-2xl py-6 pl-12 focus:border-neon-green/50 transition-all text-white placeholder:text-white/20"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-1">Github Repository</label>
                      <div className="relative">
                        <Github className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                        <Input
                          value={profile.github}
                          onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                          placeholder="username"
                          className="bg-white/5 border-white/10 rounded-2xl py-6 pl-12 focus:border-neon-green/50 transition-all text-white placeholder:text-white/20"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button
                      onClick={handleSave}
                      disabled={saving}
                      className="w-full bg-neon-green text-primary-black hover:bg-neon-green/80 rounded-full font-black uppercase italic py-8 text-lg glow-green shadow-[0_0_30px_rgba(184,255,59,0.3)] transition-all flex gap-3"
                    >
                      {saving ? (
                        <div className="w-5 h-5 border-2 border-primary-black/20 border-t-primary-black rounded-full animate-spin" />
                      ) : (
                        <Save className="w-6 h-6" />
                      )}
                      Sync Identity
                    </Button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Background elements */}
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-neon-green/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute top-0 right-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-green/20 to-transparent" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
