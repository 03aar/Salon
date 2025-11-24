import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-salon-black text-white flex flex-col font-sans selection:bg-salon-gold selection:text-black">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled ? 'bg-salon-black/95 backdrop-blur-sm border-white/5 py-4' : 'bg-transparent border-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="text-2xl font-serif italic font-bold tracking-tight text-white group-hover:text-salon-gold transition-colors duration-500">
              Salon
            </div>
            <div className="hidden md:block w-px h-4 bg-salon-gold/50"></div>
            <div className="hidden md:block text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Est. 2024
            </div>
          </div>

          <div className="flex items-center gap-8">
            <button className="hidden md:flex items-center space-x-2 text-xs font-bold tracking-[0.2em] uppercase hover:text-salon-gold transition-colors">
              <span>Platform</span>
            </button>
             <button className="hidden md:flex items-center space-x-2 text-xs font-bold tracking-[0.2em] uppercase hover:text-salon-gold transition-colors">
              <span>Manifesto</span>
            </button>
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className="group flex items-center space-x-3 focus:outline-none"
            >
              <span className="text-xs font-bold tracking-[0.2em] uppercase hidden md:block text-salon-gold">
                Menu
              </span>
              <div className="p-2 border border-white/10 rounded-full group-hover:border-salon-gold group-hover:text-salon-gold transition-all duration-300">
                {menuOpen ? <X size={16} /> : <Menu size={16} />}
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Full Screen Menu Overlay */}
      <div className={`fixed inset-0 bg-salon-black z-40 transition-transform duration-700 cubic-bezier(0.77, 0, 0.175, 1) transform ${menuOpen ? 'translate-y-0' : '-translate-y-full'} pt-32 px-6 md:px-12`}>
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 h-full pb-20">
          <div className="flex flex-col justify-center space-y-6">
            {['Discovery', 'Analytics', 'Collaboration', 'Creators', 'The Firm'].map((item, idx) => (
              <a 
                key={item} 
                href="#" 
                className="group flex items-center space-x-4 text-5xl md:text-7xl font-serif italic text-transparent text-outline hover:text-white transition-all duration-500 tracking-tight"
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <span>{item}</span>
                <ArrowRight className="opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-salon-gold transition-all duration-500 text-3xl" />
              </a>
            ))}
          </div>
          <div className="flex flex-col justify-center md:items-start text-gray-500 space-y-8 border-t border-gray-900 pt-8 md:border-t-0 md:pt-0 md:pl-12 md:border-l border-white/5">
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-salon-gold mb-4">Global Offices</h4>
              <p className="hover:text-white transition-colors cursor-pointer text-sm">San Francisco</p>
              <p className="hover:text-white transition-colors cursor-pointer text-sm">New York</p>
              <p className="hover:text-white transition-colors cursor-pointer text-sm">Paris</p>
              <p className="hover:text-white transition-colors cursor-pointer text-sm">Tokyo</p>
            </div>
             <div className="space-y-4 pt-12">
               <p className="text-sm max-w-xs leading-relaxed font-light text-gray-400">
                 The Golden Age of Influence. <br/>
                 Where elite brands meet visionary creators.
               </p>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-salon-black border-t border-white/5 pt-24 pb-12">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-5xl font-serif italic mb-8 tracking-tight text-white">
                Salon
              </h2>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                 <button className="px-8 py-4 bg-salon-gold text-black font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-colors">
                   Get Early Access
                 </button>
                 <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-white/30 pb-1 hover:border-salon-gold hover:text-salon-gold transition-colors">
                   View Documentation
                 </a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
              <div>
                <h3 className="text-[10px] font-bold text-salon-gold uppercase tracking-widest mb-6">Platform</h3>
                <ul className="space-y-4 text-gray-500 text-xs tracking-wide">
                  <li><a href="#" className="hover:text-white transition-colors block py-1">Discovery</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block py-1">Analytics</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block py-1">Workflow</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-[10px] font-bold text-salon-gold uppercase tracking-widest mb-6">Company</h3>
                <ul className="space-y-4 text-gray-500 text-xs tracking-wide">
                  <li><a href="#" className="hover:text-white transition-colors block py-1">Manifesto</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block py-1">Careers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors block py-1">Contact</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/5 pt-8">
            <div className="flex items-center gap-2 mb-4 md:mb-0 opacity-40">
               <span className="font-serif italic font-bold text-lg">S</span>
               <span className="font-bold text-[10px] tracking-widest uppercase">/ Unified Influence</span>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-[10px] text-gray-600 uppercase tracking-widest">
              <span>© 2024 Salon Technologies Inc.</span>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;