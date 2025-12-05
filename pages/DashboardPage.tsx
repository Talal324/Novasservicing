import React, { useEffect, useState } from 'react';
import { MOCK_PROJECTS, MOCK_ACTIVITIES } from '../constants';
import { Clock, MoreHorizontal, Plus, Search, Activity, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{name: string, email: string} | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  if (!user) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Review': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Completed': return 'bg-green-500/10 text-green-400 border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-[#0B132B] pt-32 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Welcome back, {user.name.split(' ')[0]}</h1>
            <p className="text-gray-400 text-sm">Here's what's happening with your projects today.</p>
          </div>
          <div className="flex gap-3">
             <Link to="/contact" className="px-4 py-2 rounded-lg border border-white/10 text-white hover:bg-white/5 text-sm font-medium transition-colors">
                Support
             </Link>
             <Link to="/book-meeting" className="px-4 py-2 rounded-lg bg-[#00FFC2] text-[#0B132B] font-bold text-sm hover:bg-white transition-colors flex items-center gap-2">
                <Plus size={16} /> New Request
             </Link>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#1e293b] p-5 rounded-xl border border-white/5">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Active Projects</span>
            <div className="text-3xl font-bold text-white mt-2">2</div>
          </div>
          <div className="bg-[#1e293b] p-5 rounded-xl border border-white/5">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">In Review</span>
            <div className="text-3xl font-bold text-[#facc15] mt-2">1</div>
          </div>
          <div className="bg-[#1e293b] p-5 rounded-xl border border-white/5">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Completed</span>
            <div className="text-3xl font-bold text-[#00FFC2] mt-2">12</div>
          </div>
          <div className="bg-[#1e293b] p-5 rounded-xl border border-white/5">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Spent</span>
            <div className="text-3xl font-bold text-white mt-2">$8.4k</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content - Projects */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Project List */}
            <div className="bg-[#1e293b] rounded-2xl border border-white/10 overflow-hidden shadow-lg">
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <h2 className="font-bold text-white">Active Projects</h2>
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                  <input className="bg-[#0B132B] border border-white/10 rounded-lg py-1.5 pl-9 pr-3 text-xs text-white focus:border-[#00FFC2] outline-none transition-all focus:w-48 w-40" placeholder="Search..." />
                </div>
              </div>
              
              <div className="divide-y divide-white/5">
                {MOCK_PROJECTS.map((project) => (
                  <div key={project.id} className="p-6 hover:bg-white/5 transition-colors group">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <img src={project.thumbnail} alt={project.name} className="w-16 h-16 rounded-lg object-cover bg-gray-800" />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h3 className="text-white font-bold truncate pr-4 group-hover:text-[#00FFC2] transition-colors">{project.name}</h3>
                          <button className="text-gray-500 hover:text-white transition-colors"><MoreHorizontal size={18} /></button>
                        </div>
                        <p className="text-gray-400 text-sm mb-3">{project.service}</p>
                        
                        <div className="flex items-center gap-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock size={12} /> Due {project.dueDate}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="mt-4 flex items-center gap-3">
                       <div className="flex-1 h-1.5 bg-[#0B132B] rounded-full overflow-hidden">
                          <div className="h-full bg-[#00FFC2] rounded-full transition-all duration-1000 ease-out" style={{ width: `${project.progress}%` }}></div>
                       </div>
                       <span className="text-xs font-bold text-gray-400">{project.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t border-white/5 text-center">
                <button className="text-sm text-gray-400 hover:text-white font-medium flex items-center justify-center gap-2 mx-auto group">
                    View All Projects <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>

          {/* Sidebar - Activity Timeline */}
          <div className="space-y-6">
            <div className="bg-[#1e293b] rounded-2xl border border-white/10 p-6 shadow-lg h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                 <h2 className="font-bold text-white flex items-center gap-2 text-lg">
                    <Activity size={18} className="text-[#00FFC2]" />
                    Activity Feed
                 </h2>
                 <button className="text-xs text-gray-500 hover:text-white transition-colors">View All</button>
              </div>

              <div className="relative flex-1">
                 {/* Continuous Vertical Timeline Line */}
                 <div className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-white/5 rounded-full"></div>
                 
                 <div className="space-y-6">
                    {MOCK_ACTIVITIES.map((activity, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1, duration: 0.4 }}
                            className="relative pl-8 group"
                        >
                            {/* Timeline Node */}
                            <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-[3px] border-[#1e293b] z-10 transition-all duration-300 group-hover:scale-125 ${
                                activity.type === 'upload' ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.4)]' :
                                activity.type === 'comment' ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.4)]' :
                                activity.type === 'milestone' ? 'bg-[#00FFC2] shadow-[0_0_8px_rgba(0,255,194,0.4)]' :
                                'bg-gray-500'
                            }`}></div>

                            {/* Content */}
                            <div className="flex flex-col gap-1">
                                <p className="text-sm text-gray-300 font-medium leading-snug group-hover:text-white transition-colors">
                                    {activity.action}
                                </p>
                                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider flex items-center gap-1">
                                    {activity.date}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                 </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#5C258D] to-[#00FFC2] rounded-2xl p-0.5">
                <div className="bg-[#0B132B] rounded-[14px] p-6 h-full relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
                    <h3 className="font-bold text-white relative z-10 mb-2">Need something new?</h3>
                    <p className="text-sm text-gray-400 relative z-10 mb-5">Start a new project or book a strategy call.</p>
                    <Link to="/book-meeting" className="block w-full py-3 bg-white text-[#0B132B] font-bold text-center rounded-lg hover:bg-gray-100 transition-colors relative z-10">
                        Book Strategy
                    </Link>
                </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;