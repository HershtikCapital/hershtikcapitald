import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { Menu, X, ArrowRight, Shield } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: 'Overview' },
    { id: 'strategy', label: 'Investment Strategy' },
    { id: 'about', label: 'Operational Philosophy' },
    { id: 'contact', label: 'Investor Relations' },
  ];

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur-md border-b border-white/10 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group"
            id="brand-logo"
          >
            <BrandLogo className="h-12 w-12 group-hover:scale-105 transition-transform" />
            <div>
              <span className="font-display text-xl font-extrabold tracking-wider text-slate-100 uppercase sm:block">
                HERSHTIK <span className="text-brand-gold font-semibold">CAPITAL</span>
              </span>
              <div className="flex items-center space-x-1">
                <Shield className="h-3 w-3 text-brand-gold/80 fill-brand-gold/10" />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                  Operational Excellence
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`font-sans text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-200 relative py-2 ${
                  activeTab === item.id 
                    ? 'text-brand-gold font-bold' 
                    : 'text-slate-300 hover:text-brand-gold'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <button
              id="header-schedule-cta"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center px-6 py-3 bg-brand-gold hover:bg-brand-gold-hover text-slate-950 font-sans text-xs font-bold uppercase tracking-wider rounded-sm shadow-lg transition-all duration-150 active:translate-y-px hover:shadow-brand-gold/15"
            >
              <span>Investor Portal</span>
              <ArrowRight className="ml-2 h-4 w-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-sm text-slate-400 hover:text-white hover:bg-brand-medium transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-t border-white/10 animate-in fade-in slide-in-from-top-4 duration-200" id="mobile-menu">
          <div className="px-2 pt-3 pb-6 space-y-2 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm transition-all ${
                  activeTab === item.id
                    ? 'bg-brand-gold/10 text-brand-gold border-l-4 border-brand-gold'
                    : 'text-slate-300 hover:bg-brand-medium hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 px-4">
              <button
                id="mobile-schedule-cta"
                onClick={() => handleNavClick('contact')}
                className="w-full inline-flex items-center justify-center px-4 py-3 bg-brand-gold text-slate-950 font-semibold uppercase tracking-wider text-xs rounded-sm shadow-md"
              >
                <span>Investor Portal</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
