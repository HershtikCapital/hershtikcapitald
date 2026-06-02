import React from 'react';
import { motion } from 'motion/react';
import { ActiveTab } from '../types';
import { IMAGE_PATHS } from '../data';
import { 
  ShieldCheck, 
  Settings, 
  Workflow, 
  Users, 
  Activity, 
  CheckCircle,
  TrendingUp,
  Inbox,
  ArrowRight
} from 'lucide-react';

interface AboutViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function AboutView({ setActiveTab }: AboutViewProps) {
  return (
    <div id="about-us-view-container" className="bg-brand-dark min-h-screen text-slate-150">
      
      {/* 1. HERO CAPTION (PHILOSOPHY INTRO) */}
      <section className="bg-brand-dark text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="font-mono text-xs font-bold text-brand-gold uppercase tracking-[0.25em] block">
            Corporate DNA
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#ffffff] animate-fade-in" style={{ color: '#ffffff' }}>
            Systemic Operational Excellence
          </h1>
          <div className="h-1 w-20 bg-brand-gold mx-auto rounded-sm my-4" />
          <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
            At Hershtik Capital, we believe that a smart, precise, and modular organization is the key to creating durable value and outstanding financial success.
          </p>
        </div>
      </section>

      
      {/* 2. CORE PHILOSOPHY PRINCIPLES */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-12 xl:col-span-5 space-y-6">
            <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-widest block">Structural Focus</span>
            <h2 className="font-display text-3xl font-extrabold text-white uppercase tracking-tight">
              A Business Styled Like an <span className="text-brand-gold">Engine</span>
            </h2>
            <div className="h-1.5 w-16 bg-brand-gold rounded-sm" />
            <p className="text-slate-300 text-sm leading-relaxed">
              Most real estate firms rely on emotional intuition, speculation, and uncoordinated networks. They scale headcount rather than technology. This introduces volatility and reduces investor yields.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              Hershtik Capital was founded on a contrary principle: <strong>Real estate operations can be standardized, refined, and automated.</strong> 
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">
              By designing clear, modular protocols for every single phase of our pipeline—from the initial automated MLS/off-market parsing, physical structural risk audits, to construction logistics and property management handoffs—we completely eliminate guess-work.
            </p>
          </div>

          {/* Pillars Columns Right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:col-span-12 xl:col-span-7">
            
            <div className="p-6 bg-brand-medium border border-white/10 rounded-sm hover:border-brand-gold/20 transition-colors">
              <div className="bg-brand-light p-2.5 rounded-sm text-brand-gold w-fit mb-4">
                <Settings className="h-5 w-5" />
              </div>
              <h4 className="font-display text-sm font-bold uppercase text-slate-100 tracking-wider mb-2">Procedural Discipline</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                We maintain exact step-by-step Standard Operating Procedures (SOPs). There is no ambiguity in how contractor deadlines are monitored or assets are brought to market.
              </p>
            </div>

            <div className="p-6 bg-brand-medium border border-white/10 rounded-sm hover:border-brand-gold/20 transition-colors">
              <div className="bg-brand-light p-2.5 rounded-sm text-brand-gold w-fit mb-4">
                <Workflow className="h-5 w-5" />
              </div>
              <h4 className="font-display text-sm font-bold uppercase text-slate-100 tracking-wider mb-2">Technological Levers</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                We integrate state-of-the-art regional databases and programmatic real estate scrapers to identify properties before they hit normal broker loops.
              </p>
            </div>

            <div className="p-6 bg-brand-medium border border-white/10 rounded-sm hover:border-brand-gold/20 transition-colors">
              <div className="bg-brand-light p-2.5 rounded-sm text-brand-gold w-fit mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className="font-display text-sm font-bold uppercase text-slate-100 tracking-wider mb-2">Pre-Audit Mitigations</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Contracts are prepared defensively to minimize cost escalations and hold times, protecting the capital stack in any macroeconomic scenario.
              </p>
            </div>

            <div className="p-6 bg-brand-medium border border-white/10 rounded-sm hover:border-brand-gold/20 transition-colors">
              <div className="bg-brand-light p-2.5 rounded-sm text-brand-gold w-fit mb-4">
                <Activity className="h-5 w-5" />
              </div>
              <h4 className="font-display text-sm font-bold uppercase text-slate-100 tracking-wider mb-2">Frictionless Auditable Reporting</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                All capital partners can monitor portfolio operations instantly. We maintain a clear operational ledger with absolute transparency.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* 3. IMAGERY AND LEADERSHIP SECTION */}
      <section className="py-20 bg-brand-medium border-t border-white/10 text-white" id="leadership-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Professional Workspace Image */}
            <div className="lg:col-span-5">
              <div className="relative border-4 border-white/10 rounded-sm overflow-hidden shadow-2xl">
                <img 
                  src={IMAGE_PATHS.executiveWorkspace} 
                  alt="Hershtik Capital Prime Office Interior" 
                  className="w-full h-full object-cover aspect-[4/3] grayscale-[20%] brightness-[90%]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-dark/20" />
              </div>
              <div className="mt-4 flex items-center space-x-2 text-[10px] font-mono tracking-wider text-slate-500 uppercase">
                <span>Hershtik Capital Core Underwriting Desk</span>
              </div>
            </div>

            {/* Right: Leadership Profile */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs text-brand-gold font-bold uppercase tracking-[0.2em] block">
                Executive Leadership
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                MEET THE FOUNDER
              </h2>
              <div className="h-1 w-16 bg-brand-gold rounded-sm" />
              
              <div className="space-y-4 text-slate-300">
                <div>
                  <h3 className="font-display text-xl font-bold uppercase text-white">Kobi Hershtik</h3>
                  <span className="font-mono text-[10px] font-bold text-brand-gold uppercase tracking-widest">Founder & Managing Director</span>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  Kobi Hershtik is an entrepreneur, operational systems designer, and senior real estate investor. He founded Hershtik Capital under a singular core thesis: <strong>real estate acquisition should be driven strictly by logical models, precise logistics, and repeatable data constructs.</strong> 
                </p>

                <p className="text-xs sm:text-sm leading-relaxed text-slate-400">
                  With a extensive background in technology platforms, operational management systems, and financial underwriting, Kobi oversees the firm’s investment framework, proprietary scraping integrations, and strategic builder alliances. His focus keeps our operating overhead exceptionally lean while safeguarding investor capital during changing economic cycles.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <div className="bg-brand-dark border border-white/10 p-4 rounded-sm flex items-center space-x-3 sm:w-1/2">
                    <CheckCircle className="h-5 w-5 text-brand-gold shrink-0" />
                    <div>
                      <span className="block text-[9px] font-mono uppercase text-slate-500">Core Directives</span>
                      <span className="text-slate-200 text-xs font-semibold uppercase tracking-wide">Dynamic Margin Safety</span>
                    </div>
                  </div>
                  <div className="bg-brand-dark border border-white/10 p-4 rounded-sm flex items-center space-x-3 sm:w-1/2">
                    <CheckCircle className="h-5 w-5 text-brand-gold shrink-0" />
                    <div>
                      <span className="block text-[9px] font-mono uppercase text-slate-500">Direct Contact</span>
                      <a href="mailto:kobi@hershtikcapital.com" className="text-brand-gold text-xs font-bold font-mono hover:underline">
                        kobi@hershtikcapital.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => setActiveTab('contact')}
                    className="px-6 py-3 bg-brand-gold hover:bg-brand-gold-hover text-slate-950 text-xs font-bold uppercase tracking-widest rounded-sm inline-flex items-center space-x-2 shadow-lg cursor-pointer transition-all"
                  >
                    <span>Connect Privately</span>
                    <ArrowRight className="h-4 w-4 stroke-[2.5] text-slate-950" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
