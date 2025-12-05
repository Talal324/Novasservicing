import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { ExternalLink, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [portfolioItems, setPortfolioItems] = useState(PORTFOLIO_ITEMS);
  const [generatingIds, setGeneratingIds] = useState<number[]>([]);

  const categories = ['All', 'Video Editing', 'Web Development', 'UI/UX Design', 'Mobile App Dev', 'Social Growth', 'SEO Optimization'];

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems.slice(0, 4) // Show only first 4 on homepage/summary
    : portfolioItems.filter(item => item.category === activeCategory).slice(0, 4);

  const handleGenerateImage = async (e: React.MouseEvent, id: number, category: string, title: string) => {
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
                aspectRatio: '4:3'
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
    <section id="portfolio" className="py-24 bg-[#091026]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-4">We let the results speak.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From high-growth startups to established brands, we deliver assets that drive metrics.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-[#00FFC2] text-[#0B132B]'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div 
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 aspect-square md:aspect-[4/3]`}
              >
                {/* Background Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* AI Generation Button */}
                <button
                  onClick={(e) => handleGenerateImage(e, item.id, item.category, item.title)}
                  disabled={generatingIds.includes(item.id)}
                  className="absolute top-4 right-4 z-20 bg-[#0B132B]/60 hover:bg-[#5C258D] text-white p-2.5 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all border border-white/10 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 hover:shadow-[0_0_15px_rgba(92,37,141,0.5)]"
                  title="Generate AI Thumbnail"
                >
                  {generatingIds.includes(item.id) ? (
                    <Loader2 size={18} className="animate-spin text-[#00FFC2]" />
                  ) : (
                    <Sparkles size={18} />
                  )}
                </button>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/60 to-transparent opacity-90 transition-opacity"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col justify-end h-full">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[#00FFC2] text-xs font-bold uppercase tracking-widest mb-2 block">
                        {item.category}
                      </span>
                      <div className="bg-white/10 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-md group-hover:scale-105 hover:!scale-110 hover:bg-[#00FFC2] hover:text-[#0B132B]">
                          <ExternalLink size={16} className="text-current" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#00FFC2] transition-colors">
                      {item.title}
                    </h3>
                    
                    <div className="flex items-center gap-3">
                      <div className="h-px w-8 bg-gray-500"></div>
                      <p className="text-gray-300 text-sm font-medium">{item.result}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-[#1e293b]/30 rounded-2xl border border-white/5 border-dashed">
            <p className="text-gray-400">No projects found in this category yet.</p>
            <button 
              onClick={() => setActiveCategory('All')} 
              className="mt-4 text-[#00FFC2] hover:underline"
            >
              View all projects
            </button>
          </div>
        )}
        
        <div className="mt-12 text-center">
             <Link to="/gallery" className="inline-block px-8 py-3 rounded-lg border border-white/20 text-white hover:bg-white hover:text-[#0B132B] transition-all font-medium">
                View Full Gallery
             </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
