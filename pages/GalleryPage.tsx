import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { PORTFOLIO_ITEMS } from '../constants';
import { ExternalLink, Filter, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from "@google/genai";

const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [portfolioItems, setPortfolioItems] = useState(PORTFOLIO_ITEMS);
  const [generatingIds, setGeneratingIds] = useState<number[]>([]);

  const categories = ['All', 'Video Editing', 'Web Development', 'UI/UX Design', 'Mobile App Dev', 'Social Growth', 'SEO Optimization'];

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const handleGenerateImage = async (e: React.MouseEvent, id: number, category: string, title: string, size: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (generatingIds.includes(id)) return;

    setGeneratingIds(prev => [...prev, id]);

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        alert("API Key is missing.");
        return;
      }

      const aspectRatio = size === 'large' ? '16:9' : '1:1';

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: `Create an award-winning, high-end digital agency portfolio image for a ${category} project titled "${title}". The style must be minimalist, clean, and futuristic. Use cinematic lighting, 8k resolution, and photorealistic textures. Abstract representation of the concept, absolutely NO text or words in the image. Professional, corporate, and premium aesthetic.`,
            },
          ],
        },
        config: {
            imageConfig: {
                aspectRatio: aspectRatio
            }
        }
      });

      let imageBase64 = '';
      if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
         for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
               imageBase64 = part.inlineData.data;
               break;
            }
         }
      }

      if (imageBase64) {
        const newImageUrl = `data:image/png;base64,${imageBase64}`;
        setPortfolioItems(prev => prev.map(item => 
          item.id === id ? { ...item, image: newImageUrl } : item
        ));
      } else {
        alert("Failed to generate image. Please try again.");
      }
    } catch (error) {
      console.error("Error generating image:", error);
      alert("An error occurred while generating the image.");
    } finally {
      setGeneratingIds(prev => prev.filter(gid => gid !== id));
    }
  };

  return (
    <div className="bg-[#091026] min-h-screen">
      <PageHeader 
        title="Full Portfolio" 
        subtitle="A deep dive into the projects that have scaled our clients' businesses." 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Sticky Filter Bar */}
        <div className="sticky top-24 z-30 bg-[#091026]/90 backdrop-blur-md py-4 border-b border-white/5 mb-12 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
             <div className="flex items-center gap-2 text-white font-bold">
                <Filter size={18} className="text-[#00FFC2]" />
                <span>Filter Projects</span>
             </div>
             
             <div className="flex overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 gap-2 scrollbar-hide">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                      activeCategory === cat
                        ? 'bg-[#00FFC2] text-[#0B132B] shadow-[0_0_15px_rgba(0,255,194,0.3)]'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div 
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 shadow-2xl ${
                    item.size === 'large' ? 'sm:col-span-2 aspect-[16/9]' : 'col-span-1 aspect-square'
                }`}
              >
                {/* Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* AI Generation Button */}
                <button
                  onClick={(e) => handleGenerateImage(e, item.id, item.category, item.title, item.size)}
                  disabled={generatingIds.includes(item.id)}
                  className="absolute top-4 right-4 z-20 bg-[#0B132B]/60 hover:bg-[#5C258D] text-white p-2.5 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all border border-white/10 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Generate AI Thumbnail"
                >
                  {generatingIds.includes(item.id) ? (
                    <Loader2 size={18} className="animate-spin text-[#00FFC2]" />
                  ) : (
                    <Sparkles size={18} />
                  )}
                </button>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0B132B]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                    <span className="text-[#00FFC2] text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        {item.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                        {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm font-medium mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
                        {item.result}
                    </p>
                    <button className="flex items-center gap-2 px-6 py-2 rounded-full border border-[#00FFC2] text-[#00FFC2] hover:bg-[#00FFC2] hover:text-[#0B132B] transition-all font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-200">
                        View Case Study <ExternalLink size={16} />
                    </button>
                </div>

                {/* Always visible gradient at bottom for mobile readability if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-transparent to-transparent opacity-60 group-hover:opacity-0 transition-opacity pointer-events-none"></div>
                <div className="absolute bottom-6 left-6 group-hover:opacity-0 transition-opacity pointer-events-none">
                     <h3 className="text-xl font-bold text-white drop-shadow-md">{item.title}</h3>
                     <span className="text-[#00FFC2] text-xs font-bold">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-32">
             <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Filter className="text-gray-500" />
             </div>
             <p className="text-gray-400">No projects found in this category.</p>
             <button onClick={() => setActiveCategory('All')} className="text-[#00FFC2] font-bold mt-2 hover:underline">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;