import React from 'react';
import { TRENDING_SERVICES } from '../constants';
import { Cpu, Code, Layers, Video, Layout, Smartphone, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const TrendingServices: React.FC = () => {
  // Safe Icon Function
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'cpu': return <Cpu className="w-6 h-6 text-[#00FFC2]" />;
      case 'code': return <Code className="w-6 h-6 text-[#5C258D]" />;
      case 'video': return <Video className="w-6 h-6 text-[#5C258D]" />;
      case 'layout': return <Layout className="w-6 h-6 text-[#00FFC2]" />;
      case 'smartphone': return <Smartphone className="w-6 h-6 text-white" />;
      case 'trending-up': return <TrendingUp className="w-6 h-6 text-[#00FFC2]" />;
      default: return <Layers className="w-6 h-6 text-white" />;
    }
  };

  // 1. SAFETY CHECK: If data is missing, show a loading text instead of crashing
  if (!TRENDING_SERVICES || !Array.isArray(TRENDING_SERVICES)) {
    return <div className="text-white text-center py-20">Loading Services...</div>;
  }

  return (
    <section className="py-24 bg-[#0B132B]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-12">Trending Services</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRENDING_SERVICES.map((service, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-[#131c36] border border-white/5 rounded-3xl p-8 hover:border-[#00FFC2] transition-colors"
            >
              <div className="mb-6">{getIcon(service.icon)}</div>
              <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-6">{service.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {/* 2. SAFETY CHECK: Check if tags exist before slicing */}
                {(service.tags || []).slice(0, 2).map((tag, tIdx) => (
                  <span key={tIdx} className="text-[10px] bg-white/5 px-2 py-1 rounded text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingServices;