import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const LoginPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate auth API call
    setTimeout(() => {
      setLoading(false);
      // Mock successful login
      localStorage.setItem('user', JSON.stringify({ name: form.name || 'Client', email: form.email }));
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0B132B] flex items-center justify-center p-4 pt-24 pb-12">
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#5C258D] rounded-full mix-blend-screen filter blur-[150px] opacity-20"></div>
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00FFC2] rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
      </div>

      <div className="w-full max-w-5xl bg-[#1e293b] rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row relative z-10">
        
        {/* Left Side - Visual */}
        <div className="md:w-1/2 bg-[#091026] p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#5C258D]/20 to-transparent"></div>
          
          <div className="relative z-10">
            <div className="w-14 h-14 bg-gradient-to-tr from-[#5C258D] to-[#00FFC2] rounded-xl flex items-center justify-center mb-8 shadow-lg">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    <path d="M4 19.5L9 5L14 15L20 4.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {isLogin ? 'Welcome Back.' : 'Join Novus.'}
            </h2>
            <p className="text-gray-400 leading-relaxed">
              {isLogin 
                ? 'Access your project dashboard, review assets, and manage your subscription.' 
                : 'Start your journey with premium drop-servicing. Enterprise quality, zero friction.'}
            </p>
          </div>

          <div className="relative z-10 mt-12 space-y-4">
            <div className="bg-[#1e293b]/50 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-2 h-2 rounded-full bg-[#00FFC2] animate-pulse"></div>
                 <span className="text-xs font-bold text-[#00FFC2] uppercase tracking-wider">Live Dashboard</span>
              </div>
              <p className="text-sm text-gray-300">Track real-time progress on your creative assets.</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 p-8 md:p-12 bg-[#1e293b]">
           <div className="max-w-md mx-auto h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-white mb-8 text-center md:text-left">
                {isLogin ? 'Sign In to Portal' : 'Create Account'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                      <input 
                        type="text" 
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        required={!isLogin}
                        className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#00FFC2] transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                  </motion.div>
                )}

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input 
                      type="email" 
                      value={form.email}
                      onChange={(e) => setForm({...form, email: e.target.value})}
                      required
                      className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#00FFC2] transition-colors"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Password</label>
                    {isLogin && <a href="#" className="text-xs text-[#00FFC2] hover:underline">Forgot?</a>}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input 
                      type="password" 
                      value={form.password}
                      onChange={(e) => setForm({...form, password: e.target.value})}
                      required
                      className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#00FFC2] transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#00FFC2] text-[#0B132B] font-bold py-3 rounded-lg hover:bg-white transition-all flex items-center justify-center gap-2 mt-4 shadow-[0_0_20px_rgba(0,255,194,0.3)]"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : (isLogin ? 'Sign In' : 'Get Started')} <ArrowRight size={18} />
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-white/5 text-center">
                <p className="text-gray-400 text-sm">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                  <button 
                    onClick={() => setIsLogin(!isLogin)} 
                    className="text-white font-bold hover:text-[#00FFC2] transition-colors ml-1"
                  >
                    {isLogin ? 'Sign Up' : 'Log In'}
                  </button>
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;