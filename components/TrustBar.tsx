import React from 'react';
import { Zap, Star, ShieldCheck } from 'lucide-react';

const TrustBar: React.FC = () => {
  const tools = [
    { name: "Figma", color: "hover:text-purple-400" },
    { name: "Adobe Premiere", color: "hover:text-blue-400" },
    { name: "After Effects", color: "hover:text-indigo-400" },
    { name: "Webflow", color: "hover:text-blue-500" },
    { name: "Shopify", color: "hover:text-green-400" },
    { name: "Notion", color: "hover:text-gray-200" }
  ];

  return (
    <div className="border-y border-white/5 bg-[#0B132B]/50 backdrop-blur-sm relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Trust Signals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 border-b border-white/5 pb-12">
            <div className="flex items-center justify-center md:justify-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00FFC2]/10 flex items-center justify-center text-[#00FFC2] flex-shrink-0">
                    <Zap size={24} fill="currentColor" className="fill-[#00FFC2]/20" />
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">2x Faster Delivery</h4>
                    <p className="text-gray-400 text-sm">Than traditional hiring</p>
                </div>
            </div>
            
            <div className="flex items-center justify-center md:justify-center gap-4">
                 <div className="w-12 h-12 rounded-xl bg-[#5C258D]/10 flex items-center justify-center text-[#5C258D] flex-shrink-0">
                    <Star size={24} fill="currentColor" className="fill-[#5C258D]/20" />
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Agency-Quality</h4>
                    <p className="text-gray-400 text-sm">Vetted top 1% talent</p>
                </div>
            </div>

            <div className="flex items-center justify-center md:justify-end gap-4">
                 <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white flex-shrink-0 border border-white/10">
                    <ShieldCheck size={24} />
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg">Money-Back Guarantee</h4>
                    <p className="text-gray-400 text-sm">Risk-free partnership</p>
                </div>
            </div>
        </div>

        {/* Tools */}
        <div>
            <p className="text-center text-xs text-gray-500 mb-8 font-bold tracking-[0.2em] uppercase">
            Powering our workflows with industry standards
            </p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            {tools.map((tool, index) => (
                <span key={index} className={`text-xl md:text-2xl font-bold text-gray-400 transition-colors cursor-default ${tool.color}`}>
                    {tool.name}
                </span>
            ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBar;