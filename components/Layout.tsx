import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Layout: React.FC<LayoutProps> = ({ children, onNavigate, currentPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (page: string) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-salon-black text-white flex flex-col font-sans selection:bg-salon-gold selection:text-black">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled ? 'bg-salon-black/95 backdrop-blur-sm border-white/5 py-4' : 'bg-transparent border-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div 
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="text-2xl font-serif italic font-bold tracking-tight text-white group-hover:text-salon-gold transition-colors duration-500">
              Salon
            </div>
            <div className="hidden md:block w-px h-4 bg-salon-gold/50"></div>
            <div className="hidden md:block text-[10px] uppercase tracking-[0.2em] text-gray-500">
              India's UGC Market
            </div>
          </div>

          <div className="flex items-center gap-8">
            <button 
              onClick={() => handleNav('creators-info')}
              className={`hidden md:flex items-center space-x-2 text-xs font-bold tracking-[0.2em] uppercase transition-colors ${currentPage === 'creators-info' ? 'text-salon-gold' : 'hover:text-salon-gold'}`}
            >
              <span>For Creators</span>
            </button>
             <button 
              onClick={() => handleNav('brands-info')}
              className={`hidden md:flex items-center space-x-2 text-xs font-bold tracking-[0.2em] uppercase transition-colors ${currentPage === 'brands-info' ? 'text-salon-gold' : 'hover:text-salon-gold'}`}
            >
              <span>For Brands</span>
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
            {[
              { label: 'For Creators', page: 'creators-info' },
              { label: 'For Brands', page: 'brands-info' },
              { label: 'How It Works', page: 'home' }, // Scrolls to section in theory, or goes home
              { label: 'Find Creators', page: 'directory' },
              { label: 'FAQ', page: 'faq' }
            ].map((item, idx) => (
              <button 
                key={item.label} 
                onClick={() => handleNav(item.page)}
                className="group flex items-center space-x-4 text-5xl md:text-7xl font-serif italic text-transparent text-left text-outline hover:text-white transition-all duration-500 tracking-tight"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <span>{item.label}</span>
                <ArrowRight className="opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-salon-gold transition-all duration-500 text-3xl" />
              </button>
            ))}
          </div>
          <div className="flex flex-col justify-center md:items-start text-gray-500 space-y-8 border-t border-gray-900 pt-8 md:border-t-0 md:pt-0 md:pl-12 md:border-l border-white/5">
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-salon-gold mb-4">Marketplaces</h4>
              <p onClick={() => handleNav('directory')} className="hover:text-white transition-colors cursor-pointer text-sm">Mumbai</p>
              <p onClick={() => handleNav('directory')} className="hover:text-white transition-colors cursor-pointer text-sm">Delhi NCR</p>
              <p onClick={() => handleNav('directory')} className="hover:text-white transition-colors cursor-pointer text-sm">Bangalore</p>
              <p onClick={() => handleNav('directory')} className="hover:text-white transition-colors cursor-pointer text-sm">Hyderabad</p>
            </div>
             <div className="space-y-4 pt-12">
               <p className="text-sm max-w-xs leading-relaxed font-light text-gray-400">
                 The First Open UGC Marketplace. <br/>
                 Transparent rates. Direct connections.
               </p>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow min-h-screen">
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
                 <button 
                   onClick={() => handleNav('get-listed')}
                   className="px-8 py-4 bg-salon-gold text-black font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-colors"
                 >
                   Creators - Get Listed
                 </button>
                 <button 
                   onClick={() => handleNav('directory')}
                   className="text-[10px] font-bold uppercase tracking-widest border-b border-white/30 pb-1 hover:border-salon-gold hover:text-salon-gold transition-colors"
                 >
                   Brands - Start Browsing
                 </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
              <div>
                <h3 className="text-[10px] font-bold text-salon-gold uppercase tracking-widest mb-6">Marketplace</h3>
                <ul className="space-y-4 text-gray-500 text-xs tracking-wide">
                  <li><button onClick={() => handleNav('directory')} className="hover:text-white transition-colors block py-1">Search Creators</button></li>
                  <li><button onClick={() => handleNav('brands-info')} className="hover:text-white transition-colors block py-1">For Brands</button></li>
                  <li><button onClick={() => handleNav('creators-info')} className="hover:text-white transition-colors block py-1">For Creators</button></li>
                </ul>
              </div>
              <div>
                <h3 className="text-[10px] font-bold text-salon-gold uppercase tracking-widest mb-6">Support</h3>
                <ul className="space-y-4 text-gray-500 text-xs tracking-wide">
                  <li><button onClick={() => handleNav('faq')} className="hover:text-white transition-colors block py-1">FAQ</button></li>
                  <li><button onClick={() => handleNav('home')} className="hover:text-white transition-colors block py-1">How it Works</button></li>
                  <li><button onClick={() => handleNav('contact')} className="hover:text-white transition-colors block py-1">Contact</button></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/5 pt-8">
            <div className="flex items-center gap-2 mb-4 md:mb-0 opacity-40">
               <span className="font-serif italic font-bold text-lg">S</span>
               <span className="font-bold text-[10px] tracking-widest uppercase">/ India's Open UGC Market</span>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-[10px] text-gray-600 uppercase tracking-widest">
              <span>© 2025 Floral Inc.</span>
              <button onClick={() => handleNav('faq')} className="hover:text-white transition-colors">Privacy</button>
              <button onClick={() => handleNav('faq')} className="hover:text-white transition-colors">Terms</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;