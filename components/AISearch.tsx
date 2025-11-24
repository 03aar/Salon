import React, { useState } from 'react';
import { Search, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { matchBrandWithInfluencers } from '../services/geminiService';
import { Influencer, QueryStatus } from '../types';

interface AISearchProps {
  influencers: Influencer[];
}

const AISearch: React.FC<AISearchProps> = ({ influencers }) => {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<QueryStatus>(QueryStatus.IDLE);
  const [result, setResult] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setStatus(QueryStatus.LOADING);
    setResult('');
    
    const response = await matchBrandWithInfluencers(query, influencers);
    setResult(response);
    setStatus(QueryStatus.SUCCESS);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-12">
      <div className="bg-[#080808] border border-white/10 relative overflow-hidden group">
        
        {/* Animated Gold Glow */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-salon-gold to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-700"></div>

        <div className="p-8 md:p-12">
           <div className="flex items-center gap-3 mb-6">
             <Sparkles className="text-salon-gold" size={16} />
             <span className="text-[10px] uppercase tracking-widest text-salon-gold font-bold">Salon Discovery</span>
           </div>

           <h3 className="text-3xl md:text-4xl font-serif italic text-white mb-4">
            Find creators by <span className="text-salon-gold">niche, city, & price</span>.
           </h3>
           <p className="text-gray-500 mb-8 font-light text-sm tracking-wide max-w-xl">
             Describe your ideal creator or campaign. Our system filters by location, followers, and engagement.
           </p>

           <form onSubmit={handleSearch} className="relative z-10">
             <div className="relative flex items-center border-b border-white/20 focus-within:border-salon-gold transition-colors duration-300">
                <Search className="absolute left-0 text-gray-500" size={18} />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. 'Skincare creators in Mumbai under ₹10k for Reels'"
                  className="w-full bg-transparent text-white text-lg py-4 pl-8 pr-16 focus:outline-none placeholder-gray-700 font-light"
                />
                <button 
                  type="submit"
                  disabled={status === QueryStatus.LOADING}
                  className="absolute right-0 text-white hover:text-salon-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === QueryStatus.LOADING ? <Loader2 className="animate-spin" size={20} /> : <ArrowRight size={20} />}
                </button>
             </div>
           </form>

           {result && (
             <div className="mt-10 animate-fade-in-up">
               <div className="flex items-center space-x-2 mb-4 opacity-70">
                 <div className="w-1 h-1 bg-salon-gold rounded-full"></div>
                 <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Recommendation</h4>
               </div>
               <div className="text-gray-300 text-sm leading-8 font-light whitespace-pre-line border-l border-salon-gold/30 pl-6">
                 {result}
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AISearch;