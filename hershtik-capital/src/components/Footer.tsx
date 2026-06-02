import React from 'react';
import { ActiveTab } from '../types';
import { Mail, Phone, Shield, ArrowUpRight, Scale } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-slate-400 border-t border-white/10" id="global-footer">
      
      {/* Prime Corporate Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-b border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Logo & Corporate Intro */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-4">
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-3 cursor-pointer group w-fit"
            >
              <BrandLogo className="h-10 w-10 group-hover:scale-105 transition-transform" />
              <span className="font-display text-lg font-bold tracking-wider text-white uppercase">
                HERSHTIK <span className="text-brand-gold font-semibold">CAPITAL</span>
              </span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Hershtik Capital is a private real estate investment and development firm specializing in institutional-grade acquisition and optimization of upscale single-family residential portfolios across high-growth southern US markets.
            </p>
            <div className="pt-2 flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-xs text-brand-gold font-semibold uppercase tracking-wider">
                <Shield className="h-3.5 w-3.5 fill-brand-gold/10" />
                <span>SECURED CORE PLATFORM</span>
              </div>
            </div>
          </div>

          {/* Quick Navigate Links */}
          <div className="lg:col-span-6 xl:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-slate-200 border-b border-white/5 pb-2">
              Portfolio Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button 
                  onClick={() => handleNavClick('home')} 
                  className="hover:text-brand-gold transition-colors flex items-center group text-left"
                >
                  <span>Corporate Overview</span>
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('strategy')} 
                  className="hover:text-brand-gold transition-colors flex items-center group text-left"
                >
                  <span>Investment Strategy & Markets</span>
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-brand-gold" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('about')} 
                  className="hover:text-brand-gold transition-colors flex items-center group text-left"
                >
                  <span>About & Operational Philosophy</span>
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('contact')} 
                  className="hover:text-brand-gold transition-colors flex items-center group text-left"
                >
                  <span>Investor Relations Portal</span>
                  <ArrowUpRight className="ml-1 h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-6 xl:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-slate-200 border-b border-white/5 pb-2">
              Headquarters & Core Access
            </h4>
            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="flex items-start space-x-3">
                <Mail className="h-4.5 w-4.5 text-brand-gold mt-0.5 shrink-0" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-mono tracking-wider">Primary Inquiries</span>
                  <a href="mailto:kobi@hershtikcapital.com" className="text-slate-100 hover:text-brand-gold font-bold tracking-wide transition-colors">
                    kobi@hershtikcapital.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-4.5 w-4.5 text-brand-gold mt-0.5 shrink-0" />
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-mono tracking-wider">Corporate Line</span>
                  <span className="text-slate-200 font-bold tracking-wide font-mono">+1 (615) 345-0922</span>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-[10px] font-mono tracking-wider uppercase text-slate-400 mt-2 bg-brand-medium px-2.5 py-1.5 w-fit rounded-sm border border-white/5">
                <Scale className="h-3.5 w-3.5 text-brand-gold" />
                <span>Accredited General Partnership Structure</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Disclaimers & Legal Copy */}
      <div className="bg-slate-950/40 py-8 text-slate-500 text-[10px] leading-relaxed">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="border-l-2 border-brand-gold/40 pl-3">
            <span className="block text-slate-400 font-semibold uppercase tracking-wider mb-1">
              IMPORTANT INVESTMENT RISK DISCLAIMER
            </span>
            <p className="text-slate-400">
              Past performance is no guarantee of future results. Real estate investments involve a high degree of risk, including the loss of principal. Securities offered by Hershtik Capital or its affiliates under Regulation D (Rule 506(c) or Rule 506(b)) are available exclusively to accredited investors. No public offer of securities is being made. Property valuations, target IRRs, project yields, and historical exit performance are forward-looking statements based on current underwriting hypotheses and internal research, which may fluctuate due to shifting macroeconomic conditions, interest rate environments, construction cycles, and asset-level execution variables. Investors should perform independent due diligence before making capital allocations.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-white/5 text-slate-500">
            <p className="text-center sm:text-left text-slate-400">
              &copy; {currentYear} Hershtik Capital LLC. All Rights Reserved. Powered by Systemic Operational Excellence.
            </p>
            <div className="flex space-x-4 mt-2 sm:mt-0 text-[9px] uppercase tracking-widest font-semibold text-slate-400">
              <a href="#privacy" className="hover:text-slate-200">Privacy Policy</a>
              <span>&bull;</span>
              <a href="#terms" className="hover:text-slate-200">Terms of Use</a>
              <span>&bull;</span>
              <a href="#sec" className="hover:text-slate-200 font-mono text-brand-gold">SEC Form D compliance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
