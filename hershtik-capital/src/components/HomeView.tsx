import React from 'react';
import { motion } from 'motion/react';
import { ActiveTab } from '../types';
import { IMAGE_PATHS } from '../data';
import { 
  TrendingUp, 
  DollarSign, 
  Activity, 
  ShieldCheck, 
  Cpu, 
  CheckCircle2, 
  ArrowRight,
  Target
} from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function HomeView({ setActiveTab }: HomeViewProps) {
  
  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="home-view-container" className="overflow-hidden bg-brand-dark text-slate-100">
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative bg-brand-dark text-white min-h-[85vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10"
        id="homepage-hero"
      >
        {/* Background Image with Rich Shading */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src={IMAGE_PATHS.luxuryModernHome} 
            alt="Hershtik Capital Modern Residential" 
            className="w-full h-full object-cover object-center opacity-40 scale-102 transform transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          {/* Deep gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/80 to-slate-950/90 z-1" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 px-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-brand-gold/10 border border-brand-gold/30 px-3.5 py-1.5 rounded-full"
          >
            <span className="h-2 w-2 rounded-full bg-brand-gold animate-pulse" />
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">
              Institution-Grade Single-Family Residential Fund
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-slate-100 tracking-tight leading-none uppercase"
          >
            Unlocking High-Yield <br />
            <span className="text-brand-gold">US Real Estate</span> Opportunities <br />
            <span className="text-slate-100/90 text-2xl sm:text-3xl lg:text-4xl font-extrabold font-sans lowercase italic tracking-tight">
              through
            </span>{' '}
            Systemic Excellence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-slate-300 text-base sm:text-lg lg:text-xl font-normal max-w-3xl mx-auto leading-relaxed"
          >
            We manage modern and premium single-family housing assets using systematic, automated, and operational underwriting to maximize net investor proceeds across Nashville and Dallas-Fort Worth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => handleNavClick('strategy')}
              className="w-full sm:w-auto px-8 py-4 bg-brand-gold hover:bg-brand-gold-hover text-slate-950 font-bold uppercase text-xs tracking-widest rounded-sm transition-all shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Explore Investments</span>
              <ArrowRight className="h-4 w-4 text-slate-950 stroke-[2.5]" />
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full sm:w-auto px-8 py-4 bg-brand-medium border border-white/10 text-brand-gold hover:text-white hover:bg-brand-light font-bold uppercase text-xs tracking-widest rounded-sm transition-all flex items-center justify-center space-x-2"
            >
              <span>Accredited Investor Access</span>
            </button>
          </motion.div>
        </div>
      </section>


      {/* 2. CORE PORTFOLIO STRATEGY GRID */}
      <section 
        className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-dark"
        id="portfolio-strategy"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Summary Left */}
          <div className="lg:col-span-4 space-y-6">
            <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-[0.2em] block">
              Balanced Deployment
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight leading-none uppercase">
              Operational <br />
              <span className="text-brand-gold">Portfolio Focus</span>
            </h2>
            <div className="h-1.5 w-16 bg-brand-gold rounded-sm" />
            <p className="text-slate-350 text-sm leading-relaxed">
              Hershtik Capital employs a dual-engine capital allocation model. We surgically blend immediate double-digit capital growth with robust monthly cash flow streams.
            </p>
            <p className="text-slate-350 text-sm leading-relaxed">
              Our investment systems dynamically prioritize projects on micro-demographics, structural integrity, and maximum ROI. We actively mitigate volatility by holding premium properties only.
            </p>
          </div>

          {/* Dual Strategy Feature Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:col-span-8">
            
            {/* Capital Growth Card */}
            <div className="bg-brand-medium p-8 border border-white/10 shadow-lg relative hover:shadow-brand-gold/5 hover:border-brand-gold/30 transition-all group flex flex-col justify-between">
              <div>
                <div className="bg-brand-light p-4 rounded-sm text-brand-gold h-14 w-14 flex items-center justify-center shadow-lg mb-6 group-hover:scale-105 transition-transform">
                  <TrendingUp className="h-7 w-7" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-slate-100 tracking-tight mb-3">
                  Capital Growth Strategy
                </h3>
                <span className="block font-mono text-[10px] uppercase font-bold text-brand-gold tracking-wider mb-4">
                  REDEVELOPMENT & SURGICAL FLIPS
                </span>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  Acquiring undervalued homes in highly mature school districts of Nashville and Dallas-Fort Worth. We construct premium extensions or execute complete down-to-stud structural modernizations to realize substantial equity capture on exit.
                </p>
              </div>
              <ul className="space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                <li className="flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold mr-2" />
                  <span>Target Hold Period: 9 to 18 Months</span>
                </li>
                <li className="flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold mr-2" />
                  <span>15%+ Underwritten Net IRR Target</span>
                </li>
                <li className="flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gold mr-2" />
                  <span>Surgical development risk containment</span>
                </li>
              </ul>
            </div>

            {/* Stable Cash Flow Card */}
            <div className="bg-brand-medium p-8 border border-white/10 shadow-lg relative hover:shadow-brand-gold/5 hover:border-brand-gold/30 transition-all group flex flex-col justify-between">
              <div>
                <div className="bg-brand-light p-4 rounded-sm text-teal-400 h-14 w-14 flex items-center justify-center shadow-lg mb-6 group-hover:scale-105 transition-transform">
                  <DollarSign className="h-7 w-7" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-slate-100 tracking-tight mb-3">
                  Yield & cash flow
                </h3>
                <span className="block font-mono text-[10px] uppercase font-bold text-teal-400 tracking-wider mb-4">
                  PREMIUM RESIDENTIAL RENTALS
                </span>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  Assembling prime, move-in-ready, premium suburban single-family rentals. We target elite relocators and corporate managers who demand outstanding space, leading to zero friction, minimal turnover, and consistent cash dividends.
                </p>
              </div>
              <ul className="space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                <li className="flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400 mr-2" />
                  <span>Target Hold Period: 5 to 10 Years</span>
                </li>
                <li className="flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400 mr-2" />
                  <span>Inflation-hedged equity appreciation</span>
                </li>
                <li className="flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-400 mr-2" />
                  <span>Asset-managed property operations</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>


      {/* 3. EFFICIENCY LOGIC DATA PANEL */}
      <section className="bg-brand-medium text-white py-20 px-4 sm:px-6 lg:px-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="font-mono text-xs text-brand-gold font-bold uppercase tracking-[0.2em] block">
              Surgical Precision
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight">
              We Value ROI Over Volume
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm">
              We prioritize projects strictly based on pre-audited risk tables and operational margin thresholds. Below is how we execute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="p-6 bg-brand-dark border border-white/10 rounded-sm relative">
              <div className="absolute top-4 right-4 font-mono text-slate-800 font-bold text-3xl">01</div>
              <div className="flex items-center space-x-3 mb-4">
                <Target className="h-5 w-5 text-brand-gold" />
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-100">
                  Strict Acquisition Scopes
                </h4>
              </div>
              <p className="text-slate-350 text-xs sm:text-sm leading-relaxed">
                Only single-family assets constructed post-2005 are parsed. Structural risks are modeled digitally before physical inspections take place.
              </p>
            </div>

            <div className="p-6 bg-brand-dark border border-white/10 rounded-sm relative">
              <div className="absolute top-4 right-4 font-mono text-slate-800 font-bold text-3xl">02</div>
              <div className="flex items-center space-x-3 mb-4">
                <Cpu className="h-5 w-5 text-brand-gold" />
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-100">
                  Smart Underwriting Engine
                </h4>
              </div>
              <p className="text-slate-350 text-xs sm:text-sm leading-relaxed">
                We integrate machine logic with deep regional expertise to calculate micro-demographics. Overpaying is prevented at the raw code layer.
              </p>
            </div>

            <div className="p-6 bg-brand-dark border border-white/10 rounded-sm relative">
              <div className="absolute top-4 right-4 font-mono text-slate-800 font-bold text-3xl">03</div>
              <div className="flex items-center space-x-3 mb-4">
                <Activity className="h-5 w-5 text-brand-gold" />
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-100">
                  Optimized Execution Cycles
                </h4>
              </div>
              <p className="text-slate-350 text-xs sm:text-sm leading-relaxed">
                By maintaining in-house contractor alliances and dedicated asset management channels, we cut standard operational overhead by 30%.
              </p>
            </div>

          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-16 bg-brand-dark/80 p-8 border border-white/10 rounded-sm grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <span className="block font-display text-3xl font-extrabold text-brand-gold">$45M+</span>
              <span className="block font-mono text-[9px] uppercase text-slate-500 tracking-wider mt-1">Transaction Value</span>
            </div>
            <div>
              <span className="block font-display text-3xl font-extrabold text-slate-150">18.4%</span>
              <span className="block font-mono text-[9px] uppercase text-slate-500 tracking-wider mt-1">Weighted Portfolio IRR</span>
            </div>
            <div>
              <span className="block font-display text-3xl font-extrabold text-slate-150">100%</span>
              <span className="block font-mono text-[9px] uppercase text-slate-500 tracking-wider mt-1">Single-family focus</span>
            </div>
            <div>
              <span className="block font-display text-3xl font-extrabold text-brand-gold">24/7</span>
              <span className="block font-mono text-[9px] uppercase text-slate-500 tracking-wider mt-1">Operational audit</span>
            </div>
          </div>

        </div>
      </section>


      {/* 4. ABOUT TEASER SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-[0.2em] block">
              Rigorous Standards
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight uppercase">
              ABOUT THE FIRM
            </h2>
            <div className="h-1.5 w-16 bg-brand-gold rounded-sm" />
            <p className="text-slate-300 text-sm leading-relaxed">
              Hershtik Capital is a smart, precise, and highly efficient real estate investment organization built specifically to deliver scalable financial success. We do not participate in market hype or speculative chases. 
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Instead, we apply ruthless engineering principles to real estate acquisition and redevelopment, ensuring that every asset in our program has been meticulously vetted, stress-tested, and optimized for maximum yield security.
            </p>
            
            <div className="pt-2">
              <button
                onClick={() => handleNavClick('about')}
                className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-slate-100 hover:text-brand-gold transition-colors"
              >
                <span>Read Our Operational Philosophy</span>
                <ArrowRight className="h-4 w-4 text-brand-gold ml-1" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="bg-brand-medium p-8 sm:p-12 text-slate-100 shadow-2xl relative border border-white/10 border-l-4 border-l-brand-gold">
              <h3 className="font-display text-lg font-bold uppercase tracking-widest mb-6 text-slate-100"> Our Key Promises </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="h-6 w-6 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm uppercase tracking-wide text-slate-200">Elite Risk Containment</h4>
                    <p className="text-slate-400 text-xs mt-1">We refuse assets with unquantified micro-market profiles. Capital safety is our core priority.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="h-6 w-6 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm uppercase tracking-wide text-slate-200">Zero Complexity for LP Partners</h4>
                    <p className="text-slate-400 text-xs mt-1">We operate the entire value cycle, leaving our capital partners to enjoy passive, predictable distributions.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Cpu className="h-6 w-6 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm uppercase tracking-wide text-slate-200">Data-Validated Exits</h4>
                    <p className="text-slate-400 text-xs mt-1">Every flip or rental project is managed by precise timetables, restricting scope-creep and ensuring speed-to-market.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
