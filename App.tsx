import React, { useEffect, useRef, useState } from 'react';
import Layout from './components/Layout';
import Marquee from './components/Marquee';
import AISearch from './components/AISearch';
import { Influencer } from './types';
import { 
  ArrowRight, BarChart3, Zap, 
  Search, Layers, Briefcase, CheckCircle2, 
  ChevronRight, Fingerprint, Globe, Users,
  Mail, MapPin, ArrowUpRight, Smartphone, Video, IndianRupee, ArrowLeft
} from 'lucide-react';

// Mock Data
const INFLUENCERS: Influencer[] = [
  {
    id: '1',
    name: 'Ananya Gupta',
    handle: '@ananya.trends',
    category: 'Fashion & Lifestyle',
    followers: '150K',
    image: 'https://picsum.photos/id/338/800/800',
    description: 'Mumbai-based fashion influencer focusing on affordable luxury and streetwear.'
  },
  {
    id: '2',
    name: 'Rahul Verma',
    handle: '@tech.rahul',
    category: 'Tech & Gadgets',
    followers: '85K',
    image: 'https://picsum.photos/id/447/800/800',
    description: 'Detailed gadget reviews and tech tutorials in Hindi and English.'
  },
  {
    id: '3',
    name: 'Priya Singh',
    handle: '@priya.eats',
    category: 'Food & Travel',
    followers: '210K',
    image: 'https://picsum.photos/id/64/800/800',
    description: 'Exploring street food gems across Delhi NCR and North India.'
  },
  {
    id: '4',
    name: 'Vikram Malhotra',
    handle: '@vikram.fit',
    category: 'Fitness',
    followers: '300K',
    image: 'https://picsum.photos/id/103/800/800',
    description: 'Home workouts and nutrition plans for busy professionals.'
  },
  {
    id: '5',
    name: 'Sneha Reddy',
    handle: '@sneha.designs',
    category: 'Home Decor',
    followers: '95K',
    image: 'https://picsum.photos/id/122/800/800',
    description: 'DIY home decor and sustainable living tips from Bangalore.'
  },
  {
    id: '6',
    name: 'Arjun Das',
    handle: '@arjun.finance',
    category: 'Finance',
    followers: '1.2M',
    image: 'https://picsum.photos/id/15/800/800',
    description: 'Simplifying personal finance and stock market investing for Gen Z.'
  }
];

const FadeInSection: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setIsVisible(true);
      });
    }, { threshold: 0.1 });
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${className} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const SectionHeader: React.FC<{ number: string; title: string; light?: boolean }> = ({ number, title, light = false }) => (
  <div className="flex items-center space-x-4 mb-16">
    <span className={`text-[10px] font-bold border ${light ? 'border-black/20 text-black/50' : 'border-white/10 text-salon-gold'} rounded-full px-2 py-1`}>{number}</span>
    <h2 className={`text-[10px] font-bold uppercase tracking-[0.25em] ${light ? 'text-black/60' : 'text-gray-500'}`}>{title}</h2>
  </div>
);

// --- PAGES ---

