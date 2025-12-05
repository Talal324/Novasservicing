import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import PricingSection from '../components/PricingSection';
import { Check, X as XIcon, Zap, Lock, Layers, Infinity, ChevronDown, ChevronUp } from 'lucide-react';
import { SERVICE_FAQS } from '../constants';

const ServicesPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const features = [
    {
      icon: <Zap className="text-[#00FFC2]" />,
      title: "Lightning Fast Delivery",
      desc: "Most tasks delivered within 24-48 hours. We work across time zones to keep your project moving."
    },
    {
      icon: <Lock className="text-[#5C258D]" />,
      title: "Full IP Ownership",
      desc: "You own 100% of the work. We transfer all source files and copyrights upon project completion."
    },
    {
      icon: <Layers className="text-white" />,
      title: "White-Label Ready",
      desc: "We act as your silent backend partner. Perfect for agencies looking to scale fulfillment."
    },
    {
      icon: <Infinity className="text-[#00FFC2]" />,
      title: "Unlimited Scalability",
      desc: "Need 1 video or 100? Our team scales up instantly to meet your demand without the hiring headaches."
    }
  ];

  return (
    <>
      <PageHeader 
        title="Our Services" 
        subtitle="Premium, productized digital services. Simple pricing, enterprise quality." 
      />
      
      {/* Features Grid */}
      <section className="py-20 bg-[#0B132B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feat, idx) => (
                <div key={idx} className="bg-[#1e293b]/50 p-6 rounded-2xl border border-white/5 hover:border-[#00FFC2]/30 transition-all">
                   <div className="w-12 h-12 bg-[#0B132B] rounded-lg flex items-center justify-center mb-4 shadow-lg border border-white/5">
                      {feat.icon}
                   </div>
                   <h3 className="text-white font-bold mb-2">{feat.title}</h3>
                   <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Main Pricing Catalog */}
      <PricingSection />

      {/* Comparison Table */}
      <section className="py-24 bg-[#091026] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Novus?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              See how we stack up against traditional hiring and freelance marketplaces.
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[800px] bg-[#1e293b] rounded-3xl border border-white/10 p-8 shadow-2xl">
              <div className="grid grid-cols-4 gap-4 border-b border-white/10 pb-6 mb-6">
                 <div className="col-span-1 text-gray-500 font-bold uppercase text-xs tracking-wider pt-4">Comparison</div>
                 <div className="col-span-1 text-center font-bold text-xl text-white">Novus</div>
                 <div className="col-span-1 text-center font-bold text-lg text-gray-400">In-House</div>
                 <div className="col-span-1 text-center font-bold text-lg text-gray-400">Freelancers</div>
              </div>

              {[
                { label: "Cost Efficiency", novus: true, inHouse: false, freelance: true },
                { label: "Vetted Quality", novus: true, inHouse: true, freelance: false },
                { label: "Project Management", novus: true, inHouse: false, freelance: false },
                { label: "Reliability", novus: true, inHouse: true, freelance: false },
                { label: "Scalability", novus: true, inHouse: false, freelance: false },
                { label: "Speed", novus: true, inHouse: false, freelance: true },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-4 gap-4 py-4 items-center hover:bg-white/5 rounded-lg transition-colors">
                  <div className="col-span-1 font-medium text-gray-300 pl-2">{row.label}</div>
                  <div className="col-span-1 flex justify-center">
                    {row.novus ? <Check className="text-[#00FFC2] w-6 h-6" /> : <XIcon className="text-gray-600 w-5 h-5" />}
                  </div>
                  <div className="col-span-1 flex justify-center">
                    {row.inHouse ? <Check className="text-gray-400 w-5 h-5" /> : <XIcon className="text-red-400/70 w-5 h-5" />}
                  </div>
                  <div className="col-span-1 flex justify-center">
                    {row.freelance ? <Check className="text-gray-400 w-5 h-5" /> : <XIcon className="text-red-400/70 w-5 h-5" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#0B132B]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {SERVICE_FAQS.map((faq, idx) => (
              <div key={idx} className="bg-[#1e293b] rounded-xl border border-white/5 overflow-hidden">
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-bold text-white">{faq.question}</span>
                  {openFaq === idx ? <ChevronUp className="text-[#00FFC2]" /> : <ChevronDown className="text-gray-400" />}
                </button>
                <div 
                  className={`transition-all duration-300 ease-in-out ${
                    openFaq === idx ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-6 pt-0 text-gray-400 leading-relaxed text-sm">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;