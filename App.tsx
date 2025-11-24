import React, { useEffect, useRef } from 'react';
import Layout from './components/Layout';
import Marquee from './components/Marquee';
import AISearch from './components/AISearch';
import { Influencer } from './types';
import { ArrowUpRight, ArrowRight, BarChart3, Globe, Zap, Users, Search, Layers, Briefcase, CheckCircle2, ChevronRight, Fingerprint } from 'lucide-react';

// Mock Data
const INFLUENCERS: Influencer[] = [
  {
    id: '1',
    name: 'Elena Fisher',
    handle: '@elena.tech',
    category: 'Technology',
    followers: '2.4M',
    image: 'https://picsum.photos/id/338/800/800',
    description: 'Deep tech reviews and future-gazing hardware analysis.'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    handle: '@thorne.fitness',
    category: 'Wellness',
    followers: '1.1M',
    image: 'https://picsum.photos/id/447/800/800',
    description: 'High-performance training and biohacking for executives.'
  },
  {
    id: '3',
    name: 'Sarah Jenks',
    handle: '@sara.styles',
    category: 'Lifestyle',
    followers: '5.2M',
    image: 'https://picsum.photos/id/64/800/800',
    description: 'Minimalist sustainable fashion and interior design.'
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

// Section Header Component
const SectionHeader: React.FC<{ number: string; title: string; light?: boolean }> = ({ number, title, light = false }) => (
  <div className="flex items-center space-x-4 mb-16">
    <span className={`text-[10px] font-bold border ${light ? 'border-black/20 text-black/50' : 'border-white/10 text-salon-gold'} rounded-full px-2 py-1`}>{number}</span>
    <h2 className={`text-[10px] font-bold uppercase tracking-[0.25em] ${light ? 'text-black/60' : 'text-gray-500'}`}>{title}</h2>
  </div>
);

const App: React.FC = () => {
  return (
    <Layout>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20 border-b border-white/5 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-[40vw] h-[40vw] bg-salon-gold/5 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150"></div>
          
          {/* Decorative lines */}
          <div className="absolute top-0 left-1/4 h-full w-[1px] bg-white/5"></div>
          <div className="absolute top-0 left-3/4 h-full w-[1px] bg-white/5"></div>
        </div>

        <div className="max-w-screen-2xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20">
          <div className="lg:col-span-8">
            <FadeInSection>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tighter leading-[0.9] mb-8 text-white">
                Find the Right <br/>
                <span className="font-serif italic text-salon-gold">Influencers.</span> <br/>
                Every Time.
              </h1>
            </FadeInSection>
            
            <FadeInSection delay={200}>
              <p className="text-lg md:text-xl font-light text-gray-400 max-w-xl leading-relaxed mb-12 border-l border-salon-gold/30 pl-6">
                A unified platform to discover creators, analyze audiences, and streamline collaboration for the modern enterprise.
              </p>
            </FadeInSection>

            <FadeInSection delay={400}>
              <div className="flex flex-col sm:flex-row gap-6">
                <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:bg-salon-gold transition-colors flex items-center justify-center gap-2 group">
                  Get Early Access <ArrowRight size={14} className="transition-transform group-hover:translate-x-1"/>
                </button>
                <button className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-[10px] hover:border-salon-gold hover:text-salon-gold transition-colors flex items-center justify-center">
                  See How It Works
                </button>
              </div>
            </FadeInSection>
          </div>

          <div className="lg:col-span-4 flex justify-end">
             {/* Abstract Floating Card Graphic */}
             <div className="relative w-full aspect-square max-w-sm animate-float">
                <div className="absolute inset-0 border border-white/10 bg-white/5 backdrop-blur-md rotate-6 z-10 p-6 flex flex-col justify-between">
                   <div className="flex justify-between items-start">
                     <div className="w-8 h-8 rounded-full bg-gray-600"></div>
                     <Zap size={16} className="text-salon-gold"/>
                   </div>
                   <div className="space-y-2">
                     <div className="h-2 w-1/2 bg-white/20 rounded"></div>
                     <div className="h-2 w-3/4 bg-white/10 rounded"></div>
                   </div>
                </div>
                <div className="absolute inset-0 border border-salon-gold/20 bg-black -rotate-6 z-0"></div>
             </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM STATEMENT / VALUE PROP */}
      <section className="py-32 px-6 md:px-12 bg-salon-black border-b border-white/5 relative">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeInSection>
              <SectionHeader number="01" title=" The Problem" />
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Influencer discovery is <br/><span className="text-gray-600 line-through decoration-salon-gold decoration-2">broken</span>. <br/>
                We fixed it.
              </h2>
              <ul className="space-y-6 mb-12">
                {[
                  "Too many fragmented platforms",
                  "Not enough verifiable data",
                  "Hard to distinguish real influence from noise"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-400 font-light">
                    <span className="w-1.5 h-1.5 bg-salon-gold rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="text-[10px] font-bold uppercase tracking-widest text-salon-gold hover:text-white transition-colors flex items-center gap-2">
                Start Discovering Creators <ChevronRight size={14}/>
              </button>
            </FadeInSection>

            <FadeInSection delay={200} className="relative h-full min-h-[400px] flex items-center justify-center">
               <div className="relative w-full max-w-md">
                 {/* Abstract Chaos vs Order Graphic */}
                 <div className="absolute top-0 right-0 w-32 h-32 border border-white/10 rounded-full animate-pulse-slow"></div>
                 <div className="absolute bottom-10 left-10 w-24 h-24 border border-salon-gold/20 rounded-full"></div>
                 
                 <div className="bg-[#0A0A0A] border border-white/10 p-8 relative z-10 backdrop-blur-sm">
                   <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                     <span className="text-xs text-gray-500 uppercase">Verification Status</span>
                     <span className="text-xs text-green-500 flex items-center gap-1"><CheckCircle2 size={12}/> Verified</span>
                   </div>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-400">Audience Authenticity</span>
                        <span className="text-white font-mono">98.2%</span>
                      </div>
                      <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-salon-gold w-[98%]"></div>
                      </div>
                      <div className="flex justify-between items-center text-sm pt-2">
                        <span className="text-gray-400">Engagement Rate</span>
                        <span className="text-white font-mono">4.8%</span>
                      </div>
                       <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-[60%]"></div>
                      </div>
                   </div>
                 </div>
               </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 3. CORE FEATURES */}
      <section className="py-32 px-6 md:px-12 bg-salon-charcoal border-b border-white/5">
        <div className="container mx-auto">
          <SectionHeader number="02" title="Core Capabilities" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'AI Discovery', 
                icon: <Fingerprint size={32} />, 
                desc: 'Find creators across all niches with smart filters and machine learning recommendations.' 
              },
              { 
                title: 'Audience Analytics', 
                icon: <BarChart3 size={32} />, 
                desc: 'Get deep insights on demographics, authenticity, engagement, and brand alignment.' 
              },
              { 
                title: 'Collaborative Workflows', 
                icon: <Layers size={32} />, 
                desc: 'Manage outreach, negotiation, contracts, and campaign tracking — all in one place.' 
              }
            ].map((feature, idx) => (
              <FadeInSection key={idx} delay={idx * 150}>
                <div className="group h-full p-10 bg-salon-black border border-white/5 hover:border-salon-gold/50 transition-all duration-500 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-salon-gold">
                     {feature.icon}
                   </div>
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

      {/* 4. SOCIAL PROOF / LOGO WALL */}
      <section className="py-24 border-b border-white/5 bg-salon-black">
        <div className="container mx-auto text-center px-6">
          <FadeInSection>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-12">Trusted by modern brands & agencies</p>
            <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-30">
              {['VOGUE', 'WIRED', 'FORBES', 'LVMH', 'SONY', 'TESLA'].map((logo, i) => (
                <span key={i} className="text-2xl md:text-3xl font-serif font-bold tracking-widest cursor-default hover:text-white transition-colors">{logo}</span>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 5. DATA HIGHLIGHTS */}
      <section className="py-32 px-6 md:px-12 bg-salon-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="container mx-auto relative z-10">
           <SectionHeader number="03" title="The Impact" />
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
             {[
               { val: "82%", label: "Higher Engagement", sub: "with creator-led content vs traditional ads" },
               { val: "39%", label: "Faster Execution", sub: "from initial outreach to campaign launch" },
               { val: "3x", label: "More Efficient", sub: "creator matching using our AI models" }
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
          <SectionHeader number="04" title="Methodology" />
          
          <div className="space-y-24">
             {[
               { step: "01", title: "Search", desc: "Use natural language to describe your ideal brand partner. Our system scans millions of profiles instantly.", icon: <Search/> },
               { step: "02", title: "Analyze", desc: "Review comprehensive data dossiers including audience demographics, brand affinity, and risk factors.", icon: <BarChart3/> },
               { step: "03", title: "Collaborate", desc: "Send offers, negotiate terms, and manage deliverables through our secure, integrated workspace.", icon: <Briefcase/> }
             ].map((item, i) => (
               <FadeInSection key={i} delay={i * 100}>
                 <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-24 group">
                    <div className="w-full md:w-1/3 border-t border-white/10 pt-4 md:border-t-0 md:pt-0">
                       <span className="text-6xl font-serif italic text-salon-gold opacity-20 group-hover:opacity-100 transition-opacity duration-500">{item.step}</span>
                    </div>
                    <div className="w-full md:w-2/3 flex flex-col md:flex-row gap-8 items-start md:items-center">
                       <div className="p-4 rounded-full border border-white/10 text-salon-gold bg-white/5">
                         {item.icon}
                       </div>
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

      {/* 7. CREATOR SPOTLIGHT (AI Demo) */}
      <section className="py-32 px-6 md:px-12 bg-salon-black border-b border-white/5">
         <div className="container mx-auto">
           <FadeInSection>
             <SectionHeader number="05" title="The Network" />
             <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <h2 className="text-4xl font-serif italic max-w-xl">
                  Curated talent from the <span className="text-salon-gold">global avant-garde</span>.
                </h2>
                <button className="text-[10px] uppercase tracking-widest border-b border-white/30 pb-1 hover:text-salon-gold hover:border-salon-gold transition-colors">
                  View Creator Index
                </button>
             </div>
           </FadeInSection>

           {/* Re-using AI Search as part of the spotlight section to show "tech" */}
           <FadeInSection delay={200}>
             <AISearch influencers={INFLUENCERS} />
           </FadeInSection>
           
           {/* Mini Cards */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              {INFLUENCERS.map((item, idx) => (
                <FadeInSection key={item.id} delay={300 + (idx * 100)}>
                  <div className="group relative aspect-[3/4] overflow-hidden cursor-pointer">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                    />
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

      {/* 8. FINAL CTA */}
      <section className="py-40 px-6 md:px-12 bg-white text-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
           <FadeInSection>
             <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
               Ready to discover your next <br/> <span className="font-serif italic text-salon-gold-dark">top creator?</span>
             </h2>
             <p className="text-xl font-light text-gray-600 mb-12 max-w-2xl mx-auto">
               Join the early access list and get priority onboarding to the Salon platform.
             </p>
             
             <div className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your work email" 
                  className="flex-grow bg-transparent border-b-2 border-black/20 py-3 text-lg outline-none placeholder-gray-400 text-black focus:border-black transition-colors" 
                />
                <button className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-gold hover:text-black transition-colors whitespace-nowrap">
                  Get Early Access
                </button>
             </div>
             <p className="mt-8 text-[10px] text-gray-400 uppercase tracking-widest">Limited availability for Q4 2024</p>
           </FadeInSection>
        </div>
      </section>

      <Marquee />
    </Layout>
  );
};

export default App;