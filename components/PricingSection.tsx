import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { Check, ArrowRight, Video, Code, Layout, Smartphone, TrendingUp, Cpu, Layers, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const PricingSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  // Helper to render icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'video': return <Video className="w-8 h-8 text-[#5C258D]" />;
      case 'code': return <Code className="w-8 h-8 text-[#5C258D]" />;
      case 'layout': return <Layout className="w-8 h-8 text-[#00FFC2]" />;
      case 'smartphone': return <Smartphone className="w-8 h-8 text-white" />;
      case 'trending-up': return <TrendingUp className="w-8 h-8 text-[#00FFC2]" />;
      case 'search': return <Search className="w-8 h-8 text-white" />;
      default: return <Cpu className="w-8 h-8" />;
    }
  };

  // Filter categories if specific one selected
  const categoriesToShow = activeCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(cat => cat.id === activeCategory);

  return (
    <section id="services" className="py-24 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Transparent Services</h2>
          <p className="text-gray-400 mb-8">Select a service category to view detailed packages.</p>
          
          {/* Category Toggle */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <div className="inline-flex bg-[#1e293b] p-1 rounded-xl flex-wrap justify-center">
              <button
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                    activeCategory === 'all'
                      ? 'bg-[#5C258D] text-white shadow-lg' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  All Services
              </button>
              {SERVICES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 sm:px-6 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                    activeCategory === cat.id 
                      ? 'bg-[#5C258D] text-white shadow-lg' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* View Logic */}
        {activeCategory === 'all' ? (
            /* Summary View - Grid of Service Cards with Hover Pricing Reveal */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICES.map((service) => (
                    <motion.div
                        key={service.id}
                        className="group relative bg-[#0B132B] rounded-3xl border border-white/10 h-[340px] overflow-hidden cursor-pointer hover:border-[#00FFC2]/50 transition-all shadow-lg hover:shadow-[0_0_30px_rgba(0,255,194,0.15)]"
                        onClick={() => setActiveCategory(service.id)}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        viewport={{ once: true }}
                    >
                          {/* Normal State Content */}
                          <div className="absolute inset-0 p-8 flex flex-col justify-between transition-opacity duration-300 group-hover:opacity-10">
                              <div>
                                  <div className="w-14 h-14 bg-[#1e293b] rounded-xl flex items-center justify-center mb-6 border border-white/5 shadow-inner">
                                      {getIcon(service.icon)}
                                  </div>
                                  <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{service.description}</p>
                              </div>
                              <div className="pt-4 border-t border-white/5">
                                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Starting from</p>
                                  <p className="text-[#00FFC2] font-bold text-xl">{service.packages[0].price}</p>
                              </div>
                          </div>

                          {/* Hover State Content - Pricing Reveal */}
                          <div className="absolute inset-0 bg-[#1e293b] p-8 flex flex-col justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-10">
                              <div className="text-center mb-6">
                                  <h3 className="text-lg font-bold text-white mb-1">{service.title}</h3>
                                  <p className="text-xs text-[#00FFC2] font-bold uppercase tracking-widest">Pricing Tiers</p>
                              </div>
                              
                              <div className="space-y-4 mb-6">
                                  {service.packages.map((pkg, idx) => (
                                      <div key={pkg.id} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0">
                                          <div className="flex flex-col">
                                            <span className={`text-sm font-bold ${pkg.recommended ? 'text-white' : 'text-gray-400'}`}>
                                                {pkg.name}
                                            </span>
                                            {pkg.recommended && <span className="text-[10px] text-[#00FFC2] uppercase">Popular</span>}
                                          </div>
                                          <span className="text-white font-bold text-sm">{pkg.price}</span>
                                      </div>
                                  ))}
                              </div>

                              <button className="w-full py-3 bg-[#5C258D] hover:bg-[#4a1d75] rounded-lg text-white font-bold text-sm transition-colors flex items-center justify-center gap-2">
                                  View Full Details <ArrowRight size={16} />
                              </button>
                          </div>
                    </motion.div>
                ))}
            </div>
        ) : (
            /* Detailed View - 3 Cards for Specific Category */
            <div className="space-y-20">
            {categoriesToShow.map((cat) => (
                <div key={cat.id}>
                    <div className="flex items-center gap-4 mb-8">
                        <button 
                            onClick={() => setActiveCategory('all')}
                            className="text-gray-500 hover:text-white transition-colors flex items-center gap-1 text-sm font-medium"
                        >
                            All Services
                        </button>
                        <span className="text-gray-600">/</span>
                        <h3 className="text-2xl font-bold text-white">{cat.title}</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                        {cat.packages.map((pkg, index) => {
                            const planLabel = index === 0 ? "Basic Plan" : index === 1 ? "Standard Plan" : "Premium Plan";
                            return (
                            <motion.div
                                key={pkg.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className="relative rounded-3xl p-8 pt-14 flex flex-col border transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] bg-[#0B132B] border-white/10 hover:border-[#00FFC2] hover:shadow-[0_0_40px_rgba(0,255,194,0.15)] shadow-none"
                            >
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-white/5 border-b border-x border-white/10 px-6 py-1.5 rounded-b-xl text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] whitespace-nowrap">
                                    {planLabel}
                                </div>

                                <div className="mb-8">
                                <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                                <p className="text-gray-400 text-sm h-10 line-clamp-2">{pkg.description}</p>
                                </div>

                                <div className="mb-8">
                                <span className="text-3xl lg:text-4xl font-bold text-white">{pkg.price}</span>
                                </div>

                                <ul className="space-y-4 mb-8 flex-1">
                                {pkg.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                    <div className="mt-1 p-0.5 rounded-full flex-shrink-0 bg-gray-700 text-[#00FFC2]">
                                        <Check size={12} strokeWidth={3} />
                                    </div>
                                    <span className="text-gray-300 text-sm">{feature}</span>
                                    </li>
                                ))}
                                </ul>

                                <Link to="/book-meeting" className="w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 bg-white/10 text-white hover:bg-[#00FFC2] hover:text-[#0B132B]">
                                Get Started <ArrowRight size={16} />
                                </Link>
                            </motion.div>
                        )})}
                    </div>
                </div>
            ))}
            </div>
        )}
      </div>
    </section>
  );
};

export default PricingSection;