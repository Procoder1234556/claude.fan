import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, Video as VideoIcon, FileText, Send, X, Play, ExternalLink, CheckCircle2, XCircle, Clock, User as UserIcon } from "lucide-react";
import { auth, firebaseService, Article, Video, Post } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import TiltCard from "./ui/TiltCard";

export default function CommunitySection() {
  const [user, setUser] = useState<User | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [activeTab, setActiveTab] = useState<'articles' | 'posts' | 'videos'>('videos');
  const [filter, setFilter] = useState<'approved' | 'pending' | 'rejected'>('approved');
  const [isAdding, setIsAdding] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  
  // Form stats
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const scrollToSection = () => {
    const element = document.getElementById('articles-videos');
    if (element) {
      const offset = 80; // Add some offset for better visual spacing
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const handleSwitchTab = (e: any) => {
      if (e.detail?.tab) {
        setActiveTab(e.detail.tab);
        scrollToSection();
      }
    };

    window.addEventListener('community-switch-tab', handleSwitchTab);
    return () => window.removeEventListener('community-switch-tab', handleSwitchTab);
  }, []);

  const [authLoading, setAuthLoading] = useState(true);
  const isAdmin = user?.email === 'nikunjrustagi1@gmail.com' && user?.emailVerified;

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (authLoading) return;

    const unsubscribeArticles = firebaseService.getArticles(setArticles, user, isAdmin);
    const unsubscribePosts = firebaseService.getPosts(setPosts, user, isAdmin);
    const unsubscribeVideos = firebaseService.getVideos(setVideos, user, isAdmin);

    return () => {
      unsubscribeArticles();
      unsubscribePosts();
      unsubscribeVideos();
    };
  }, [user, isAdmin, authLoading]);

  const handleAddContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      if (activeTab === 'articles') {
        if (!title || !content) return;
        await firebaseService.addArticle({
          title,
          content,
          authorId: user.uid,
          authorName: user.displayName || "Anonymous",
          authorAvatar: user.photoURL || undefined,
        });
        alert("Article submitted for review! It will be visible once authorized by the admin.");
      } else if (activeTab === 'posts') {
        if (!content) return;
        await firebaseService.addPost({
          content,
          authorId: user.uid,
          authorName: user.displayName || "Anonymous",
          authorAvatar: user.photoURL || undefined,
        });
        alert("Post submitted for review! It will be visible once authorized by the admin.");
      } else if (activeTab === 'videos') {
        if (!title || !videoUrl) return;
        if (!getYoutubeEmbedUrl(videoUrl)) {
          alert("Please provide a valid YouTube URL.");
          return;
        }
        await firebaseService.addVideo({
          title,
          youtubeUrl: videoUrl,
          addedBy: user.uid,
        });
        alert("Video submitted for review! It will be visible once authorized by the admin.");
      }
      
      setTitle("");
      setContent("");
      setVideoUrl("");
      setIsAdding(false);
    } catch (error) {
      console.error(error);
      alert("Error submitting content. Please try again.");
    }
  };

  const handleUpdateStatus = async (id: string, status: 'approved' | 'rejected') => {
    if (!isAdmin) return;
    if (activeTab === 'articles') {
      await firebaseService.updateArticleStatus(id, status);
    } else if (activeTab === 'posts') {
      await firebaseService.updatePostStatus(id, status);
    } else if (activeTab === 'videos') {
      await firebaseService.updateVideoStatus(id, status);
    }
  };

  const filteredArticles = articles.filter(item => {
    if (isAdmin) return item.status === filter;
    return item.status === 'approved' || item.authorId === user?.uid;
  });

  const filteredPosts = posts.filter(item => {
    if (isAdmin) return item.status === filter;
    return item.status === 'approved' || item.authorId === user?.uid;
  });

  const filteredVideos = videos.filter(item => {
    if (isAdmin) return item.status === filter;
    return item.status === 'approved' || item.addedBy === user?.uid;
  });

  useEffect(() => {
    setPlayingVideoId(null);
  }, [activeTab]);

  const getYoutubeEmbedUrl = (url: string) => {
    try {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = url.match(regExp);
      const id = (match && match[2].length === 11) ? match[2] : null;
      if (!id) return "";
      return `https://www.youtube.com/embed/${id}`;
    } catch {
      return "";
    }
  };

  const getYoutubeThumbnail = (url: string) => {
     try {
       const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
       const match = url.match(regExp);
       const id = (match && match[2].length === 11) ? match[2] : null;
       if (!id) return null;
       return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
     } catch {
       return null;
     }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved': return <Badge className="bg-neon-green/10 text-neon-green border-neon-green/20">Approved</Badge>;
      case 'pending': return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Pending Review</Badge>;
      case 'rejected': return <Badge className="bg-red-500/10 text-red-500 border-red-500/20">Rejected</Badge>;
      default: return null;
    }
  };

  return (
    <section id="articles-videos" className="py-32 px-6 bg-primary-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <Badge className="bg-electric-blue/10 text-electric-blue border-electric-blue/20 mb-4 px-4 py-1.5 rounded-full font-bold uppercase tracking-widest text-xs">
              Community Hub
            </Badge>
            <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">
              Fan Content & <br /> <span className="text-neon-green mt-2 inline-block">Showcases</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-4 bg-white/5 p-1 rounded-3xl md:rounded-full border border-white/10">
            <button
              onClick={() => { setActiveTab('articles'); setFilter('approved'); scrollToSection(); }}
              className={`px-6 md:px-8 py-3 rounded-full font-bold text-sm transition-all ${activeTab === 'articles' ? 'bg-neon-green text-primary-black glow-green' : 'text-white/50 hover:text-white'}`}
            >
              Articles
            </button>
            <button
              onClick={() => { setActiveTab('posts'); setFilter('approved'); scrollToSection(); }}
              className={`px-6 md:px-8 py-3 rounded-full font-bold text-sm transition-all ${activeTab === 'posts' ? 'bg-neon-green text-primary-black glow-green' : 'text-white/50 hover:text-white'}`}
            >
              Posts
            </button>
            <button
              onClick={() => { setActiveTab('videos'); setFilter('approved'); scrollToSection(); }}
              className={`px-6 md:px-8 py-3 rounded-full font-bold text-sm transition-all ${activeTab === 'videos' ? 'bg-neon-green text-primary-black glow-green' : 'text-white/50 hover:text-white'}`}
            >
              Videos
            </button>
          </div>
        </div>

        {/* Action Button & Admin Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12"
        >
          <div>
            {user ? (
              <Button 
                onClick={() => setIsAdding(!isAdding)}
                className="bg-white/5 border border-white/10 text-white hover:bg-white/10 rounded-2xl px-6 py-6 h-auto flex gap-3 group"
              >
                <div className={`w-10 h-10 ${activeTab === 'videos' ? 'bg-neon-green text-primary-black' : 'bg-electric-blue text-white'} rounded-xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                  <Plus className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-bold">
                    {activeTab === 'articles' ? 'Write Article' : activeTab === 'posts' ? 'Create Post' : 'Submit Video'}
                  </p>
                  <p className="text-xs text-white/40">Requires admin authorization</p>
                </div>
              </Button>
            ) : (
              <p className="text-white/40 font-medium italic">Sign in to contribute to the community hub.</p>
            )}
          </div>

          {isAdmin && (
            <div className="flex gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
              {(['approved', 'pending', 'rejected'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => { setFilter(f); scrollToSection(); }}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${filter === f ? 'bg-white/10 text-white' : 'text-white/30 hover:text-white/50'}`}
                >
                  {f} {f === 'pending' && (
                    (activeTab === 'articles' ? articles : activeTab === 'posts' ? posts : videos).filter(a => a.status === 'pending').length > 0 && 
                    <span className="ml-1 text-neon-green">({(activeTab === 'articles' ? articles : activeTab === 'posts' ? posts : videos).filter(a => a.status === 'pending').length})</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Add Form Overlay */}
        <AnimatePresence>
          {isAdding && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white/5 border border-white/10 rounded-[32px] p-8 md:p-12 mb-16 backdrop-blur-xl relative overflow-hidden"
            >
              <button 
                onClick={() => setIsAdding(false)}
                className="absolute top-6 right-6 text-white/30 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <h3 className="text-3xl font-black text-white mb-8 uppercase italic">
                {activeTab === 'articles' ? "Submit Article" : activeTab === 'posts' ? "Create New Post" : "Submit Video Showcase"}
              </h3>

              <form onSubmit={handleAddContent} className="space-y-6 max-w-3xl">
                {activeTab !== 'posts' && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Title</label>
                    <Input 
                      placeholder={activeTab === 'articles' ? "The future of Claude 3.5..." : "Claude Coding Benchmark Demo"}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="bg-white/5 border-white/10 text-white h-14 rounded-xl focus:border-neon-green/50 placeholder:text-white/20"
                      required
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">
                    {activeTab === 'articles' ? "Content (Markdown supported)" : activeTab === 'posts' ? "Content" : "YouTube URL"}
                  </label>
                  {activeTab === 'videos' ? (
                    <Input 
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="bg-white/5 border-white/10 text-white h-14 rounded-xl focus:border-neon-green/50 placeholder:text-white/20"
                      required
                    />
                  ) : (
                    <Textarea 
                      placeholder={activeTab === 'articles' ? "Start writing your article..." : "What's on your mind?"}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className={`bg-white/5 border-white/10 text-white rounded-xl focus:border-neon-green/50 placeholder:text-white/20 ${activeTab === 'articles' ? 'min-h-[300px]' : 'min-h-[150px]'}`}
                      required
                    />
                  )}
                </div>

                <Button type="submit" className="bg-neon-green text-primary-black hover:bg-neon-green/80 rounded-full h-14 px-10 font-black glow-green italic">
                  Submit for Authorization <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {(activeTab === 'articles' ? filteredArticles : activeTab === 'posts' ? filteredPosts : filteredVideos).length === 0 && (
          <div className="text-center py-20 bg-white/5 rounded-[40px] border border-white/10">
            <Clock className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/40 font-bold uppercase tracking-widest">No content found in this category.</p>
          </div>
        )}

        {/* Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeTab === 'articles' && filteredArticles.map((article) => (
              <motion.article
                layout
                key={article.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group"
              >
                <TiltCard className="holographic-card p-8 rounded-[32px] flex flex-col justify-between overflow-hidden h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-electric-blue" />
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Article</span>
                      </div>
                      {getStatusBadge(article.status)}
                    </div>
                    <h4 className="text-2xl font-black text-white mb-4 uppercase italic leading-tight group-hover:text-neon-green transition-colors">{article.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed mb-8 line-clamp-4">
                      {article.content}
                    </p>
                  </div>
                  
                  <div className="space-y-6 relative z-20">
                    {isAdmin && article.status === 'pending' && (
                      <div className="flex gap-2 pt-6 border-t border-white/10">
                        <Button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpdateStatus(article.id!, 'approved');
                          }}
                          className="flex-1 bg-neon-green/10 text-neon-green hover:bg-neon-green hover:text-primary-black border border-neon-green/20 rounded-xl py-2 h-auto text-[10px] font-black uppercase"
                        >
                          <CheckCircle2 className="w-3 h-3 mr-2" /> Authorize
                        </Button>
                        <Button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpdateStatus(article.id!, 'rejected');
                          }}
                          className="flex-1 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 rounded-xl py-2 h-auto text-[10px] font-black uppercase"
                        >
                          <XCircle className="w-3 h-3 mr-2" /> Reject
                        </Button>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-6 border-t border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/5">
                          {article.authorAvatar ? (
                            <img src={article.authorAvatar} alt={article.authorName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <UserIcon className="w-4 h-4 text-white/40" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white line-clamp-1">{article.authorName || "Anonymous"}</p>
                          <p className="text-[10px] text-white/30 uppercase font-black">Contributor</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-white/40 hover:text-white p-0 h-auto">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}

          {activeTab === 'posts' && filteredPosts.map((post) => (
              <motion.article
                layout
                key={post.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group"
              >
                <TiltCard className="bg-white/5 border border-white/10 p-8 rounded-[32px] flex flex-col justify-between overflow-hidden h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <div className="flex items-center gap-2">
                        <Send className="w-4 h-4 text-neon-green" />
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Community Post</span>
                      </div>
                      {getStatusBadge(post.status)}
                    </div>
                    <p className="text-white/80 text-lg font-medium leading-relaxed mb-8 italic group-hover:text-white transition-colors">
                      "{post.content}"
                    </p>
                  </div>
                  
                  <div className="space-y-6 relative z-20">
                    {isAdmin && post.status === 'pending' && (
                      <div className="flex gap-2 pt-6 border-t border-white/10">
                        <Button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpdateStatus(post.id!, 'approved');
                          }}
                          className="flex-1 bg-neon-green/10 text-neon-green hover:bg-neon-green hover:text-primary-black border border-neon-green/20 rounded-xl py-2 h-auto text-[10px] font-black uppercase"
                        >
                          Authorize
                        </Button>
                        <Button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpdateStatus(post.id!, 'rejected');
                          }}
                          className="flex-1 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl py-2 h-auto text-[10px] font-black uppercase"
                        >
                          Reject
                        </Button>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-6 border-t border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center overflow-hidden border border-white/5">
                          {post.authorAvatar ? (
                            <img src={post.authorAvatar} alt={post.authorName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <UserIcon className="w-4 h-4 text-white/60" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{post.authorName || "Anonymous"}</p>
                          <p className="text-[10px] text-white/30 uppercase">Fan Member</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}

          {activeTab === 'videos' && filteredVideos.map((vid) => (
              <motion.div
                layout
                key={vid.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group h-full"
              >
                <TiltCard className="rounded-[32px] bg-white/5 border border-white/10 flex flex-col overflow-hidden h-full">
                  <div className="aspect-video relative overflow-hidden flex items-center justify-center bg-black">
                    {playingVideoId === vid.id ? (
                      <>
                        <iframe 
                          src={`${getYoutubeEmbedUrl(vid.youtubeUrl)}?autoplay=1`}
                          className="absolute inset-0 w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title={vid.title}
                        />
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlayingVideoId(null);
                          }}
                          className="absolute top-2 right-2 z-30 w-8 h-8 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors"
                          title="Close video"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        {getYoutubeThumbnail(vid.youtubeUrl) ? (
                          <img 
                            src={getYoutubeThumbnail(vid.youtubeUrl)!} 
                            alt={vid.title} 
                            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-ai-purple/20" />
                        )}
                        
                        <div 
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlayingVideoId(vid.id!);
                          }}
                          className="relative z-10 w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-neon-green transition-all duration-500 shadow-2xl cursor-pointer"
                        >
                          <Play className="w-7 h-7 text-white group-hover:text-primary-black fill-current" />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="p-6 relative z-20">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <VideoIcon className="w-4 h-4 text-ai-purple" />
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Video</span>
                      </div>
                      {getStatusBadge(vid.status)}
                    </div>
                    <h4 className="text-xl font-black text-white uppercase italic group-hover:text-neon-green transition-colors line-clamp-1">{vid.title}</h4>
                    
                    {isAdmin && vid.status === 'pending' && (
                      <div className="flex gap-2 mt-6 pt-6 border-t border-white/10">
                        <Button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpdateStatus(vid.id!, 'approved');
                          }}
                          className="flex-1 bg-neon-green/10 text-neon-green border border-neon-green/20 rounded-xl py-2 h-auto text-[10px] font-black"
                        >
                          Approve
                        </Button>
                        <Button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUpdateStatus(vid.id!, 'rejected');
                          }}
                          className="flex-1 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl py-2 h-auto text-[10px] font-black"
                        >
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-neon-green/5 rounded-full blur-[180px] -z-10" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-electric-blue/5 rounded-full blur-[200px] -z-10" />
    </section>
  );
}
