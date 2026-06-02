import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Linkedin, Calendar, ShieldAlert, CheckCircle, Copy, AlertCircle, Clock, ExternalLink } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedIn: '',
    investorStatus: 'non-selected',
    investmentRange: '$100,000 - $250,000',
    message: '',
  });

  const [validationError, setValidationError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [appointmentBooked, setAppointmentBooked] = useState(false);

  // Calendly Simulation states
  const timeslots = ['09:00 AM EST', '11:30 AM EST', '02:00 PM EST', '04:30 PM EST'];
  const dates = [
    { day: 'Mon', num: '08', dateStr: 'June 8, 2026' },
    { day: 'Tue', num: '09', dateStr: 'June 9, 2026' },
    { day: 'Wed', num: '10', dateStr: 'June 10, 2026' },
    { day: 'Thu', num: '11', dateStr: 'June 11, 2026' },
    { day: 'Fri', num: '12', dateStr: 'June 12, 2026' },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('kobi@hershtikcapital.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setValidationError('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setValidationError('Please populate required fields: Full Name, Corporate Email, and Phone number.');
      return;
    }
    if (formData.investorStatus === 'non-selected') {
      setValidationError('Please select your Accredited Investor Qualification Status to proceed.');
      return;
    }

    // Save the submission inside localStorage for session persistence & auditing
    const submissions = JSON.parse(localStorage.getItem('hershtik_submissions') || '[]');
    const newSubmission = {
      ...formData,
      id: `HCS-${Math.floor(100000 + Math.random() * 900000)}`,
      submittedAt: new Date().toISOString(),
    };
    submissions.push(newSubmission);
    localStorage.setItem('hershtik_submissions', JSON.stringify(submissions));

    setSubmitted(true);
  };

  const handleBookAppointment = () => {
    if (!selectedDate || !selectedTime) return;
    setAppointmentBooked(true);
  };

  return (
    <div id="contact-view-container" className="bg-brand-dark min-h-screen py-16 px-4 sm:px-6 lg:px-8 text-slate-200">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs font-bold text-brand-gold uppercase tracking-[0.2em] block">
            Accredited Placements
          </span>
          <h1 className="font-display text-4xl font-extrabold uppercase text-white tracking-tight">
            Investor Relations & Access
          </h1>
          <div className="h-1.5 w-16 bg-brand-gold mx-auto rounded-sm" />
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Connect with Kobi Hershtik for institutional inquiries, syndication structures, or accredited placement opportunities. Complete our encrypted registry or select an available slot under the Calendly system.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: CONTACT CARDS & CALENDLY */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-8">
            
            {/* Real Communication Information Card */}
            <div className="bg-brand-medium border border-white/10 p-8 rounded-sm text-slate-100 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-light rounded-full blur-2xl opacity-40 translate-x-12 translate-y-[-12]" />
              
              <h3 className="font-display text-xs font-mono uppercase tracking-[0.25em] text-brand-gold font-bold">
                Direct Communication Routing
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                
                {/* Official Email */}
                <div className="flex items-start space-x-3 group" id="email-contact-box">
                  <Mail className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <span className="block text-[9px] font-mono uppercase text-slate-500 tracking-wider">Official Company Email</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <a 
                        href="mailto:kobi@hershtikcapital.com" 
                        className="text-white hover:text-brand-gold font-bold font-mono tracking-wide transition-colors truncate"
                      >
                        kobi@hershtikcapital.com
                      </a>
                      <button 
                        onClick={handleCopyEmail}
                        className="p-1 text-slate-450 hover:text-white hover:bg-brand-light rounded-sm transition-colors text-xs shrink-0 cursor-pointer"
                        title="Copy email to clipboard"
                      >
                        {copiedEmail ? <span className="text-[10px] text-brand-gold font-mono">Copied</span> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Placeholders for phone */}
                <div className="flex items-start space-x-3" id="phone-contact-box">
                  <Phone className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[9px] font-mono uppercase text-slate-500 tracking-wider">Direct Investor Line</span>
                    <span className="text-slate-100 mt-1 font-semibold font-mono block">+1 (615) 345-0922</span>
                  </div>
                </div>

                {/* Placeholders for LinkedIn */}
                <div className="flex items-start space-x-3" id="linkedin-contact-box">
                  <Linkedin className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[9px] font-mono uppercase text-slate-500 tracking-wider">Secure LinkedIn Integration</span>
                    <a 
                      href="https://linkedin.com/company/hershtikcapital" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-brand-gold transition-colors inline-flex items-center space-x-1 mt-1 text-xs"
                    >
                      <span>linkedin.com/company/hershtikcapital</span>
                      <ExternalLink className="h-3 w-3 text-brand-gold hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Secure Token Notice */}
              <div className="pt-4 border-t border-white/10 flex items-center space-x-2 text-[10px] text-slate-500 font-mono">
                <Clock className="h-4 w-4 text-brand-gold" />
                <span>Standard response delay: Under 4 operational hours</span>
              </div>
            </div>

            {/* MOCK CALENDLY SCHEDULER */}
            <div className="bg-brand-medium border border-white/10 shadow-xl rounded-sm p-6 space-y-6" id="calendly-booking-box">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2.5">
                  <Calendar className="h-5 w-5 text-brand-gold" />
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-100">
                    Calendly Broker Scheduler
                  </h4>
                </div>
                <span className="bg-brand-light text-brand-gold font-mono text-[9px] px-2 py-0.5 uppercase tracking-wider rounded-sm font-bold border border-white/10">
                  15 min Briefing
                </span>
              </div>

              {!appointmentBooked ? (
                <div className="space-y-4">
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Select a priority operational briefing slot directly on Kobi Hershtik's calendar. We will send a secure Google Meet invitation to your email.
                  </p>

                  {/* 1. Date Select */}
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">Available Dates (June 2026)</span>
                    <div className="grid grid-cols-5 gap-1.5 text-center">
                      {dates.map((d) => (
                        <button
                          key={d.num}
                          type="button"
                          onClick={() => { setSelectedDate(d.dateStr); setSelectedTime(null); }}
                          className={`p-2 rounded-sm border transition-all cursor-pointer focus:outline-none ${
                            selectedDate === d.dateStr 
                              ? 'bg-brand-gold text-slate-950 border-brand-gold hover:bg-brand-gold shadow-lg font-bold' 
                              : 'bg-brand-dark text-slate-350 border-white/10 hover:bg-brand-light'
                          }`}
                        >
                          <span className={`block text-[9px] uppercase font-mono ${selectedDate === d.dateStr ? 'text-slate-900 font-bold' : 'text-slate-500'}`}>{d.day}</span>
                          <span className="block text-xs font-extrabold">{d.num}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 2. Time Select */}
                  {selectedDate && (
                    <div className="animate-in fade-in duration-200">
                      <span className="block text-[10px] font-bold uppercase text-brand-gold tracking-wider mb-2">Selected Date: {selectedDate}</span>
                      <div className="grid grid-cols-2 gap-2">
                        {timeslots.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTime(t)}
                            className={`py-2 text-[11px] font-mono border rounded-sm transition-all cursor-pointer ${
                              selectedTime === t
                                ? 'bg-brand-gold text-slate-950 border-brand-gold shadow-lg font-bold'
                                : 'bg-brand-dark text-slate-300 border-white/10 hover:bg-brand-light'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Submit Call button */}
                  <button
                    type="button"
                    onClick={handleBookAppointment}
                    disabled={!selectedDate || !selectedTime}
                    className={`w-full py-3 text-xs font-bold uppercase tracking-widest text-center transition-all rounded-sm ${
                      selectedDate && selectedTime
                        ? 'bg-brand-gold text-slate-950 hover:bg-brand-gold-hover cursor-pointer shadow-lg'
                        : 'bg-brand-light/40 text-slate-500 border border-white/5 cursor-not-allowed'
                    }`}
                  >
                    Confirm Appointment via Calendly
                  </button>
                </div>
              ) : (
                <div className="bg-emerald-950/20 text-emerald-300 border border-emerald-500/20 p-6 rounded-sm text-center space-y-3">
                  <CheckCircle className="h-8 w-8 text-emerald-400 mx-auto" />
                  <p className="font-display text-sm font-bold uppercase text-emerald-200">Calendly Slot Reserved</p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Briefing scheduled for <span className="font-bold text-white">{selectedDate}</span> at <span className="font-bold text-white">{selectedTime}</span>. A secured digital video link has been dispatched to your corporate coordinates.
                  </p>
                  <button 
                    type="button" 
                    onClick={() => { setAppointmentBooked(false); setSelectedDate(null); setSelectedTime(null); }}
                    className="text-[10px] font-mono uppercase bg-emerald-800/40 hover:bg-emerald-800/60 text-emerald-100 px-3 py-1.5 rounded-sm border border-emerald-500/20 cursor-pointer"
                  >
                    Modify appointment
                  </button>
                </div>
              )}

            </div>

          </div>

          {/* RIGHT COLUMN: SECURE DIRECT INQUIRY REGISTRY FORM */}
          <div className="lg:col-span-12 xl:col-span-7">
            
            <div className="bg-brand-medium border border-white/10 p-8 shadow-xl rounded-sm relative" id="investor-form-container">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div>
                  <h3 className="font-display text-lg font-extrabold uppercase text-slate-100 tracking-tight">
                    Accredited Placement Office
                  </h3>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Encrypted registry for institutional joint-ventures and LP participants.
                  </p>
                </div>
                <span className="flex items-center space-x-1.5 font-mono text-[9px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/35 px-2.5 py-1 rounded-sm uppercase tracking-wider">
                  <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping" />
                  <span className="font-semibold">TLS Encrypted</span>
                </span>
              </div>

              {!submitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  {validationError && (
                    <div className="bg-rose-950/20 border border-rose-500/20 p-4 text-rose-300 text-xs flex items-start space-x-2 rounded-sm" id="form-validation-error">
                      <AlertCircle className="h-4.5 w-4.5 text-rose-400 shrink-0 mt-0.5 animate-pulse" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  {/* 1. Name */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleFormInputChange}
                      placeholder="e.g. Robert Vance, MD"
                      className="w-full bg-brand-dark border border-white/10 hover:border-white/20 focus:border-brand-gold focus:bg-brand-dark text-white p-3 text-xs rounded-sm outline-none transition-all placeholder:text-slate-600"
                      required
                    />
                  </div>

                  {/* 2. Dual row: Corporate Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                        Corporate Email *
                      </label>
                      <input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleFormInputChange}
                        placeholder="e.g. rvance@vanceholdings.com"
                        className="w-full bg-brand-dark border border-white/10 hover:border-white/20 focus:border-brand-gold focus:bg-brand-dark text-white p-3 text-xs rounded-sm outline-none transition-all placeholder:text-slate-600"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                        Direct Phone *
                      </label>
                      <input 
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormInputChange}
                        placeholder="e.g. +1 (214) 555-0199"
                        className="w-full bg-brand-dark border border-white/10 hover:border-white/20 focus:border-brand-gold focus:bg-brand-dark text-white p-3 text-xs rounded-sm outline-none transition-all placeholder:text-slate-600"
                        required
                      />
                    </div>
                  </div>

                  {/* 3. LinkedIn integration */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                      LinkedIn Profile (Optional)
                    </label>
                    <input 
                      type="url"
                      name="linkedIn"
                      value={formData.linkedIn}
                      onChange={handleFormInputChange}
                      placeholder="e.g. https://linkedin.com/in/robert-vance"
                      className="w-full bg-brand-dark border border-white/10 hover:border-white/20 focus:border-brand-gold focus:bg-brand-dark text-white p-3 text-xs rounded-sm outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>

                  {/* 4. Accredited Status Select */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                      Accredited Investor Status Check *
                    </label>
                    <select
                      name="investorStatus"
                      value={formData.investorStatus}
                      onChange={handleFormInputChange}
                      className="w-full bg-brand-dark border border-white/10 p-3 text-xs rounded-sm outline-none text-slate-150 transition-all focus:border-brand-gold"
                    >
                      <option value="non-selected" className="bg-brand-medium text-slate-400">-- Please select your verification status --</option>
                      <option value="accredited" className="bg-brand-medium text-white">Accredited Individual (Net-worth $1M+ or Income $200k+)</option>
                      <option value="qualified-purchaser" className="bg-brand-medium text-white">Qualified Purchaser or Registered Corporate Entity</option>
                      <option value="non-accredited" className="bg-brand-medium text-slate-400">Non-Accredited Individual / Retail Representative</option>
                    </select>
                  </div>

                  {/* 5. Investment Range Selector */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                      Initial Capital Target Horizon
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {['$100,000 - $250,000', '$250,050 - $1M', '$1M+ / Enterprise'].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, investmentRange: tier }))}
                          className={`py-2.5 px-1 text-[11px] font-mono border rounded-sm transition-all text-center cursor-pointer ${
                            formData.investmentRange === tier
                              ? 'bg-brand-gold border-brand-gold text-slate-950 font-bold shadow-lg'
                              : 'bg-brand-dark border-white/10 text-slate-300 hover:bg-brand-light'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 6. Message Block */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                      Strategic Objectives (Objectives, regions, or specific listings of interest)
                    </label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleFormInputChange}
                      rows={4}
                      placeholder="Explain your allocation timing, structure preferences, or specific queries..."
                      className="w-full bg-brand-dark border border-white/10 hover:border-white/20 focus:border-brand-gold focus:bg-brand-dark text-white p-3 text-xs rounded-sm outline-none transition-all placeholder:text-slate-600 resize-none"
                    ></textarea>
                  </div>

                  {/* Warning label */}
                  <div className="bg-brand-dark/40 p-4 border border-white/5 flex items-start space-x-2.5 rounded-sm">
                    <ShieldAlert className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      By submitting this form, you authorize more secure general communications under Reg D 506(c). Your information will never be shared, bartered, or distributed outside of the fund general partners.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-gold hover:bg-brand-gold-hover text-slate-950 font-bold uppercase tracking-widest text-xs transition-transform shadow-lg rounded-sm cursor-pointer"
                  >
                    Transmit Secured Investor Registry Request
                  </button>

                </form>
              ) : (
                <div id="contact-success-state" className="text-center py-12 px-4 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                  <div className="h-16 w-16 bg-emerald-950/20 rounded-full flex items-center justify-center mx-auto text-emerald-400 border border-emerald-500/20">
                    <CheckCircle className="h-8 w-8" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-bold uppercase text-white tracking-tight">Transmission Locked & Confirmed</h4>
                    <p className="text-xs text-slate-400 font-mono">ID: HC-SUB-{Math.floor(100000 + Math.random() * 900000)} &bull; SECURE LINK CREATED</p>
                  </div>

                  <div className="bg-brand-dark p-6 rounded-sm border border-white/10 text-slate-300 text-xs text-left space-y-3 mx-auto max-w-md">
                    <p className="font-sans">
                      Thank you for submitting your accredited profile, <span className="font-bold text-white">{formData.fullName}</span>. 
                    </p>
                    <p className="font-sans text-[11px] leading-relaxed">
                      Our system has recorded your target commitment tier (<span className="text-brand-gold font-bold">{formData.investmentRange}</span>) and registered your status as <span className="text-brand-gold font-bold uppercase">{formData.investorStatus}</span>. 
                    </p>
                    <p className="font-sans text-[11px] leading-relaxed text-slate-400">
                      Managing Director Kobi Hershtik will review your information directly and reach out via your coordinates (<span className="font-semibold text-white">{formData.email}</span>) within 4 hours with secure credential keys to the Placement Portal.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        linkedIn: '',
                        investorStatus: 'non-selected',
                        investmentRange: '$100,000 - $250,000',
                        message: '',
                      });
                    }}
                    className="px-6 py-2.5 border border-white/10 text-slate-300 hover:text-white hover:bg-brand-light rounded-sm font-semibold uppercase text-[10px] tracking-widest transition-colors cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
