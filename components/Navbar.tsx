import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, User, LayoutDashboard } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import LoginModal from './LoginModal';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check auth state on mount and location change (simple simulation)
  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!user);
  }, [location]);

  const navClasses = `fixed w-full z-50 transition-all duration-300 ${
    scrolled ? 'bg-[#0B132B]/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
  }`;

  const isActive = (path: string) => location.pathname === path ? 'text-[#00FFC2]' : 'text-gray-300 hover:text-[#00FFC2]';

  return (
    <>
      <nav className={navClasses}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 bg-gradient-to-br from-[#5C258D] to-[#00FFC2] rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-[#00FFC2]/20 transition-all transform group-hover:scale-105">
                  {/* Unique 'N' Logo - Growth/Pulse Style */}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                    <path d="M4 19.5L9 5L14 15L20 4.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl tracking-tight leading-none">NOVUS</span>
                <span className="text-[#00FFC2] text-[0.65rem] font-bold tracking-[0.2em] uppercase leading-none mt-0.5">Servicing</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link to="/services" className={`${isActive('/services')} transition-colors text-sm font-medium`}>Services</Link>
              <Link to="/portfolio" className={`${isActive('/portfolio')} transition-colors text-sm font-medium`}>Portfolio</Link>
              <Link to="/process" className={`${isActive('/process')} transition-colors text-sm font-medium`}>How It Works</Link>
              <Link to="/contact" className={`${isActive('/contact')} transition-colors text-sm font-medium`}>Contact</Link>
              
              {/* Divider */}
              <div className="h-4 w-px bg-gray-700"></div>

              {isLoggedIn ? (
                <Link to="/dashboard" className="text-white hover:text-[#00FFC2] transition-colors text-sm font-medium flex items-center gap-2">
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
              ) : (
                <Link to="/login" className="text-white hover:text-[#00FFC2] transition-colors text-sm font-medium flex items-center gap-2">
                  <User size={16} />
                  Client Login
                </Link>
              )}

              <Link to="/book-meeting" className="bg-[#00FFC2] text-[#0B132B] px-5 py-2 rounded-full font-bold text-sm hover:bg-white transition-all flex items-center gap-2 group">
                Book a Meeting <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-300 hover:text-white p-2"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#0B132B] border-t border-gray-800 shadow-xl h-screen">
            <div className="px-4 pt-4 pb-8 space-y-4 flex flex-col items-center">
              <Link to="/services" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-lg font-medium text-gray-300 hover:text-white">Services</Link>
              <Link to="/portfolio" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-lg font-medium text-gray-300 hover:text-white">Portfolio</Link>
              <Link to="/process" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-lg font-medium text-gray-300 hover:text-white">How It Works</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-lg font-medium text-gray-300 hover:text-white">Contact</Link>
              
              {isLoggedIn ? (
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-lg font-medium text-white hover:text-[#00FFC2]">Dashboard</Link>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-lg font-medium text-white hover:text-[#00FFC2]">Client Login</Link>
              )}
              
              <Link to="/book-meeting" onClick={() => setIsOpen(false)} className="w-full mt-4 bg-[#5C258D] text-white px-5 py-4 rounded-lg font-bold text-center block text-lg">
                Book Strategy Meeting
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;