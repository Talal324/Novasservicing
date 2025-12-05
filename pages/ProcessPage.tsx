import React from 'react';
import PageHeader from '../components/PageHeader';
import ProcessSection from '../components/ProcessSection';
import { ShieldCheck, Zap, UserCheck } from 'lucide-react';

const ProcessPage: React.FC = () => {
  return (
    <>
      <PageHeader 
        title="How It Works" 
        subtitle="We've streamlined the agency model to deliver faster results with higher accountability." 
      />
      <ProcessSection />
      
      {/* Additional Process Details */}
      <section className="py-24 bg-[#0B132B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-3xl font-bold mb-6">Why the "Curated" Model Wins</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                        Traditional hiring is slow and risky. Freelance marketplaces are inconsistent. 
                        NovusServicing sits in the middle: we own the project management layer and quality control, 
                        so you get the reliability of an agency with the flexibility of a freelancer.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <ShieldCheck className="text-[#00FFC2] mt-1" />
                            <div>
                                <h4 className="font-bold text-white">100% Quality Guarantee</h4>
                                <p className="text-sm text-gray-500">If the work isn't up to spec, we fix it at our cost.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <Zap className="text-[#5C258D] mt-1" />
                            <div>
                                <h4 className="font-bold text-white">48h Turnaround Available</h4>
                                <p className="text-sm text-gray-500">Need it fast? We have teams across timezones.</p>
                            </div>
                        </li>
                         <li className="flex items-start gap-3">
                            <UserCheck className="text-white mt-1" />
                            <div>
                                <h4 className="font-bold text-white">Dedicated Project Manager</h4>
                                <p className="text-sm text-gray-500">One point of contact. No chasing developers.</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="bg-[#1e293b] p-8 rounded-2xl border border-white/5 relative">
                     <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#5C258D]/20 rounded-full blur-2xl"></div>
                     <div className="relative z-10 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#00FFC2] flex items-center justify-center text-[#0B132B] font-bold">1</div>
                            <p className="text-white font-medium">Brief Submission</p>
                        </div>
                        <div className="h-8 border-l border-dashed border-gray-600 ml-5"></div>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#1e293b] border border-white/20 flex items-center justify-center text-white font-bold">2</div>
                            <p className="text-white font-medium">Talent Assignment</p>
                        </div>
                        <div className="h-8 border-l border-dashed border-gray-600 ml-5"></div>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#1e293b] border border-white/20 flex items-center justify-center text-white font-bold">3</div>
                            <p className="text-white font-medium">Production & Review</p>
                        </div>
                         <div className="h-8 border-l border-dashed border-gray-600 ml-5"></div>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#5C258D] flex items-center justify-center text-white font-bold">4</div>
                            <p className="text-white font-medium">Final Delivery</p>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default ProcessPage;