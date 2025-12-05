import React from 'react';
import { MousePointerClick, Users, ShieldCheck, Rocket, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ProcessSection: React.FC = () => {
  const steps = [
    {
      id: "01",
      icon: <MousePointerClick className="w-8 h-8 text-[#00FFC2]" />,
      title: "Submit Brief",
      description: "Select your service package and fill out a simple 5-minute intake form. No sales calls needed."
    },
    {
      id: "02",
      icon: <Users className="w-8 h-8 text-[#5C258D]" />,
      title: "Expert Match",
      description: "Our AI-assisted system matches your project with a specialist vetted for your specific industry."
    },
    {
      id: "03",
      icon: <ShieldCheck className="w-8 h-8 text-white" />,
      title: "Production & QC",
      description: "We manage the talent. Every asset goes through a strict internal quality check before you see it."
    },
    {
      id: "04",
      icon: <Rocket className="w-8 h-8 text-[#00FFC2]" />,
      title: "Launch & Scale",
      description: "Receive your final assets. Request unlimited revisions until it's perfect, then launch."
    }
  ];

  return (
    <section id="process" className="py-24 bg-[#0B132B] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#5C258D] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00FFC2] rounded-full mix-blend-screen filter blur-[150px] opacity-5"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Streamlined <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FFC2] to-[#5C258D]">Workflow</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                We've replaced the chaos of freelancing with a military-grade process. 
                From brief to delivery in as little as 48 hours.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-gray-700 z-0"></div>

          {steps.map((step, idx) => (
            <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="relative mb-8">
                  <div className="w-24 h-24 rounded-2xl bg-[#1e293b] border border-white/10 flex items-center justify-center shadow-xl group-hover:shadow-[0_0_30px_rgba(92,37,141,0.3)] transition-all duration-300 group-hover:-translate-y-2 z-10 relative">
                    {step.icon}
                  </div>
                  {/* Step Number Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#00FFC2] text-[#0B132B] font-bold flex items-center justify-center border-4 border-[#0B132B] z-20">
                      {idx + 1}
                  </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00FFC2] transition-colors">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <Link to="/book-meeting" className="inline-flex items-center gap-3 bg-gradient-to-r from-[#5C258D] to-[#4a1d75] hover:from-[#6d28d9] hover:to-[#5b21b6] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-purple-900/40 group">
                Start Your First Project <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="mt-4 text-sm text-gray-500">
                Risk-free. 14-day money-back guarantee on your first order.
            </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;