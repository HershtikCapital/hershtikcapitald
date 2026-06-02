import React, { useState } from 'react';
import { ActiveTab } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import StrategyView from './components/StrategyView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import { Landmark, Shield, Mail, Calendar, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show "Back to Top" button
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView setActiveTab={setActiveTab} />;
      case 'strategy':
        return <StrategyView setActiveTab={setActiveTab} />;
      case 'about':
        return <AboutView setActiveTab={setActiveTab} />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-dark text-white selection:bg-brand-gold/25 selection:text-brand-gold" id="hershtik-capital-app">
      
      {/* Top Banner indicating Accredited Status / Compliance */}
      <div className="bg-slate-950 text-slate-400 text-[10px] uppercase font-mono tracking-widest text-center py-2.5 px-4 border-b border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2 relative z-50">
        <div className="flex items-center space-x-1">
          <Shield className="h-3 w-3 text-brand-gold animate-pulse" />
          <span className="text-slate-300 font-semibold font-sans">Regulated LP Private Placement Portal</span>
        </div>
        <span className="hidden sm:inline text-slate-800">|</span>
        <div className="flex items-center space-x-2">
          <span>SEC Regulation D Rule 506(c) Certified</span>
          <span className="text-brand-gold font-bold">&bull; COMPLIANT</span>
        </div>
      </div>

      {/* Corporate Premium Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Orchestration Canvas with AnimatePresence */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Action/Utility Triggers */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-brand-medium border border-white/10 text-brand-gold hover:text-slate-950 hover:bg-brand-gold rounded-sm shadow-2xl z-40 transition-all hover:scale-105 active:translate-y-0.5 animate-in fade-in duration-200"
          id="back-to-top-floating-btn"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5 stroke-[2.5]" />
        </button>
      )}

      {/* Corporate Institutional Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
