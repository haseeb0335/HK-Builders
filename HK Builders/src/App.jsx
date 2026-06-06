import React, { useState } from 'react';
import { 
  Building2, 
  Home, 
  Wrench, 
  Briefcase, 
  Compass, 
  Paintbrush, 
  Award, 
  ShieldCheck, 
  Users, 
  Layers, 
  Clock, 
  ChevronRight, 
  PhoneCall,
  Menu,
  X,
  CheckCircle2,
  Star
} from 'lucide-react';

// Sample dataset for functional project filters
const ALL_PROJECTS = [
  { id: 1, name: 'Modern Family Villa', category: 'Residential', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Downtown Office Tower', category: 'Commercial', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Luxury Apartment Complex', category: 'Residential', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Retail Center Revamp', category: 'Renovation', img: 'https://images.unsplash.com/photo-1555637138-afc874e7320e?auto=format&fit=crop&w=600&q=80' },
  { id: 5, name: 'Suburban Smart Estate', category: 'Residential', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80' },
  { id: 6, name: 'Metropolitan Tech Hub', category: 'Commercial', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80' },
];

export default function App() {
  // Navigation & Menu States
  const [activeTab, setActiveTab] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Interactive Project Filter State
  const [projectFilter, setProjectFilter] = useState('All');

  // Contact Quote Modal State
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const handleNavClick = (tabName, e) => {
    if (e) e.preventDefault();
    setActiveTab(tabName);
    setMobileMenuOpen(false);
    
    // Smooth scroll to view segment target
    const targetElement = document.getElementById(tabName.toLowerCase().replace(' ', '-'));
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    setTimeout(() => {
      setIsQuoteModalOpen(false);
      setQuoteSubmitted(false);
    }, 2200);
  };

  // Filter project arrays dynamically
  const filteredProjects = projectFilter === 'All' 
    ? ALL_PROJECTS 
    : ALL_PROJECTS.filter(p => p.category === projectFilter);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      
      {/* FREE QUOTE SYSTEM MODAL */}
      {isQuoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-xl p-6 relative shadow-2xl">
            <button 
              onClick={() => setIsQuoteModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {quoteSubmitted ? (
              <div className="py-10 text-center space-y-3 animate-fade-in">
                <CheckCircle2 className="w-12 h-12 text-amber-500 mx-auto animate-bounce" />
                <h3 className="text-xl font-bold text-white">Quote Request Received!</h3>
                <p className="text-sm text-slate-400">Our engineering estimator team will reach out within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-4 text-left">
                <div>
                  <h3 className="text-xl font-bold text-white">Request a Free Estimate</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Let's talk specs and construct your vision structural plan.</p>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Full Name</label>
                    <input type="text" required className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Email Address</label>
                    <input type="email" required className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-white focus:outline-none focus:border-amber-500" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Project Category</label>
                    <select className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-300 focus:outline-none focus:border-amber-500">
                      <option>Residential Construction</option>
                      <option>Commercial Development</option>
                      <option>High-End Structural Renovation</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 py-3 rounded font-bold transition-all text-sm mt-2">
                  Submit Estimation Plan
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* HEADER NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" onClick={(e) => handleNavClick('Home', e)} className="flex items-center gap-2 group">
            <span className="text-2xl font-black tracking-tight text-white transition-transform duration-300 group-hover:scale-[1.02]">
              <span className="text-amber-500">HK</span> Builders
            </span>
          </a>

          {/* Functional Nav Tabs */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-bold">
            {['Home', 'About Us', 'Services', 'Projects'].map((tab) => (
              <a 
                key={tab}
                href={`#${tab.toLowerCase().replace(' ', '-')}`}
                onClick={(e) => handleNavClick(tab, e)}
                className={`transition-colors relative py-2 ${activeTab === tab ? 'text-amber-400' : 'text-slate-300 hover:text-amber-400'}`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-500 animate-fade-in" />
                )}
              </a>
            ))}
          </nav>

          {/* Primary CTA */}
          <div className="hidden md:flex items-center">
            <button 
              onClick={() => setIsQuoteModalOpen(true)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-amber-500/10"
            >
              Get a Free Quote
            </button>
          </div>

          {/* Mobile Menu Open Trigger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-slate-300 hover:text-white p-2">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown Link Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950 border-b border-slate-800 p-4 space-y-2 flex flex-col text-left font-bold text-sm tracking-wide animate-fade-in">
            {['Home', 'About Us', 'Services', 'Projects'].map((tab) => (
              <a 
                key={tab}
                href={`#${tab.toLowerCase().replace(' ', '-')}`}
                onClick={(e) => handleNavClick(tab, e)}
                className={`p-2.5 rounded transition-colors ${activeTab === tab ? 'bg-slate-900 text-amber-400' : 'text-slate-300 hover:bg-slate-900/50'}`}
              >
                {tab}
              </a>
            ))}
            <button 
              onClick={() => { setMobileMenuOpen(false); setIsQuoteModalOpen(true); }}
              className="w-full text-center bg-amber-500 text-slate-950 py-3 rounded font-bold text-xs uppercase tracking-wider mt-2"
            >
              Get a Free Quote
            </button>
          </div>
        )}
      </header>

      {/* HERO HERO CONTAINER */}
      <section id="home" className="relative h-[700px] lg:h-[760px] flex items-center bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 text-left">
          <div className="max-w-2xl space-y-5">
            <span className="text-amber-500 font-extrabold uppercase tracking-widest text-xs bg-amber-500/10 px-3 py-1.5 rounded border border-amber-500/20">
              Premium Civil Engineering Works
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none">
              Building Strong <br />
              <span className="text-slate-400 font-light">Foundations for the Future</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Trusted industrial, residential & commercial architectural construction experts delivering elite quality blueprint metrics safely.
            </p>
            
            <div className="pt-2 flex flex-wrap gap-4">
              <button 
                onClick={() => setIsQuoteModalOpen(true)}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-6 py-3.5 rounded font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-amber-500/20"
              >
                Get a Free Quote
              </button>
              <a 
                href="#projects"
                onClick={(e) => handleNavClick('Projects', e)}
                className="border border-slate-700 hover:border-slate-500 text-white px-6 py-3.5 rounded font-bold text-xs uppercase tracking-wider bg-slate-900/40 backdrop-blur-xs transition-colors flex items-center justify-center"
              >
                View Our Portfolio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE SERVICES CORE DISPLAY */}
      <section id="services" className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-slate-950 p-8 rounded-xl border border-slate-800 shadow-2xl text-left space-y-8">
          <div>
            <span className="text-amber-500 text-xs font-black uppercase tracking-widest block mb-1">Our Capabilities</span>
            <h2 className="text-2xl font-black text-white tracking-tight">Professional Services Portfolio</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800/80 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-slate-800 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Residential Construction</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Custom modern villa builds blueprints executed flawlessly with luxury framing metrics.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800/80 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-slate-800 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Commercial Buildings</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Office spaces, retail strips, and structural corporate plazas optimized for scale layout.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800/80 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-slate-800 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Renovation & Remodeling</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">High-end structural conversion renovations, expansion setups, and retrofitting updates.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800/80 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-slate-800 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Project Management</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">End-to-end timeline tracking oversight, subcontractor allocation, and vendor processing pipeline.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800/80 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-slate-800 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Structural Engineering</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Stress tolerance analytics calculations, deep foundation configuration setups, and safely verification.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/50 p-6 rounded-lg border border-slate-800/80 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded bg-slate-800 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Paintbrush className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Interior Architecture</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Deluxe finish operations including architectural wood modeling, partition mapping, and premium trim overlays.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT US SEGMENT (Light Contrast Strip Matrix) */}
      <section id="about-us" className="bg-slate-100 text-slate-950 py-20 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-3 bg-amber-500/10 rounded-xl transform translate-x-2.5 translate-y-2.5"></div>
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80" 
                alt="HK Builders On-Site Estimation Workflow" 
                className="relative rounded-xl shadow-2xl object-cover w-full h-[420px]"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-amber-600 text-xs font-black uppercase tracking-widest block mb-1">Corporate Profile</span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                  About HK Builders
                </h2>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                For over a decade, HK Builders has redefined the parameters of industrial design construction. We merge meticulous pre-construction analysis with high-caliber material handling pipelines to safely complete projects on schedule.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-slate-200/80 shadow-xs">
                  <div className="p-2 bg-amber-100 text-amber-600 rounded-full"><Award className="w-4 h-4" /></div>
                  <span className="font-bold text-xs text-slate-800 uppercase tracking-wider">10+ Years Excellence</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-slate-200/80 shadow-xs">
                  <div className="p-2 bg-amber-100 text-amber-600 rounded-full"><ShieldCheck className="w-4 h-4" /></div>
                  <span className="font-bold text-xs text-slate-800 uppercase tracking-wider">Fully Certified & Insured</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-slate-200/80 shadow-xs">
                  <div className="p-2 bg-amber-100 text-amber-600 rounded-full"><Users className="w-4 h-4" /></div>
                  <span className="font-bold text-xs text-slate-800 uppercase tracking-wider">Elite Engineering Fleet</span>
                </div>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border border-slate-200/80 shadow-xs">
                  <div className="p-2 bg-amber-100 text-amber-600 rounded-full"><Layers className="w-4 h-4" /></div>
                  <span className="font-bold text-xs text-slate-800 uppercase tracking-wider">Premium Grade Sourcing</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FILTERABLE INTERACTIVE PROJECTS GRID */}
      <section id="projects" className="py-24 bg-slate-900/40 border-t border-slate-800 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Section Heading & Filter Tabs Container */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <span className="text-amber-500 text-xs font-black uppercase tracking-widest block mb-1">Our Showcase</span>
              <h2 className="text-3xl font-black text-white tracking-tight">Recent Projects</h2>
            </div>
            
            {/* Functional Categories Filters */}
            <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
              {['All', 'Residential', 'Commercial', 'Renovation'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`text-xs font-bold px-4 py-2 rounded transition-all cursor-pointer ${projectFilter === cat ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group relative overflow-hidden rounded-xl bg-slate-950 border border-slate-800 shadow-lg aspect-[4/3] animate-fade-in">
                <img 
                  src={project.img} 
                  alt={project.name} 
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-5">
                  <span className="text-[10px] uppercase tracking-widest text-amber-400 font-extrabold">{project.category}</span>
                  <h3 className="font-bold text-white text-lg tracking-wide mt-0.5">{project.name}</h3>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12 text-slate-500 text-sm font-medium">
              No matching architectural builds cataloged at this time.
            </div>
          )}
        </div>
      </section>

      {/* FOOTER CALL TO ACTION STRIP */}
      <footer className="bg-slate-950 border-t border-slate-800 text-left py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-lg font-black text-white"><span className="text-amber-500">HK</span> Builders</h4>
            <p className="text-xs text-slate-400 max-w-sm">Delivering robust corporate blueprints and heavy structural framework solutions with safety guarantees storewide.</p>
          </div>
          <button 
            onClick={() => setIsQuoteModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3 rounded text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
          >
            <PhoneCall className="w-3.5 h-3.5" /> Launch Estimate Engine
          </button>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900 mt-8 pt-6 text-center sm:text-left">
          <p className="text-[11px] text-slate-500 font-bold">© 2026 HK Builders Construction Networks. All rights engineered securely.</p>
        </div>
      </footer>

    </div>
  );
}