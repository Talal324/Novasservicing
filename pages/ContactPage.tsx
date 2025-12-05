import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { Mail, MessageSquare, Phone, Send, Loader2 } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
        alert("Message sent! We'll get back to you shortly.");
        setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <>
      <PageHeader 
        title="Contact Us" 
        subtitle="Ready to scale? Send us a message or get support." 
      />
      
      <div className="bg-[#0B132B] pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Quick Links Grid */}
            <div className="grid md:grid-cols-3 gap-6 -mt-8 relative z-20 mb-16">
                <div className="bg-[#1e293b] p-6 rounded-xl border border-white/10 text-center hover:-translate-y-1 transition-transform">
                    <div className="w-12 h-12 bg-[#00FFC2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Mail className="text-[#00FFC2]" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Email Us</h3>
                    <p className="text-gray-400 text-sm">hello@novus.agency</p>
                </div>
                <div className="bg-[#1e293b] p-6 rounded-xl border border-white/10 text-center hover:-translate-y-1 transition-transform">
                    <div className="w-12 h-12 bg-[#5C258D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageSquare className="text-[#5C258D]" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Live Chat</h3>
                    <p className="text-gray-400 text-sm">Use the AI bot for quick help</p>
                </div>
                <div className="bg-[#1e293b] p-6 rounded-xl border border-white/10 text-center hover:-translate-y-1 transition-transform">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Phone className="text-white" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Support</h3>
                    <p className="text-gray-400 text-sm">Existing clients only</p>
                </div>
            </div>

            {/* General Inquiry Form */}
            <div className="max-w-2xl mx-auto bg-[#1e293b] rounded-2xl border border-white/10 p-8 md:p-12 shadow-2xl">
                <h3 className="text-2xl font-bold text-white mb-2 text-center">Send a Message</h3>
                <p className="text-gray-400 text-center mb-8 text-sm">For general inquiries, partnerships, or press.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Name</label>
                            <input 
                                required 
                                value={form.name}
                                onChange={e => setForm({...form, name: e.target.value})}
                                className="w-full bg-[#0B132B] border border-white/10 rounded-lg p-3 text-white focus:border-[#00FFC2] outline-none" 
                                placeholder="Your Name" 
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email</label>
                            <input 
                                required 
                                type="email"
                                value={form.email}
                                onChange={e => setForm({...form, email: e.target.value})}
                                className="w-full bg-[#0B132B] border border-white/10 rounded-lg p-3 text-white focus:border-[#00FFC2] outline-none" 
                                placeholder="email@company.com" 
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Message</label>
                        <textarea 
                            required 
                            value={form.message}
                            onChange={e => setForm({...form, message: e.target.value})}
                            className="w-full bg-[#0B132B] border border-white/10 rounded-lg p-3 text-white focus:border-[#00FFC2] outline-none h-32 resize-none" 
                            placeholder="How can we help?" 
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-white text-[#0B132B] font-bold py-4 rounded-lg hover:bg-[#00FFC2] transition-colors flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <>Send Message <Send size={18} /></>}
                    </button>
                </form>
            </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;