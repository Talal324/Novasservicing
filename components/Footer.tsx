import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B132B] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex flex-col mb-4">
                <span className="text-2xl font-bold text-white tracking-tight leading-none">NOVUS</span>
                <span className="text-[#00FFC2] text-xs font-bold tracking-[0.2em] uppercase leading-none mt-1">Servicing</span>
            </div>
            <p className="text-gray-500 mt-4 max-w-sm text-sm">
              The modern way to build digital products. We curate the top 1% of global talent to deliver enterprise-grade assets without the overhead.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/services" className="hover:text-[#00FFC2] cursor-pointer">Video Editing</Link></li>
              <li><Link to="/services" className="hover:text-[#00FFC2] cursor-pointer">Motion Graphics</Link></li>
              <li><Link to="/services" className="hover:text-[#00FFC2] cursor-pointer">Web Design</Link></li>
              <li><Link to="/services" className="hover:text-[#00FFC2] cursor-pointer">UI/UX</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-[#00FFC2] cursor-pointer">About Us</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#00FFC2] cursor-pointer">Case Studies</Link></li>
              <li><Link to="/process" className="hover:text-[#00FFC2] cursor-pointer">Process</Link></li>
              <li><Link to="/contact" className="hover:text-[#00FFC2] cursor-pointer">Contact</Link></li>
              <li><Link to="/book-meeting" className="hover:text-[#00FFC2] cursor-pointer">Book a Meeting</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© 2025 NovusServicing. All rights reserved.</p>
          <div className="flex gap-4">
             <span className="hover:text-white cursor-pointer">Privacy Policy</span>
             <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;