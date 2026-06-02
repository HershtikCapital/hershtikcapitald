import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ActiveTab, ProjectAsset } from '../types';
import { REAL_ESTATE_ASSETS, IMAGE_PATHS } from '../data';
import { 
  Plus, 
  MapPin, 
  TrendingUp, 
  Users, 
  Briefcase, 
  ExternalLink, 
  BedDouble, 
  Bath, 
  Maximize2,
  Lock,
  BadgeAlert,
  ArrowRight
} from 'lucide-react';

interface StrategyViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function StrategyView({ setActiveTab }: StrategyViewProps) {
  const [filterType, setFilterType] = useState<'all' | 'growth' | 'cashflow'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active-development' | 'stabilized-asset'>('all');
  const [filterMarket, setFilterMarket] = useState<'all' | 'nashville' | 'dfw'>('all');

  const filteredAssets = REAL_ESTATE_ASSETS.filter(asset => {
    const typeMatch = filterType === 'all' || asset.type === filterType;
    const statusMatch = filterStatus === 'all' || asset.status === filterStatus;
    const marketMatch = filterMarket === 'all' || asset.market === filterMarket;
    return typeMatch && statusMatch && marketMatch;
  });

  return (
    <div id="strategy-view-container" className="bg-brand-dark min-h-screen text-slate-150">
      
      {/* 1. SECTION HEADER (HERO STYLE) */}
      <section className="bg-brand-dark text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="font-mono text-[10px] sm:text-xs font-bold text-brand-gold uppercase tracking-[0.25em] block">
            Target Market Intelligence
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white animate-fade-in">
            Systematic Allocation & Target Markets
          </h1>
          <div className="h-1 w-20 bg-brand-gold mx-auto rounded-sm my-4" />
          <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
            We operate with deep regional expertise in high-yield southern single-family housing corridors. Our underwriting standards isolate high job growth and strong economic fundamentals.
          </p>
        </div>
      </section>


      {/* 2. OUR VALUE PROPOSITION BANNER */}
      <section className="bg-brand-medium text-white py-12 px-4 sm:px-6 lg:px-8 relative border-b border-white/5" id="value-proposition-section">
        <div className="absolute inset-0 bg-[radial-gradient(#172a45_1px,transparent_1px)] [background-size:16px_16px] opacity-35" />
        
        <div className="max-w-4xl mx-auto relative z-10 border-l-4 border-brand-gold bg-brand-dark/95 p-8 sm:p-12 shadow-2xl backdrop-blur-sm border border-white/10 border-l-brand-gold">
          <span className="font-mono text-[10px] uppercase text-brand-gold tracking-wider block mb-2">Core Value Proposition</span>
          <p className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-100 italic leading-snug">
            &ldquo;We decode and manage the complexity, so our partners enjoy the rewards of a highly optimized portfolio.&rdquo;
          </p>
          <div className="mt-4 flex items-center space-x-2 text-slate-400 font-mono text-[10px] uppercase tracking-widest">
            <span>&mdash; Hershtik Capital General Partner underwriting philosophy</span>
          </div>
        </div>
      </section>


      {/* 3. PRIME TARGET REGIONS (NASHVILLE & DFW) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="target-markets-deep-dive">
        
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-widest block">Operational Footprints</span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white uppercase">
            Markets Chosen For Economic Strength
          </h2>
          <p className="text-slate-350 text-xs sm:text-sm">
            We focus exclusively on two powerhouse metro areas with robust labor force trends, friendly regulation, and steady single-family housing demand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Market 1: Nashville, TN */}
          <div className="bg-brand-medium border border-white/10 shadow-xl rounded-sm overflow-hidden flex flex-col justify-between hover:border-brand-gold/30 transition-all">
            <div>
              <div className="relative h-64 bg-slate-800">
                <img 
                  src={IMAGE_PATHS.nashvilleResidence} 
                  alt="Nashville TN Luxury Residential Property" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent z-1" />
                <div className="absolute bottom-6 left-6 text-white z-10">
                  <span className="bg-brand-gold text-slate-950 px-2.5 py-1 text-[10px] font-mono uppercase font-bold tracking-widest rounded-sm">Tennessee Corridor</span>
                  <h3 className="font-display text-2xl font-black uppercase text-white mt-2 tracking-tight">Nashville Metro (TN)</h3>
                </div>
              </div>

              <div className="p-8 space-y-4">
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Nashville is not only a cultural hub but a diversified economic driver fueled by rapid expansion in healthcare admin, technology, and manufacturing. High-income families continue to flow into top-tier school districts such as Williamson and Davidson Counties, causing significant long-term single-family residential structural shortfalls.
                </p>

                <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 text-center bg-brand-dark/40 rounded-sm">
                  <div>
                    <span className="block text-brand-gold font-display text-lg font-extrabold">+11.4%</span>
                    <span className="block text-[9px] uppercase font-mono tracking-wider text-slate-400">GDP Growth Rate</span>
                  </div>
                  <div>
                    <span className="block text-slate-100 font-display text-lg font-extrabold">95k+</span>
                    <span className="block text-[9px] uppercase font-mono tracking-wider text-slate-400">Annual Job Growth</span>
                  </div>
                  <div>
                    <span className="block text-slate-100 font-display text-lg font-extrabold">Post-Grad</span>
                    <span className="block text-[9px] uppercase font-mono tracking-wider text-slate-400">Demographics Type</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-brand-light/35 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs uppercase font-mono font-bold text-slate-400 tracking-wider">Active regional allocation</span>
              <span className="text-xs font-bold text-brand-gold font-mono">48% of Assets</span>
            </div>
          </div>

          {/* Market 2: Dallas-Fort Worth, TX */}
          <div className="bg-brand-medium border border-white/10 shadow-xl rounded-sm overflow-hidden flex flex-col justify-between hover:border-brand-gold/30 transition-all">
            <div>
              <div className="relative h-64 bg-slate-800">
                <img 
                  src={IMAGE_PATHS.dallasResidence} 
                  alt="Dallas DFW Luxury Residential Property" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent z-1" />
                <div className="absolute bottom-6 left-6 text-white z-10">
                  <span className="bg-brand-gold text-slate-950 px-2.5 py-1 text-[10px] font-mono uppercase font-bold tracking-widest rounded-sm">Texas Powerhouse</span>
                  <h3 className="font-display text-2xl font-black uppercase text-white mt-2 tracking-tight">Dallas-Fort Worth Metro (DFW)</h3>
                </div>
              </div>

              <div className="p-8 space-y-4">
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Dallas-Fort Worth represents the premier corporate relocation epicenter in the United States. With low corporate regulations and zero personal state income tax, over 25 Fortune 500 corporations maintain global headquarters here. This sustained inflow of elite working professionals stimulates powerful occupancy rates and consistent rent growth.
                </p>

                <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 text-center bg-brand-dark/40 rounded-sm">
                  <div>
                    <span className="block text-brand-gold font-display text-lg font-extrabold">12.5%</span>
                    <span className="block text-[9px] uppercase font-mono tracking-wider text-slate-400">Population Influx</span>
                  </div>
                  <div>
                    <span className="block text-slate-100 font-display text-lg font-extrabold">34</span>
                    <span className="block text-[9px] uppercase font-mono tracking-wider text-slate-400">Fortune 500 HQ</span>
                  </div>
                  <div>
                    <span className="block text-slate-100 font-display text-lg font-extrabold">A+ Stable</span>
                    <span className="block text-[9px] uppercase font-mono tracking-wider text-slate-400">Credit Cohorts</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-brand-light/35 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs uppercase font-mono font-bold text-slate-400 tracking-wider">Active regional allocation</span>
              <span className="text-xs font-bold text-brand-gold font-mono">52% of Assets</span>
            </div>
          </div>

        </div>
      </section>


      {/* 4. REAL ESTATE PORTFOLIO GALLERY */}
      <section className="py-20 bg-brand-dark border-t border-white/10 px-4 sm:px-6 lg:px-8" id="portfolio-project-gallery">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Track Record Validity</span>
              <h2 className="font-display text-3xl font-extrabold text-slate-100 uppercase tracking-tight">
                Active Projects & Stabilized Assets
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">
                Explore actual and pipeline Single-Family housing assets undergoing development or producing resilient rental yields.
              </p>
            </div>

            {/* Strategy Filters Panel */}
            <div className="flex flex-wrap gap-4 text-xs">
              
              {/* Type Category */}
              <div className="flex bg-brand-medium p-1 rounded-sm border border-white/10">
                <button 
                  onClick={() => setFilterType('all')} 
                  className={`px-3.5 py-2.5 uppercase font-mono tracking-wider text-[10px] rounded-sm transition-all focus:outline-none cursor-pointer ${filterType === 'all' ? 'bg-brand-gold text-slate-950 font-bold' : 'text-slate-300 hover:text-white'}`}
                >All Portfolios</button>
                <button 
                  onClick={() => setFilterType('growth')} 
                  className={`px-3.5 py-2.5 uppercase font-mono tracking-wider text-[10px] rounded-sm transition-all focus:outline-none cursor-pointer ${filterType === 'growth' ? 'bg-brand-gold text-slate-950 font-bold' : 'text-slate-300 hover:text-white'}`}
                >Development</button>
                <button 
                  onClick={() => setFilterType('cashflow')} 
                  className={`px-3.5 py-2.5 uppercase font-mono tracking-wider text-[10px] rounded-sm transition-all focus:outline-none cursor-pointer ${filterType === 'cashflow' ? 'bg-brand-gold text-slate-950 font-bold' : 'text-slate-300 hover:text-white'}`}
                >Cash Rentals</button>
              </div>

              {/* Status Filter */}
              <div className="flex bg-brand-medium p-1 rounded-sm border border-white/10">
                <button 
                  onClick={() => setFilterStatus('all')} 
                  className={`px-3.5 py-2.5 uppercase font-mono tracking-wider text-[10px] rounded-sm transition-all focus:outline-none cursor-pointer ${filterStatus === 'all' ? 'bg-brand-gold text-slate-950 font-bold' : 'text-slate-300 hover:text-white'}`}
                >All Stages</button>
                <button 
                  onClick={() => setFilterStatus('active-development')} 
                  className={`px-3.5 py-2.5 uppercase font-mono tracking-wider text-[10px] rounded-sm transition-all focus:outline-none cursor-pointer ${filterStatus === 'active-development' ? 'bg-brand-gold text-slate-950 font-bold' : 'text-slate-300 hover:text-white'}`}
                >Development</button>
                <button 
                  onClick={() => setFilterStatus('stabilized-asset')} 
                  className={`px-3.5 py-2.5 uppercase font-mono tracking-wider text-[10px] rounded-sm transition-all focus:outline-none cursor-pointer ${filterStatus === 'stabilized-asset' ? 'bg-brand-gold text-slate-950 font-bold' : 'text-slate-300 hover:text-white'}`}
                >Stabilized</button>
              </div>

            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredAssets.length > 0 ? (
              filteredAssets.map((asset) => (
                <div 
                  key={asset.id} 
                  id={`project-card-${asset.id}`}
                  className="bg-brand-medium border border-white/10 shadow-xl rounded-sm overflow-hidden flex flex-col hover:border-brand-gold/30 transition-all project-card hover:translate-y-[-2px]"
                >
                  {/* Card Media */}
                  <div className="relative h-60 bg-slate-900">
                    <img 
                      src={asset.imageUrl} 
                      alt={asset.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-transparent to-transparent z-1" />
                    
                    {/* Upper Badges */}
                    <div className="absolute top-4 left-4 flex gap-1.5 z-10 text-[9px] font-mono uppercase font-bold tracking-wider">
                      <span className={`px-2.5 py-1 rounded-sm ${asset.type === 'growth' ? 'bg-brand-dark text-brand-gold border border-brand-gold/20' : 'bg-brand-dark text-teal-400 border border-teal-500/20'}`}>
                        {asset.type === 'growth' ? 'Capital Growth' : 'Cash Flow Rental'}
                      </span>
                      <span className="px-2.5 py-1 bg-slate-950 text-white border border-white/10 rounded-sm">
                        {asset.market === 'nashville' ? 'Nashville, TN' : 'Dallas-Fort Worth, TX'}
                      </span>
                    </div>

                    {/* Lower Status Badge */}
                    <div className="absolute bottom-4 left-4 z-10 flex items-center space-x-1.5">
                      <span className={`block h-2.5 w-2.5 rounded-full ${asset.status === 'active-development' ? 'bg-brand-gold animate-pulse' : 'bg-teal-400'}`} />
                      <span className="text-[10px] font-mono uppercase text-slate-100 font-bold tracking-widest">
                        {asset.status === 'active-development' ? 'Active Project' : 'Stabilized Asset'}
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase text-slate-100 tracking-tight">
                        {asset.title}
                      </h3>
                      <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                        {asset.description}
                      </p>
                    </div>

                    {/* Metadata Row */}
                    <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/10 text-xs sm:text-xs">
                      <div className="flex items-center space-x-1.5 text-slate-300">
                        <BedDouble className="h-4.5 w-4.5 text-brand-gold/80" />
                        <span>{asset.bedrooms} Beds</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-300">
                        <Bath className="h-4.5 w-4.5 text-brand-gold/80" />
                        <span>{asset.bathrooms} Baths</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-300">
                        <Maximize2 className="h-4.5 w-4.5 text-brand-gold/80" />
                        <span>{asset.squareFeet} SqFt</span>
                      </div>
                    </div>

                    {/* Core Numbers */}
                    <div className="flex items-center justify-between text-xs sm:text-xs pt-2">
                      <div>
                        <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-500">Total Capital Cost</span>
                        <span className="font-semibold text-slate-100 text-sm">{asset.purchaseEstimate}</span>
                      </div>
                      {asset.occupancyRate && (
                        <div>
                          <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-500">Occupancy</span>
                          <span className="font-semibold text-teal-400 text-sm text-right block">{asset.occupancyRate}</span>
                        </div>
                      )}
                      <div>
                        <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-500">Projected Returns</span>
                        <span className="font-semibold text-brand-gold text-sm text-right block">{asset.projectedReturn}</span>
                      </div>
                    </div>

                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-16 bg-brand-medium border border-dashed border-white/10">
                <BadgeAlert className="h-10 w-10 text-brand-gold mx-auto mb-4" />
                <p className="text-slate-300 font-sans text-sm font-semibold uppercase tracking-wider">No Properties Matching Selected Filters</p>
                <button 
                  onClick={() => { setFilterType('all'); setFilterStatus('all'); setFilterMarket('all'); }} 
                  className="mt-4 px-4 py-2.5 bg-brand-gold text-slate-950 rounded-sm text-xs font-bold uppercase tracking-wider"
                >Clear Filters</button>
              </div>
            )}
          </div>

          <div className="mt-16 bg-brand-medium text-white p-8 sm:p-12 border border-white/10 rounded-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-light rounded-full blur-3xl opacity-40 translate-x-24 translate-y-[-24]" />
            <div className="relative z-10 max-w-3xl">
              <div className="flex items-center space-x-2 text-brand-gold font-mono text-xs uppercase tracking-wider mb-4">
                <Lock className="h-4 w-4" />
                <span>Accredited General Offering</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight mb-4">
                Access Real Estate Placement Memorandums
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                Under Regulation D Rules 506(c), detailed underwriting files, independent engineering reports, financial spreadsheets, LLC operating agreements, and complete historical audit logs are available directly to accredited entities on request.
              </p>
              <button
                onClick={() => setActiveTab('contact')}
                className="px-6 py-3 bg-brand-gold hover:bg-brand-gold-hover text-slate-950 text-xs font-bold uppercase tracking-widest rounded-sm flex items-center space-x-2 cursor-pointer transition-all"
              >
                <span>Request Capital Packet</span>
                <ArrowRight className="h-4.5 w-4.5 hover:translate-x-1 transition-transform text-slate-950" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