const HomePage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <>
    {/* 1. HERO SECTION */}
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20 border-b border-white/5 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[40vw] h-[40vw] bg-salon-gold/5 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150"></div>
        <div className="absolute top-0 left-1/4 h-full w-[1px] bg-white/5"></div>
        <div className="absolute top-0 left-3/4 h-full w-[1px] bg-white/5"></div>
      </div>

      <div className="max-w-screen-2xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20">
        <div className="lg:col-span-8">
          <FadeInSection>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tighter leading-[0.9] mb-8 text-white">
              India’s Open <br/>
              <span className="font-serif italic text-salon-gold">Marketplace</span> <br/>
              for UGC Creators
            </h1>
          </FadeInSection>
          
          <FadeInSection delay={200}>
            <p className="text-lg md:text-xl font-light text-gray-400 max-w-xl leading-relaxed mb-12 border-l border-salon-gold/30 pl-6">
              Discover Indian creators by niche, city, and price. Creators list their rates publicly. Brands find the right fit in minutes – no agents, no hidden fees.
            </p>
          </FadeInSection>

          <FadeInSection delay={400}>
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={() => onNavigate('get-listed')}
                className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:bg-salon-gold transition-colors flex items-center justify-center gap-2 group"
              >
                I'm a Creator – Get Listed <ArrowRight size={14} className="transition-transform group-hover:translate-x-1"/>
              </button>
              <button 
                onClick={() => onNavigate('directory')}
                className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-[10px] hover:border-salon-gold hover:text-salon-gold transition-colors flex items-center justify-center"
              >
                I'm a Brand – Browse Creators
              </button>
            </div>
            <p className="mt-6 text-[10px] text-gray-500 uppercase tracking-widest">Free to join. No commission for early users.</p>
          </FadeInSection>
        </div>

        <div className="lg:col-span-4 flex justify-end">
           <div className="relative w-full aspect-square max-w-sm animate-float">
              <div className="absolute inset-0 border border-white/10 bg-white/5 backdrop-blur-md rotate-6 z-10 p-6 flex flex-col justify-between">
                 <div className="flex justify-between items-start">
                   <div className="w-8 h-8 rounded-full bg-gray-600"></div>
                   <Smartphone size={16} className="text-salon-gold"/>
                 </div>
                 <div className="space-y-4">
                   <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="text-xs text-gray-400">Rate Card</span>
                      <span className="text-sm font-bold text-salon-gold">₹5,000 / Reel</span>
                   </div>
                   <div className="flex justify-between items-center border-b border-white/10 pb-2">
                      <span className="text-xs text-gray-400">Deliverables</span>
                      <span className="text-xs text-white">1 Reel, 2 Stories</span>
                   </div>
                   <div className="h-2 w-1/2 bg-white/20 rounded mt-4"></div>
                 </div>
              </div>
              <div className="absolute inset-0 border border-salon-gold/20 bg-black -rotate-6 z-0"></div>
           </div>
        </div>
      </div>
    </section>

    {/* 2. WHO IS THIS FOR */}
    <section className="py-32 px-6 md:px-12 bg-salon-black border-b border-white/5 relative">
      <div className="container mx-auto">
        <SectionHeader number="01" title="Who Is This For?" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <FadeInSection>
             <h3 className="text-4xl font-serif italic text-salon-gold mb-8">For Creators</h3>
             <ul className="space-y-8">
               {[
                 "Get a public profile with your pricing and work",
                 "Receive direct inquiries from brands",
                 "Stop guessing your worth – set transparent rates",
                 "Free to join, no middlemen"
               ].map((item, i) => (
                 <li key={i} className="flex items-start gap-4 text-white text-lg font-light border-l border-white/10 pl-6 hover:border-salon-gold transition-colors">
                   {item}
                 </li>
               ))}
             </ul>
             <button onClick={() => onNavigate('get-listed')} className="mt-12 text-[10px] font-bold uppercase tracking-widest text-salon-gold hover:text-white transition-colors flex items-center gap-2">
                Create Your Profile <ChevronRight size={14}/>
             </button>
          </FadeInSection>
          
          <FadeInSection delay={200} className="relative">
             <div className="bg-[#0A0A0A] border border-white/10 p-12 relative z-10 backdrop-blur-sm h-full hover:border-salon-gold/50 transition-colors duration-500">
                <h3 className="text-4xl font-serif italic text-white mb-8">For Brands</h3>
                <ul className="space-y-8">
                  {[
                    "Search creators by niche, city, and price",
                    "Compare rates, followers, and engagement",
                    "Contact creators directly on WhatsApp or email",
                    "Run campaigns faster, without agencies"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-gray-400 font-light">
                      <CheckCircle2 className="text-salon-gold min-w-[20px]" size={20} />
                      {item}
                    </li>
                  ))}
                </ul>
                <button onClick={() => onNavigate('directory')} className="mt-12 text-[10px] font-bold uppercase tracking-widest text-white hover:text-salon-gold transition-colors flex items-center gap-2">
                   Browse Directory <ChevronRight size={14}/>
                </button>
             </div>
          </FadeInSection>
        </div>
      </div>
    </section>

    {/* 3. VALUE PROPS */}
    <section className="py-32 px-6 md:px-12 bg-salon-charcoal border-b border-white/5">
      <div className="container mx-auto">
        <SectionHeader number="02" title="Why Salon?" />
        <h2 className="text-4xl md:text-5xl font-bold mb-16 max-w-2xl">
           Why an open UGC marketplace is <span className="text-salon-gold">needed now.</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Pricing Transparency', icon: <IndianRupee size={32} />, desc: 'No more guessing creator rates. See real, creator-set prices up front.' },
            { title: 'Instant Discovery', icon: <Search size={32} />, desc: 'Find creators in your niche, city, and budget in a few clicks.' },
            { title: 'Direct Connection', icon: <Zap size={32} />, desc: 'Talk to creators without going through managers or agencies.' }
          ].map((feature, idx) => (
            <FadeInSection key={idx} delay={idx * 150}>
              <div onClick={() => onNavigate('directory')} className="group h-full p-10 bg-salon-black border border-white/5 hover:border-salon-gold/50 transition-all duration-500 relative overflow-hidden cursor-pointer">
                 <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-salon-gold">{feature.icon}</div>
                 <div className="h-full flex flex-col justify-between relative z-10">
                   <div>
                     <div className="text-salon-gold mb-6">{feature.icon}</div>
                     <h3 className="text-xl font-bold mb-4 text-white">{feature.title}</h3>
                     <p className="text-gray-500 group-hover:text-gray-300 leading-relaxed font-light transition-colors">{feature.desc}</p>
                   </div>
                   <div className="mt-8 w-8 h-[1px] bg-white/20 group-hover:w-full group-hover:bg-salon-gold transition-all duration-500"></div>
                 </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>

    {/* 4. SOCIAL PROOF */}
    <section className="py-24 border-b border-white/5 bg-salon-black">
      <div className="container mx-auto text-center px-6">
        <FadeInSection>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-12">Built for Indian D2C Brands & Agencies</p>
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-30">
            {['MAMAEARTH', 'BOAT', 'SUGAR', 'LENSKART', 'NYKAA', 'MYNTRA'].map((logo, i) => (
              <span key={i} className="text-2xl md:text-3xl font-serif font-bold tracking-widest cursor-default hover:text-white transition-colors">{logo}</span>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>

    {/* 5. EARLY ACCESS STATS */}
    <section className="py-32 px-6 md:px-12 bg-salon-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="container mx-auto relative z-10">
         <SectionHeader number="03" title="The Opportunity" />
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
           {[
             { val: "0%", label: "Commission", sub: "Free for early access members" },
             { val: "100%", label: "Transparent", sub: "Open pricing for everyone" },
             { val: "India", label: "First", sub: "Built for local creators & brands" }
           ].map((stat, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <div className="border-l border-white/10 pl-8 md:pl-12 hover:border-salon-gold transition-colors duration-500 group">
                  <div className="text-6xl md:text-8xl font-light text-white mb-2 tracking-tighter group-hover:text-salon-gold transition-colors">{stat.val}</div>
                  <div className="text-lg font-bold text-white mb-2">{stat.label}</div>
                  <div className="text-sm text-gray-500 font-light leading-relaxed">{stat.sub}</div>
                </div>
              </FadeInSection>
           ))}
         </div>
      </div>
    </section>

    {/* 6. HOW IT WORKS */}
    <section className="py-32 px-6 md:px-12 bg-[#080808] border-y border-white/5">
      <div className="container mx-auto">
        <SectionHeader number="04" title="How It Works" />
        <div className="space-y-24">
           {[
             { step: "01", title: "Browse the directory", desc: "Filter by niche, city, followers, and price range to find the perfect match.", icon: <Search/> },
             { step: "02", title: "Shortlist creators", desc: "Open profiles, review their work, check their rates, and compare options.", icon: <Users/> },
             { step: "03", title: "Contact directly", desc: "Message creators instantly via WhatsApp or Email and close deals off-platform.", icon: <Briefcase/> }
           ].map((item, i) => (
             <FadeInSection key={i} delay={i * 100}>
               <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-24 group">
                  <div className="w-full md:w-1/3 border-t border-white/10 pt-4 md:border-t-0 md:pt-0">
                     <span className="text-6xl font-serif italic text-salon-gold opacity-20 group-hover:opacity-100 transition-opacity duration-500">{item.step}</span>
                  </div>
                  <div className="w-full md:w-2/3 flex flex-col md:flex-row gap-8 items-start md:items-center">
                     <div className="p-4 rounded-full border border-white/10 text-salon-gold bg-white/5">{item.icon}</div>
                     <div>
                       <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                       <p className="text-gray-400 font-light leading-relaxed max-w-lg">{item.desc}</p>
                     </div>
                  </div>
               </div>
             </FadeInSection>
           ))}
        </div>
      </div>
    </section>

    {/* 7. SPOTLIGHT */}
    <section className="py-32 px-6 md:px-12 bg-salon-black border-b border-white/5">
       <div className="container mx-auto">
         <FadeInSection>
           <SectionHeader number="05" title="The Network" />
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <h2 className="text-4xl font-serif italic max-w-xl">
                Recent listings from the <span className="text-salon-gold">community</span>.
              </h2>
              <button onClick={() => onNavigate('directory')} className="text-[10px] uppercase tracking-widest border-b border-white/30 pb-1 hover:text-salon-gold hover:border-salon-gold transition-colors">
                View All Creators
              </button>
           </div>
         </FadeInSection>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {INFLUENCERS.slice(0, 3).map((item, idx) => (
              <FadeInSection key={item.id} delay={300 + (idx * 100)}>
                <div onClick={() => onNavigate('directory')} className="group relative aspect-[3/4] overflow-hidden cursor-pointer">
                  <img src={item.image} alt={item.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                  <div className="absolute bottom-0 left-0 p-6 w-full">
                     <div className="text-[10px] font-bold uppercase tracking-widest text-salon-gold mb-2">{item.category}</div>
                     <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                     <p className="text-xs text-gray-400 font-mono">{item.followers}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
         </div>
       </div>
    </section>

    {/* 8. CTA */}
    <section className="py-40 px-6 md:px-12 bg-white text-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      <div className="max-w-4xl mx-auto relative z-10 text-center">
         <FadeInSection>
           <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
             Be part of India’s first <br/> <span className="font-serif italic text-salon-gold-dark">open UGC marketplace.</span>
           </h2>
           <p className="text-xl font-light text-gray-600 mb-12 max-w-2xl mx-auto">
             Whether you are a creator looking for more brand deals or a brand looking for the right faces and voices.
           </p>
           <div className="flex justify-center gap-6">
             <button onClick={() => onNavigate('get-listed')} className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-gold hover:text-black transition-colors whitespace-nowrap">
               Creators – Get Listed
             </button>
             <button onClick={() => onNavigate('directory')} className="border border-black text-black px-8 py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-black hover:text-white transition-colors whitespace-nowrap">
               Brands – Start Browsing
             </button>
           </div>
         </FadeInSection>
      </div>
    </section>
  </>
);

const ForCreatorsPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto max-w-4xl">
      <button onClick={() => onNavigate('home')} className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-salon-gold transition-colors">
        <ArrowLeft size={14} /> Back to Home
      </button>
      <FadeInSection>
        <SectionHeader number="Cr" title="For Creators" />
        <h1 className="text-6xl md:text-8xl font-serif italic text-white mb-16 leading-none">
          Stop guessing <br/><span className="text-salon-gold">your worth.</span>
        </h1>
        <div className="space-y-8 text-xl md:text-2xl font-light leading-relaxed text-gray-300">
          <p>The creator economy is shifting. Brands want direct access, and you deserve transparency.</p>
          <ul className="space-y-6 mt-12 mb-12">
            {[
              "Share your niche, links, and starting prices.",
              "We publish your profile in the marketplace.",
              "Brands reach out directly via email or WhatsApp."
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-base md:text-xl">
                 <span className="font-serif italic text-salon-gold">{i+1}.</span>
                 {item}
              </li>
            ))}
          </ul>
          <p className="text-white font-serif italic border-l-2 border-salon-gold pl-6 py-2">"Free to join. No commissions. No hidden fees."</p>
        </div>
        <div className="mt-12">
           <button onClick={() => onNavigate('get-listed')} className="px-8 py-4 bg-salon-gold text-black font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-colors">
              Join Now - It's Free
           </button>
        </div>
      </FadeInSection>
    </div>
  </section>
);

const ForBrandsPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-charcoal">
    <div className="container mx-auto">
      <button onClick={() => onNavigate('home')} className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-salon-gold transition-colors">
        <ArrowLeft size={14} /> Back to Home
      </button>
      <FadeInSection>
        <SectionHeader number="Br" title="For Brands" />
        <div className="mb-24">
          <h1 className="text-6xl font-bold mb-6">Discovery <span className="text-salon-gold">Simplified.</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl">Find creators in your niche, city, and budget in a few clicks.</p>
        </div>
      </FadeInSection>

      <div className="space-y-32">
        {[
          { title: "Search", desc: "Browse the directory. Filter by niche, city, followers, and price range.", icon: <Search size={40}/>, image: "https://picsum.photos/id/1/1200/600" },
          { title: "Shortlist", desc: "Open profiles, review their work, and compare options.", icon: <BarChart3 size={40}/>, image: "https://picsum.photos/id/20/1200/600" },
          { title: "Connect", desc: "Message creators instantly via WhatsApp or Email and close deals off-platform.", icon: <Mail size={40}/>, image: "https://picsum.photos/id/3/1200/600" }
        ].map((feat, i) => (
          <FadeInSection key={i} delay={i*100}>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                   <div className="text-salon-gold mb-6">{feat.icon}</div>
                   <h2 className="text-4xl font-bold mb-4">{feat.title}</h2>
                   <p className="text-gray-400 text-lg leading-relaxed mb-8">{feat.desc}</p>
                   <button onClick={() => onNavigate('directory')} className="text-[10px] font-bold uppercase tracking-widest border-b border-gray-600 pb-1 hover:text-salon-gold hover:border-salon-gold transition-colors">
                      Start Browsing
                   </button>
                </div>
                <div className={`relative h-[400px] overflow-hidden border border-white/10 group ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                   <img src={feat.image} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 grayscale" alt={feat.title}/>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
             </div>
          </FadeInSection>
        ))}
      </div>
    </div>
  </section>
);

const DirectoryPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto">
      <button onClick={() => onNavigate('home')} className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-salon-gold transition-colors">
        <ArrowLeft size={14} /> Back to Home
      </button>
      <FadeInSection>
        <SectionHeader number="Dir" title="Creator Directory" />
        <h1 className="text-5xl md:text-7xl font-serif italic mb-12">The <span className="text-salon-gold">Directory</span></h1>
      </FadeInSection>
      
      <FadeInSection delay={200}>
           <AISearch influencers={INFLUENCERS} />
      </FadeInSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {INFLUENCERS.map((inf, i) => (
          <FadeInSection key={inf.id} delay={i * 100}>
            <div className="group border border-white/10 hover:border-salon-gold transition-colors duration-500 bg-[#080808]">
              <div className="aspect-square relative overflow-hidden">
                <img src={inf.image} alt={inf.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale" />
                <div className="absolute top-4 right-4 bg-salon-black/80 backdrop-blur text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest border border-white/10">
                  {inf.category}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-2">{inf.name}</h3>
                <p className="text-salon-gold text-sm font-mono mb-4">{inf.handle}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                   <span className="px-2 py-1 bg-white/5 text-[10px] uppercase tracking-wider text-gray-400">Reels</span>
                   <span className="px-2 py-1 bg-white/5 text-[10px] uppercase tracking-wider text-gray-400">Posts</span>
                </div>
                <p className="text-gray-400 font-light text-sm mb-6 h-12 line-clamp-2">{inf.description}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gray-600 block">Rate</span>
                    <span className="text-white font-bold text-sm">₹5k - ₹15k</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gray-600 block text-right">Followers</span>
                    <span className="text-white font-bold text-sm">{inf.followers}</span>
                  </div>
                </div>
                <button className="w-full mt-6 py-3 border border-white/20 text-[10px] font-bold uppercase tracking-widest hover:bg-salon-gold hover:text-black hover:border-salon-gold transition-colors">
                  Contact
                </button>
              </div>
            </div>
          </FadeInSection>
        ))}
      </div>
    </div>
  </section>
);

const FAQPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto max-w-4xl">
       <button onClick={() => onNavigate('home')} className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-salon-gold transition-colors">
        <ArrowLeft size={14} /> Back to Home
      </button>
       <SectionHeader number="FAQ" title="Frequently Asked Questions" />
       <h1 className="text-5xl font-bold mb-16">Common <span className="text-salon-gold">Queries.</span></h1>
       <div className="space-y-6">
         {[
           { q: "Is this free for creators?", a: "Yes. Listing your profile and receiving inquiries from brands is free during our early access phase." },
           { q: "Do you take a commission on deals?", a: "Right now, no. Creators and brands can work directly and handle payments on their own terms." },
           { q: "Who can join as a creator?", a: "Any Indian creator who makes UGC for brands – especially those doing reels, short videos, photos, or product content." },
           { q: "How do brands contact creators?", a: "Each profile includes direct contact options like email or WhatsApp Business so brands can reach out instantly." },
           { q: "Do you verify creators?", a: "We start with basic checks like profile links and follower counts. Over time, we’ll add stronger verification and audience quality tools." }
         ].map((item, i) => (
           <FadeInSection key={i} delay={i * 50}>
             <div className="group flex flex-col p-8 border border-white/10 hover:border-salon-gold hover:bg-white/5 transition-all cursor-pointer">
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-salon-gold transition-colors">{item.q}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{item.a}</p>
             </div>
           </FadeInSection>
         ))}
       </div>
    </div>
  </section>
);

const ContactPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto max-w-4xl">
       <button onClick={() => onNavigate('home')} className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-salon-gold transition-colors">
        <ArrowLeft size={14} /> Back to Home
      </button>
       <SectionHeader number="Ct" title="Contact" />
       <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-bold mb-8">Get in Touch</h1>
            <p className="text-gray-400 mb-12">For platform support or partnership opportunities.</p>
            
            <div className="space-y-8">
               <div className="flex items-start gap-4">
                 <Mail className="text-salon-gold mt-1"/>
                 <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Email</h4>
                    <p className="text-gray-400 text-sm">hello@salon.in</p>
                 </div>
               </div>
            </div>
          </div>
          
          <form className="space-y-6">
             <div>
               <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Name</label>
               <input type="text" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-salon-gold transition-colors"/>
             </div>
             <div>
               <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Email</label>
               <input type="email" className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-salon-gold transition-colors"/>
             </div>
             <div>
               <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-2">Message</label>
               <textarea rows={4} className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-salon-gold transition-colors"></textarea>
             </div>
             <button type="submit" className="bg-white text-black px-8 py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-gold transition-colors w-full md:w-auto">
               Send Message
             </button>
          </form>
       </div>
    </div>
  </section>
);

const GetListedPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
   <section className="min-h-screen flex items-center justify-center px-6 pt-20 bg-salon-black relative overflow-hidden">
     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
     <div className="relative z-10 w-full max-w-lg p-8 md:p-12 border border-white/10 bg-black/50 backdrop-blur-xl my-12">
        <button onClick={() => onNavigate('home')} className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-salon-gold transition-colors">
          <ArrowLeft size={14} /> Back to Home
        </button>
        <div className="text-center mb-8">
           <div className="inline-block w-2 h-2 bg-salon-gold rounded-full mb-4 animate-pulse"></div>
           <h2 className="text-3xl font-serif italic text-white mb-2">Creator Intake</h2>
           <p className="text-gray-400 text-sm">Join the Early Access waitlist. We review profiles weekly.</p>
        </div>
        <form className="space-y-4">
           <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
              <input type="text" placeholder="Last Name" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           </div>
           <input type="email" placeholder="Email Address" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           <input type="text" placeholder="Instagram / YouTube Handle" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           <input type="text" placeholder="Primary Niche (e.g. Fashion, Tech)" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           <input type="text" placeholder="Starting Rate (e.g. ₹5,000)" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           <input type="text" placeholder="City" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           <button className="w-full bg-salon-gold text-black font-bold uppercase tracking-widest text-[10px] py-4 hover:bg-white transition-colors mt-4">
             Submit Profile
           </button>
        </form>
     </div>
   </section>
);

const App: React.FC = () => {
  const [page, setPage] = useState('home');

  const renderPage = () => {
    switch(page) {
      case 'home': return <HomePage onNavigate={setPage} />;
      case 'creators-info': return <ForCreatorsPage onNavigate={setPage} />;
      case 'brands-info': return <ForBrandsPage onNavigate={setPage} />;
      case 'directory': return <DirectoryPage onNavigate={setPage} />;
      case 'faq': return <FAQPage onNavigate={setPage} />;
      case 'contact': return <ContactPage onNavigate={setPage} />;
      case 'get-listed': return <GetListedPage onNavigate={setPage} />;
      default: return <HomePage onNavigate={setPage} />;
    }
  };

  return (
    <Layout onNavigate={setPage} currentPage={page}>
      {renderPage()}
      <Marquee />
    </Layout>
  );
};

export default App;