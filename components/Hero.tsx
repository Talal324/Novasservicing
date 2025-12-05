import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, CheckCircle2, Sparkles, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

const Hero: React.FC = () => {
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateDesign = async () => {
    if (isGenerating) return;
    setIsGenerating(true);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        console.error("API Key missing");
        setIsGenerating(false);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { text: "A high-quality UI design hero section dashboard mockup, minimalist, clean, white and light grey theme, 8k resolution, photorealistic, no text, abstract charts and sleek interface elements, isometric view." }
            ]
        },
        config: {
            imageConfig: {
                aspectRatio: "1:1"
            }
        }
      });

      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                setHeroImage(`data:image/png;base64,${part.inlineData.data}`);
                break;
            }
        }
      }
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#5C258D] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00FFC2] rounded-full mix-blend-multiply filter blur-[128px] opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Updated Badge: Available for Work */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-8 shadow-[0_0_20px_rgba(0,255,194,0.1)] group cursor-default transition-all hover:bg-white/10 hover:shadow-[0_0_25px_rgba(0,255,194,0.2)]">
                <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FFC2] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00FFC2] shadow-[0_0_8px_#00FFC2]"></span>
                </span>
                <span className="text-sm font-bold tracking-wide text-white group-hover:text-[#00FFC2] transition-colors">Available for Work</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Enterprise-Grade <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FFC2] to-[#5C258D]">
                Creative Assets
              </span>
              <br /> Without The Headcount.
            </h1>
            
            <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
              We manage top-tier global talent to deliver your video and design assets 2x faster. 
              No freelancers to manage. Just results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/services" className="bg-[#00FFC2] text-[#0B132B] px-8 py-4 rounded-lg font-bold hover:bg-white transition-all shadow-[0_0_20px_rgba(0,255,194,0.3)] text-center">
                View Service Packages
              </Link>
              <Link to="/portfolio" className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-white/20 hover:bg-white/5 transition-all text-white font-medium group text-center">
                <PlayCircle className="text-[#5C258D] group-hover:text-[#00FFC2] transition-colors" />
                See Our Work
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#00FFC2]" />
                <span>Vetted Talent</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#00FFC2]" />
                <span>Money-back Guarantee</span>
              </div>
            </div>
          </motion.div>

          {/* Visual abstract graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto group/card">
               {/* Abstract Card Stack */}
               <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl border border-white/10 backdrop-blur-xl transform rotate-6 translate-x-4 transition-transform duration-500 group-hover/card:rotate-12 group-hover/card:translate-x-6"></div>
               
               {/* Main Card / Image Container */}
               <div className="absolute inset-0 bg-white/90 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl overflow-hidden flex flex-col transition-all duration-500">
                  {heroImage ? (
                     <motion.img 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.7 }}
                        src={heroImage} 
                        alt="AI Generated Dashboard" 
                        className="w-full h-full object-cover" 
                     />
                  ) : (
                     <>
                        {/* Clean White Theme UI Header */}
                        <div className="h-12 border-b border-gray-200 bg-white/50 flex items-center px-4 gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                        </div>
                        {/* Clean White Theme Content */}
                        <div className="p-8 flex-1 flex flex-col justify-center items-center gap-6">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#5C258D] to-[#00FFC2] flex items-center justify-center shadow-lg shadow-purple-500/20">
                                <CheckCircle2 className="text-white w-10 h-10" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-2xl font-bold text-slate-800 mb-1">Project Complete</h3>
                                <p className="text-slate-500 text-sm">All deliverables ready for review</p>
                            </div>
                            
                            <div className="w-full space-y-3">
                                <div className="w-full bg-slate-100 rounded-xl p-4 flex justify-between items-center border border-slate-200 hover:border-[#00FFC2] transition-colors cursor-pointer group/item">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#5C258D]">
                                            <PlayCircle size={18} />
                                        </div>
                                        <span className="text-sm font-semibold text-slate-700 group-hover/item:text-slate-900">Marketing_Video.mp4</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-[#00FFC2] bg-[#00FFC2]/10 px-2.5 py-1 rounded-full border border-[#00FFC2]/20">READY</span>
                                </div>
                                
                                <div className="w-full bg-slate-100 rounded-xl p-4 flex justify-between items-center border border-slate-200 hover:border-[#00FFC2] transition-colors cursor-pointer group/item">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#00FFC2]">
                                            <Sparkles size={18} />
                                        </div>
                                        <span className="text-sm font-semibold text-slate-700 group-hover/item:text-slate-900">Landing_Page.fig</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-[#00FFC2] bg-[#00FFC2]/10 px-2.5 py-1 rounded-full border border-[#00FFC2]/20">READY</span>
                                </div>
                            </div>
                        </div>
                     </>
                  )}
                  
                  {/* AI Generator Button Overlay */}
                  <div className="absolute bottom-4 right-4 z-20">
                     <button 
                        onClick={handleGenerateDesign}
                        disabled={isGenerating}
                        className="flex items-center gap-2 bg-slate-900/90 hover:bg-[#5C258D] text-white px-4 py-2 rounded-lg text-xs font-bold backdrop-blur-md transition-all shadow-lg hover:shadow-purple-500/30 disabled:opacity-70 disabled:cursor-not-allowed group/btn"
                     >
                        {isGenerating ? (
                            <>
                                <Loader2 size={14} className="animate-spin text-[#00FFC2]" />
                                <span>Generating...</span>
                            </>
                        ) : (
                            <>
                                <Sparkles size={14} className="text-[#00FFC2] group-hover/btn:text-white transition-colors" />
                                <span>Generate Design</span>
                            </>
                        )}
                     </button>
                  </div>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;