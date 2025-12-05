import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, ArrowRight, CheckCircle2, Loader2, ChevronRight, ChevronLeft, User, Mail, MessageSquare, ArrowLeft, Phone, Globe, Building2, Briefcase, DollarSign, Video, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BookMeeting: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<number>(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [duration, setDuration] = useState<string>('30 min');
  const [bookingStep, setBookingStep] = useState<'datetime' | 'details' | 'success'>('datetime');
  const [isLoading, setIsLoading] = useState(false);
  const [timezone, setTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    industry: 'Technology',
    meetingType: 'Discovery Call',
    service: 'Web Development',
    budget: '$1,000–$5,000',
    brief: '',
    platform: 'Google Meet',
    reminders: true
  });

  // Generate next 30 business days
  const getDates = () => {
    const today = new Date();
    const dates = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    let addedCount = 0;
    let currentDayOffset = 0;

    while (addedCount < 30) {
      const d = new Date(today);
      d.setDate(today.getDate() + currentDayOffset);
      const dayOfWeek = d.getDay();

      // Skip Sunday (0) and Saturday (6)
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        dates.push({
          dayName: days[dayOfWeek],
          dateNum: d.getDate(),
          month: months[d.getMonth()],
          fullDate: d.toDateString()
        });
        addedCount++;
      }
      currentDayOffset++;
    }
    return dates;
  };

  const availableDates = getDates();

  const timeSlots = [
    ['12:00 PM', '01:00 PM', '03:00 PM', '05:00 PM', '08:00 PM'],
    ['12:30 PM', '02:00 PM', '04:00 PM', '06:30 PM', '09:00 PM'],
    ['01:00 PM', '03:30 PM', '07:00 PM', '10:00 PM'],
    ['12:00 PM', '02:30 PM', '05:00 PM', '08:30 PM', '11:00 PM'],
    ['02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM', '10:00 PM'],
    ['12:00 PM', '01:30 PM', '03:00 PM', '06:00 PM', '09:30 PM'],
    ['03:00 PM', '05:00 PM', '07:00 PM', '09:00 PM', '11:30 PM']
  ];

  const handleNextStep = () => {
    if (selectedSlot) setBookingStep('details');
  };

  const handleBack = () => {
    setBookingStep('datetime');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setBookingStep('success');
    }, 1500);
  };

  const resetBooking = () => {
      setBookingStep('datetime');
      setSelectedSlot(null);
      setFormData({
        name: '', email: '', phone: '', company: '', website: '', industry: 'Technology',
        meetingType: 'Discovery Call', service: 'Web Development', budget: '$1,000–$5,000',
        brief: '', platform: 'Google Meet', reminders: true
      });
  };

  return (
    <section id="book-meeting" className="py-16 md:py-24 bg-[#091026] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#5C258D] rounded-full mix-blend-screen filter blur-[128px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start lg:items-center">
          
          {/* Left Column: Copy */}
          <div className="mb-8 lg:mb-0">
            <span className="text-[#00FFC2] font-bold tracking-wider text-sm uppercase mb-2 block">
              Consultation
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-white">
              Book a Meeting
            </h2>
            <p className="text-gray-300 text-base md:text-lg mb-6 md:mb-8 leading-relaxed max-w-lg">
              Schedule a personalized consultation with our expert team to discuss your project needs.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-[#00FFC2] w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300">Speak directly with our specialists</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-[#00FFC2] w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300">Personalized strategy & recommendations</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="text-[#00FFC2] w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300">No obligations, no pressure</span>
              </li>
               <li className="flex items-center gap-3">
                <CheckCircle2 className="text-[#00FFC2] w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300">100% free consultation</span>
              </li>
            </ul>

             {/* Privacy Note */}
             <div className="flex items-center gap-2 text-xs text-gray-500 mt-8">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                Your data is safe with us. GDPR Compliant.
             </div>
          </div>

          {/* Right Column: Interactive Card */}
          <div className="bg-[#1e293b] rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden min-h-[500px] md:min-h-[600px] flex flex-col">
            <AnimatePresence mode="wait">
              
              {/* Step 1: Date & Time */}
              {bookingStep === 'datetime' && (
                <motion.div
                  key="datetime"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex-1 flex flex-col p-6 md:p-8"
                >
                    {/* Header with Timezone */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-6">
                      <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-[#5C258D] rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-purple-900/20">
                              <CalendarIcon size={24} />
                          </div>
                          <div>
                              <h3 className="text-xl font-bold text-white">Select Date & Time</h3>
                              <p className="text-sm text-gray-400 hidden md:block">Schedule a slot in your timezone.</p>
                          </div>
                      </div>
                      
                      <div className="flex items-center gap-2 bg-[#0B132B] px-3 py-2 rounded-lg border border-white/10">
                          <Globe size={16} className="text-gray-400" />
                          <select 
                              value={timezone} 
                              onChange={(e) => setTimezone(e.target.value)}
                              className="bg-transparent text-xs sm:text-sm text-gray-300 border-none focus:outline-none cursor-pointer appearance-none pr-4"
                          >
                              <option value={Intl.DateTimeFormat().resolvedOptions().timeZone}>Local Time</option>
                              <option value="America/New_York">New York (EST)</option>
                              <option value="America/Los_Angeles">Los Angeles (PST)</option>
                              <option value="Europe/London">London (GMT)</option>
                              <option value="Europe/Paris">Paris (CET)</option>
                              <option value="Asia/Dubai">Dubai (GST)</option>
                              <option value="Asia/Singapore">Singapore (SGT)</option>
                              <option value="Australia/Sydney">Sydney (AEDT)</option>
                          </select>
                      </div>
                    </div>

                    {/* Date Selection */}
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-bold text-gray-300">
                          {availableDates[selectedDate].month} {availableDates[selectedDate].dateNum}
                        </span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => setSelectedDate(Math.max(0, selectedDate - 1))}
                            disabled={selectedDate === 0}
                            className="p-1 rounded hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-white"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button 
                            onClick={() => setSelectedDate(Math.min(availableDates.length - 1, selectedDate + 1))}
                            disabled={selectedDate === availableDates.length - 1}
                            className="p-1 rounded hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-white"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
                        {availableDates.map((date, idx) => (
                          <button
                            key={idx}
                            onClick={() => { setSelectedDate(idx); setSelectedSlot(null); }}
                            className={`flex-shrink-0 w-16 h-20 rounded-xl border flex flex-col items-center justify-center transition-all ${
                              selectedDate === idx
                                ? 'bg-[#00FFC2] border-[#00FFC2] text-[#0B132B] shadow-lg scale-105'
                                : 'bg-[#0B132B] border-white/10 text-gray-400 hover:border-white/30 hover:bg-white/5'
                            }`}
                          >
                            <span className="text-xs font-medium uppercase">{date.dayName}</span>
                            <span className="text-xl font-bold">{date.dateNum}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Duration Selection */}
                    <div className="mb-6">
                         <span className="text-sm font-bold text-gray-300 mb-3 block">Duration</span>
                         <div className="flex gap-2 bg-[#0B132B] p-1 rounded-lg border border-white/10 w-fit">
                            {['30 min', '45 min', '60 min'].map((d) => (
                                <button
                                    key={d}
                                    onClick={() => setDuration(d)}
                                    className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                                        duration === d ? 'bg-[#5C258D] text-white shadow' : 'text-gray-400 hover:text-white'
                                    }`}
                                >
                                    {d}
                                </button>
                            ))}
                         </div>
                    </div>

                    {/* Time Slots */}
                    <div className="flex-1 min-h-[150px]">
                      <span className="text-sm font-bold text-gray-300 mb-3 block">Available Slots</span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {timeSlots[selectedDate % timeSlots.length]?.map((slot, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all ${
                              selectedSlot === slot
                                ? 'bg-white text-[#0B132B] border-white shadow-md'
                                : 'bg-transparent border-white/10 text-gray-300 hover:border-[#00FFC2] hover:text-[#00FFC2]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Next Button */}
                    <div className="mt-8 pt-4 border-t border-white/10">
                      <button 
                        onClick={handleNextStep}
                        disabled={selectedSlot === null}
                        className={`w-full py-4 rounded-lg font-bold transition-all flex justify-center items-center gap-2 ${
                          selectedSlot === null 
                            ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                            : 'bg-[#5C258D] text-white hover:bg-[#4a1d75] shadow-lg shadow-purple-900/20'
                        }`}
                      >
                        Next Step <ArrowRight size={18} />
                      </button>
                    </div>
                </motion.div>
              )}

              {/* Step 2: Details Form */}
              {bookingStep === 'details' && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex-1 flex flex-col h-full"
                >
                  <div className="flex items-center gap-4 p-6 border-b border-white/10 bg-[#1e293b] sticky top-0 z-20">
                     <button onClick={handleBack} className="p-2 -ml-2 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-colors">
                        <ArrowLeft size={20} />
                     </button>
                     <div>
                        <h3 className="text-lg font-bold text-white">Your Details</h3>
                        <p className="text-xs text-[#00FFC2]">
                           {availableDates[selectedDate].dayName}, {availableDates[selectedDate].dateNum} • {selectedSlot} • {duration}
                        </p>
                     </div>
                  </div>

                  <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">Customer Information</h4>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Full Name *</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                    <input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2]" placeholder="John Doe" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Email Address *</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                    <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2]" placeholder="john@company.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Phone Number *</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                    <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2]" placeholder="+1 (555) 000-0000" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Company Name</label>
                                <div className="relative">
                                    <Building2 className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                    <input value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2]" placeholder="Acme Inc." />
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-xs text-gray-500 mb-1">Website (Optional)</label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                    <input value={formData.website} onChange={(e) => setFormData({...formData, website: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2]" placeholder="https://website.com" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Project Details */}
                    <div className="space-y-4">
                         <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">Meeting Details</h4>
                         <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs text-gray-500 mb-1">Meeting Type</label>
                                <div className="relative">
                                    <Briefcase className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                    <select value={formData.meetingType} onChange={(e) => setFormData({...formData, meetingType: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2] appearance-none">
                                        <option>Discovery Call</option>
                                        <option>Strategy Session</option>
                                        <option>Project Discussion</option>
                                        <option>Support Call</option>
                                    </select>
                                </div>
                            </div>
                             <div>
                                <label className="block text-xs text-gray-500 mb-1">Service Interest</label>
                                <div className="relative">
                                    <select value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-3 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2] appearance-none">
                                        <option>Web Development</option>
                                        <option>Branding</option>
                                        <option>Digital Marketing</option>
                                        <option>SEO</option>
                                        <option>Social Media</option>
                                        <option>Custom Project</option>
                                    </select>
                                </div>
                            </div>
                             <div>
                                <label className="block text-xs text-gray-500 mb-1">Project Budget</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                    <select value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2] appearance-none">
                                        <option>$500 – $1,000</option>
                                        <option>$1,000 – $5,000</option>
                                        <option>$5,000+</option>
                                    </select>
                                </div>
                            </div>
                             <div>
                                <label className="block text-xs text-gray-500 mb-1">Preferred Platform</label>
                                <div className="relative">
                                    <Video className="absolute left-3 top-2.5 text-gray-500" size={16} />
                                    <select value={formData.platform} onChange={(e) => setFormData({...formData, platform: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-3 text-white text-sm focus:outline-none focus:border-[#00FFC2] appearance-none">
                                        <option>Google Meet</option>
                                        <option>Zoom</option>
                                        <option>Microsoft Teams</option>
                                    </select>
                                </div>
                            </div>
                         </div>
                         <div>
                            <label className="block text-xs text-gray-500 mb-1">Project Brief</label>
                            <div className="relative">
                                <MessageSquare className="absolute left-3 top-3 text-gray-500" size={16} />
                                <textarea value={formData.brief} onChange={(e) => setFormData({...formData, brief: e.target.value})} className="w-full bg-[#0B132B] border border-white/10 rounded-lg py-2 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-[#00FFC2] resize-none h-20" placeholder="Tell us about your goals..." />
                            </div>
                        </div>
                         <div className="flex items-center justify-between bg-[#0B132B] p-3 rounded-lg border border-white/5">
                            <div className="flex items-center gap-2">
                                <Bell className="text-[#00FFC2]" size={16} />
                                <span className="text-sm text-gray-300">Get meeting reminders?</span>
                            </div>
                            <button type="button" onClick={() => setFormData({...formData, reminders: !formData.reminders})} className={`w-10 h-5 rounded-full relative transition-colors ${formData.reminders ? 'bg-[#00FFC2]' : 'bg-gray-600'}`}>
                                <div className={`absolute top-1 w-3 h-3 bg-[#0B132B] rounded-full transition-transform ${formData.reminders ? 'left-6' : 'left-1'}`}></div>
                            </button>
                         </div>
                    </div>

                    <div className="pt-2 sticky bottom-0 bg-[#1e293b] pb-2">
                      <button type="submit" disabled={isLoading} className="w-full py-4 rounded-lg font-bold transition-all flex justify-center items-center gap-2 bg-[#00FFC2] text-[#0B132B] hover:bg-white shadow-[0_0_20px_rgba(0,255,194,0.2)]">
                        {isLoading ? <Loader2 className="animate-spin" /> : 'Confirm & Schedule Meeting'}
                      </button>
                      <p className="text-center text-xs text-gray-500 mt-2">We will send you confirmation & reminders via email.</p>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Step 3: Success */}
              {bookingStep === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col items-center justify-center text-center p-8 h-full"
                >
                  <div className="w-20 h-20 bg-[#00FFC2]/20 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-[#00FFC2]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Meeting Scheduled!</h3>
                  <p className="text-gray-400 mb-6 max-w-xs text-sm leading-relaxed">
                    A calendar invitation has been sent to <span className="text-white font-semibold">{formData.email}</span>.
                  </p>
                  
                  <div className="bg-[#0B132B] p-6 rounded-xl mb-8 w-full max-w-sm border border-white/5 space-y-3">
                    <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                       <span className="text-gray-500">Service</span>
                       <span className="text-white font-medium">{formData.service}</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                       <span className="text-gray-500">Date</span>
                       <span className="text-white font-medium">{availableDates[selectedDate].dayName}, {availableDates[selectedDate].dateNum}</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                       <span className="text-gray-500">Time</span>
                       <span className="text-white font-medium">{selectedSlot} ({duration})</span>
                    </div>
                    <div className="flex justify-between text-sm">
                       <span className="text-gray-500">Timezone</span>
                       <span className="text-white font-medium">{timezone.split('/').pop()?.replace('_', ' ')}</span>
                    </div>
                     <div className="flex justify-between text-sm">
                       <span className="text-gray-500">Platform</span>
                       <span className="text-white font-medium">{formData.platform}</span>
                    </div>
                  </div>

                  <button 
                    onClick={resetBooking}
                    className="text-[#00FFC2] font-medium hover:text-white transition-colors text-sm flex items-center gap-2"
                  >
                    <ArrowLeft size={16} /> Book another call
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookMeeting;