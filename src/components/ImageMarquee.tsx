import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Calendar, Plus, Trash2, Image as ImageIcon, Link as LinkIcon, Loader2, X, Maximize2, Share2, Copy, Check, Twitter, ExternalLink } from "lucide-react";
import { auth, firebaseService, GalleryImage } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const DEFAULT_IMAGES = [
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Claude_AI_logo.svg",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1620712943543-bcc4628c6757?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1676299081847-c0326a0333d5?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop",
];

function VisualCard({ img, i, isAdmin, setSelectedImage, setSharingImage, handleDeleteImage, isRiveLink, transformUrl }: any) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Rotation values
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["20deg", "-20deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-20deg", "20deg"]);

  // Dynamic glare position
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareOpacity = useSpring(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
    glareOpacity.set(0.6);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    glareOpacity.set(0);
  };

  return (
    <div className="perspective-[1000px]">
      <motion.div 
        whileHover={{ scale: 1.02 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setSelectedImage(img)}
        className="w-[300px] md:w-[450px] aspect-[16/9] rounded-[40px] overflow-hidden glass border border-white/10 group relative shadow-2xl cursor-pointer transition-all duration-500 hover:border-neon-green/30 hover:shadow-neon-green/20"
      >
        {/* Card Content with Depth */}
        <div style={{ transform: "translateZ(50px)" }} className="w-full h-full relative">
          {/* Subtle Color Overlay on Hover */}
          <div className="absolute inset-0 bg-neon-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />
          
          {isRiveLink(img.url) ? (
            <div className="w-full h-full bg-primary-black flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-neon-green/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-neon-green/30">
                  <ImageIcon className="w-8 h-8 text-neon-green" />
                </div>
                <p className="text-xs font-black uppercase tracking-widest text-white/50">Rive Animation Asset</p>
                <p className="text-[10px] text-white/30 italic mt-1">Interactive Content</p>
              </div>
              {img.url.includes('/s/') && img.url.includes('/embed') && (
                <iframe 
                  src={img.url} 
                  className="absolute inset-0 w-full h-full pointer-events-none" 
                  frameBorder="0"
                />
              )}
            </div>
          ) : (
            <img 
              src={transformUrl(img.url)} 
              alt={img.alt}
              className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-110 group-hover:scale-100"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop";
              }}
            />
          )}

          {/* Glare/Shine Effect */}
          <motion.div 
            style={{
              background: useTransform(
                [glareX, glareY],
                ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(184, 255, 59, 0.15) 0%, transparent 80%)`
              ),
              opacity: glareOpacity
            }}
            className="absolute inset-0 z-10 pointer-events-none"
          />
        </div>

        {/* Action Buttons with floating effect */}
        <div 
          style={{ transform: "translateZ(110px)" }} 
          className="absolute inset-0 bg-gradient-to-t from-primary-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4 z-20"
        >
          <div 
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(img);
            }}
            className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 hover:bg-white/20 transition-all hover:scale-110 active:scale-95"
          >
            <Maximize2 className="w-6 h-6 text-white" />
          </div>
          <div 
            onClick={(e) => {
              e.stopPropagation();
              setSharingImage(img);
            }}
            className="bg-neon-green/20 backdrop-blur-md p-4 rounded-full border border-neon-green/30 hover:bg-neon-green/40 transition-all hover:scale-110 active:scale-95"
          >
            <Share2 className="w-6 h-6 text-neon-green" />
          </div>
        </div>
        
        {/* Delete button even higher */}
        {isAdmin && img.id && !img.id.startsWith('default-') && (
          <div 
            style={{ transform: "translateZ(130px)" }} 
            className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity z-30"
          >
            <Button
              variant="destructive"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteImage(img.id);
              }}
              className="w-12 h-12 rounded-full bg-red-500/80 hover:bg-red-500 backdrop-blur-md border-none shadow-xl hover:scale-110 transition-transform active:scale-95"
            >
              <Trash2 className="w-6 h-6" />
            </Button>
          </div>
        )}

        {/* Title/Label floating */}
        <div 
          style={{ transform: "translateZ(90px)" }}
          className="absolute bottom-10 left-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 z-20 pointer-events-none"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neon-green mb-2 drop-shadow-lg">Dataset Visual</p>
          <h4 className="text-2xl font-black text-white italic uppercase tracking-tight truncate max-w-[240px] drop-shadow-2xl">
            {img.alt}
          </h4>
        </div>
      </motion.div>
    </div>
  );
}

export default function ImageMarquee() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [user, setUser] = useState<any>(null);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newImageAlt, setNewImageAlt] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [sharingImage, setSharingImage] = useState<GalleryImage | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareTwitter = (img: GalleryImage) => {
    const text = `Check out this visual of Claude AI: ${img.alt}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(url, "_blank");
  };

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => setUser(u));
    const unsubscribeGallery = firebaseService.getGalleryImages((items) => {
      setImages(items);
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeGallery();
    };
  }, []);

  const isAdmin = user?.email === 'nikunjrustagi1@gmail.com' && user?.emailVerified;

  const handleAddImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl) return;

    setIsUploading(true);
    try {
      await firebaseService.addGalleryImage({
        url: newImageUrl,
        alt: newImageAlt || "Claude Visual",
      });
      setNewImageUrl("");
      setNewImageAlt("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteImage = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this visual?")) {
      await firebaseService.deleteGalleryImage(id);
    }
  };

  const transformUrl = (url: string) => {
    if (!url) return "";
    
    // Google Drive
    if (url.includes("drive.google.com")) {
      // Try to extract ID from various common Drive URL formats
      const fileId = url.match(/\/d\/(.+?)(\/|$|\?)/)?.[1] || 
                     url.match(/id=(.+?)(&|$)/)?.[1] ||
                     url.match(/\/file\/d\/(.+?)\//)?.[1];
      if (fileId) {
        // Thumbnail endpoint is much more reliable for display in <img> tags
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
      }
    }
    
    // Dropbox
    if (url.includes("dropbox.com")) {
      return url.replace("www.dropbox.com", "dl.dropboxusercontent.com").replace("?dl=0", "");
    }

    // Rive (rive.app) - if it's an embed or community link, we might need to handle it differently 
    // but for now let's just return as is if it's a direct resource link
    // If it's a community share link, it won't work in <img> tags.
    
    return url;
  };

  const isRiveLink = (url: string) => {
    return url.includes("rive.app") || url.endsWith(".riv");
  };

  const displayImages = images.length > 0 ? images : DEFAULT_IMAGES.map((url, i) => ({ id: `default-${i}`, url, alt: "Claude Default" }));
  const duplicatedImages = [...displayImages, ...displayImages, ...displayImages];

  return (
    <section className="py-20 bg-primary-black overflow-hidden relative border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-black via-transparent to-primary-black z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white/30 mb-2">Visual Gallery</h3>
          <p className="text-3xl font-black text-white italic uppercase tracking-tighter">Claude <span className="text-neon-green ml-4">Ecosystem</span></p>
        </div>

        {isAdmin && (
          <Button
            onClick={() => setShowAdminPanel(!showAdminPanel)}
            className={`rounded-full px-6 gap-2 font-black uppercase italic tracking-wider transition-all ${
              showAdminPanel ? "bg-white/10 text-white" : "bg-neon-green/10 text-neon-green hover:bg-neon-green hover:text-primary-black"
            }`}
          >
            {showAdminPanel ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showAdminPanel ? "Close Controls" : "Manage Gallery"}
          </Button>
        )}
      </div>

      <AnimatePresence>
        {showAdminPanel && isAdmin && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="max-w-7xl mx-auto px-6 mb-12 overflow-hidden"
          >
            <div className="glass-dark p-8 md:p-12 rounded-[40px] border-neon-green/20">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-neon-green rounded-2xl shadow-[0_0_20px_rgba(184,255,59,0.3)]">
                  <ImageIcon className="w-6 h-6 text-primary-black" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-white uppercase italic">Add <span className="text-neon-green">Intelligence</span></h4>
                  <p className="text-white/40 text-[10px] font-black uppercase tracking-widest">Gallery Expansion Protocol</p>
                </div>
              </div>

              <form onSubmit={handleAddImage} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/5 p-6 md:p-8 rounded-[32px] border border-white/5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-2">Visual Core URL</label>
                  <div className="relative">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <Input
                      required
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="bg-white/5 border-white/10 rounded-2x py-6 pl-12 focus:border-neon-green/50 transition-all text-white"
                    />
                  </div>
                </div>
                <div className="space-y-2 text-right">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mr-2 text-right block">Descriptive Metadata</label>
                  <div className="flex gap-4">
                    <Input
                      value={newImageAlt}
                      onChange={(e) => setNewImageAlt(e.target.value)}
                      placeholder="E.g., Claude 3.5 Sonnet Visual"
                      className="bg-white/5 border-white/10 rounded-2xl py-6 focus:border-neon-green/50 transition-all text-white"
                    />
                    <Button
                      type="submit"
                      disabled={isUploading || !newImageUrl}
                      className="bg-neon-green text-primary-black hover:bg-neon-green/80 h-[58px] px-8 rounded-2xl font-black uppercase italic glow-green shrink-0"
                    >
                      {isUploading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Deploy"}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex relative items-center">
        <motion.div
          animate={{
            x: [0, -displayImages.length * 500], // Increased width per item + gap
          }}
          transition={{
            duration: Math.max(10, displayImages.length * 8),
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-8 md:gap-12 whitespace-nowrap min-w-max px-6"
        >
          {duplicatedImages.map((img: any, i) => (
            <VisualCard
              key={`${img.id}-${i}`}
              img={img}
              i={i}
              isAdmin={isAdmin}
              setSelectedImage={setSelectedImage}
              setSharingImage={setSharingImage}
              handleDeleteImage={handleDeleteImage}
              isRiveLink={isRiveLink}
              transformUrl={transformUrl}
            />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-primary-black/90 backdrop-blur-2xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="max-w-6xl w-full bg-white/5 rounded-[40px] border border-white/10 overflow-hidden shadow-[0_32px_128px_rgba(0,0,0,0.8)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video w-full overflow-hidden">
                {isRiveLink(selectedImage.url) ? (
                  <div className="w-full h-full bg-primary-black flex items-center justify-center">
                     {selectedImage.url.includes('/s/') ? (
                        <iframe 
                          src={selectedImage.url.includes('/embed') ? selectedImage.url : `${selectedImage.url}/embed`} 
                          className="w-full h-full border-0" 
                          allowFullScreen
                        />
                     ) : (
                        <div className="text-center p-12">
                          <ImageIcon className="w-20 h-20 text-neon-green mx-auto mb-6 opacity-50" />
                          <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-4">Rive Content Detected</h3>
                          <p className="text-white/60 mb-8 max-w-md mx-auto font-medium">To display Rive animations properly, use the Embed URL provided in the Rive share settings.</p>
                          <a 
                            href={selectedImage.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-neon-green text-primary-black px-8 py-3 rounded-full font-black uppercase italic text-sm"
                          >
                            <LinkIcon className="w-4 h-4" /> Open in Rive
                          </a>
                        </div>
                     )}
                  </div>
                ) : (
                  <img 
                    src={transformUrl(selectedImage.url)} 
                    alt={selectedImage.alt}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                )}
                <Button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/10 transition-all"
                >
                  <X className="w-6 h-6 text-white" />
                </Button>
              </div>
              
              <div className="p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 bg-gradient-to-b from-white/5 to-transparent">
                <div className="space-y-4 flex-1">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neon-green">Visual Metadata</p>
                    <h4 className="text-2xl md:text-4xl font-black text-white italic uppercase tracking-tighter leading-tight">
                      {selectedImage.alt}
                    </h4>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyLink(selectedImage.url);
                      }}
                      className="bg-white/5 border border-white/10 text-white hover:bg-white/10 rounded-2xl px-6 gap-2"
                    >
                      {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
                      {copied ? "Copied" : "Copy Link"}
                    </Button>
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShareTwitter(selectedImage);
                      }}
                      className="bg-neon-green/10 border border-neon-green/20 text-neon-green hover:bg-neon-green hover:text-primary-black rounded-2xl px-6 gap-2"
                    >
                      <Twitter className="w-4 h-4" />
                      Tweet Visual
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-3 px-6 py-4 rounded-3xl bg-white/5 border border-white/5 shadow-inner">
                    <Calendar className="w-5 h-5 text-neon-green" />
                    <div>
                      <p className="text-[8px] font-black uppercase tracking-widest text-white/30">Deployment Date</p>
                      <p className="text-sm font-bold text-white/90">
                        {selectedImage.createdAt 
                          ? new Date(selectedImage.createdAt?.seconds * 1000).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })
                          : 'System Default'
                        }
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 px-6 py-4 rounded-3xl bg-white/5 border border-white/5 shadow-inner">
                    <ImageIcon className="w-5 h-5 text-neon-green" />
                    <div>
                      <p className="text-[8px] font-black uppercase tracking-widest text-white/30">Visual Format</p>
                      <p className="text-sm font-bold text-white/90 uppercase tracking-tighter">High Definition Core</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {sharingImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-primary-black/60 backdrop-blur-sm"
            onClick={() => setSharingImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm glass-dark p-8 rounded-[32px] border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-neon-green/10 rounded-xl">
                    <Share2 className="w-5 h-5 text-neon-green" />
                  </div>
                  <h4 className="font-black text-xl text-white italic uppercase">Share Visual</h4>
                </div>
                <button onClick={() => setSharingImage(null)} className="text-white/30 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="aspect-video rounded-2xl overflow-hidden mb-6 border border-white/10">
                <img 
                  src={transformUrl(sharingImage.url)} 
                  alt={sharingImage.alt} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-2">Quick Share</p>
                  <Button 
                    variant="outline"
                    className="w-full justify-start gap-4 h-14 rounded-2xl bg-white/5 border-white/10 hover:bg-white/10 text-white"
                    onClick={() => {
                      handleCopyLink(sharingImage.url);
                    }}
                  >
                    {copied ? <Check className="w-5 h-5 text-neon-green" /> : <Copy className="w-5 h-5 text-white/40" />}
                    <span className="font-bold">{copied ? "Copied Link Successfully" : "Copy Direct Link"}</span>
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    className="h-14 rounded-2xl bg-neon-green text-primary-black hover:bg-neon-green/80 font-black italic uppercase"
                    onClick={() => {
                      handleShareTwitter(sharingImage);
                    }}
                  >
                    <Twitter className="w-5 h-5 mr-2" />
                    Twitter
                  </Button>
                  <Button 
                    variant="outline"
                    className="h-14 rounded-2xl bg-white/5 border-white/10 hover:bg-white/10 text-white font-bold"
                    onClick={() => {
                      window.open(sharingImage.url, "_blank");
                    }}
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    Source
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
