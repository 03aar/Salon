import React, { useEffect, useRef, useState } from 'react';
import Layout from './components/Layout';
import Marquee from './components/Marquee';
import AISearch from './components/AISearch';
import { Influencer } from './types';
import { 
  ArrowRight, BarChart3, Zap, 
  Search, Layers, Briefcase, CheckCircle2, 
  ChevronRight, Fingerprint, Globe, Users,
  Mail, MapPin, ArrowUpRight
} from 'lucide-react';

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
  },
  {
    id: '4',
    name: 'Davide Russo',
    handle: '@davide.art',
    category: 'Art & Design',
    followers: '850K',
    image: 'https://picsum.photos/id/103/800/800',
    description: 'Contemporary art curation and gallery walk-throughs.'
  },
  {
    id: '5',
    name: 'Yuki Tanaka',
    handle: '@yuki.travel',
    category: 'Travel',
    followers: '3.1M',
    image: 'https://picsum.photos/id/122/800/800',
    description: 'Luxury off-grid travel experiences in Asia.'
  },
  {
    id: '6',
    name: 'James Chen',
    handle: '@chen.finance',
    category: 'Finance',
    followers: '1.8M',
    image: 'https://picsum.photos/id/15/800/800',
    description: 'Macro-economics and venture capital insights for Gen Z.'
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
              <button 
                onClick={() => onNavigate('early-access')}
                className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:bg-salon-gold transition-colors flex items-center justify-center gap-2 group"
              >
                Get Early Access <ArrowRight size={14} className="transition-transform group-hover:translate-x-1"/>
              </button>
              <button 
                onClick={() => onNavigate('platform')}
                className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-[10px] hover:border-salon-gold hover:text-salon-gold transition-colors flex items-center justify-center"
              >
                See How It Works
              </button>
            </div>
          </FadeInSection>
        </div>

        <div className="lg:col-span-4 flex justify-end">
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

    {/* 2. PROBLEM STATEMENT */}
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
              {["Too many fragmented platforms", "Not enough verifiable data", "Hard to distinguish real influence from noise"].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-gray-400 font-light">
                  <span className="w-1.5 h-1.5 bg-salon-gold rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
            <button onClick={() => onNavigate('platform')} className="text-[10px] font-bold uppercase tracking-widest text-salon-gold hover:text-white transition-colors flex items-center gap-2">
              Start Discovering Creators <ChevronRight size={14}/>
            </button>
          </FadeInSection>
          <FadeInSection delay={200} className="relative h-full min-h-[400px] flex items-center justify-center">
             <div className="relative w-full max-w-md">
               <div className="absolute top-0 right-0 w-32 h-32 border border-white/10 rounded-full animate-pulse-slow"></div>
               <div className="absolute bottom-10 left-10 w-24 h-24 border border-salon-gold/20 rounded-full"></div>
               <div className="bg-[#0A0A0A] border border-white/10 p-8 relative z-10 backdrop-blur-sm">
                 <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                   <span className="text-xs text-gray-500 uppercase">Verification Status</span>
                   <span className="text-xs text-green-500 flex items-center gap-1"><CheckCircle2 size={12}/> Verified</span>
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm"><span className="text-gray-400">Audience Authenticity</span><span className="text-white font-mono">98.2%</span></div>
                    <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden"><div className="h-full bg-salon-gold w-[98%]"></div></div>
                    <div className="flex justify-between items-center text-sm pt-2"><span className="text-gray-400">Engagement Rate</span><span className="text-white font-mono">4.8%</span></div>
                     <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden"><div className="h-full bg-white w-[60%]"></div></div>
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
            { title: 'AI Discovery', icon: <Fingerprint size={32} />, desc: 'Find creators across all niches with smart filters and machine learning recommendations.' },
            { title: 'Audience Analytics', icon: <BarChart3 size={32} />, desc: 'Get deep insights on demographics, authenticity, engagement, and brand alignment.' },
            { title: 'Collaborative Workflows', icon: <Layers size={32} />, desc: 'Manage outreach, negotiation, contracts, and campaign tracking — all in one place.' }
          ].map((feature, idx) => (
            <FadeInSection key={idx} delay={idx * 150}>
              <div onClick={() => onNavigate('platform')} className="group h-full p-10 bg-salon-black border border-white/5 hover:border-salon-gold/50 transition-all duration-500 relative overflow-hidden cursor-pointer">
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

    {/* 4. LOGO WALL */}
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
                Curated talent from the <span className="text-salon-gold">global avant-garde</span>.
              </h2>
              <button onClick={() => onNavigate('creators')} className="text-[10px] uppercase tracking-widest border-b border-white/30 pb-1 hover:text-salon-gold hover:border-salon-gold transition-colors">
                View Creator Index
              </button>
           </div>
         </FadeInSection>
         <FadeInSection delay={200}>
           <AISearch influencers={INFLUENCERS} />
         </FadeInSection>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {INFLUENCERS.slice(0, 3).map((item, idx) => (
              <FadeInSection key={item.id} delay={300 + (idx * 100)}>
                <div onClick={() => onNavigate('creators')} className="group relative aspect-[3/4] overflow-hidden cursor-pointer">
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
             Ready to discover your next <br/> <span className="font-serif italic text-salon-gold-dark">top creator?</span>
           </h2>
           <p className="text-xl font-light text-gray-600 mb-12 max-w-2xl mx-auto">
             Join the early access list and get priority onboarding to the Salon platform.
           </p>
           <button onClick={() => onNavigate('early-access')} className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest text-[10px] hover:bg-salon-gold hover:text-black transition-colors whitespace-nowrap">
             Get Early Access
           </button>
           <p className="mt-8 text-[10px] text-gray-400 uppercase tracking-widest">Limited availability for Q4 2024</p>
         </FadeInSection>
      </div>
    </section>
  </>
);

const ManifestoPage = () => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto max-w-4xl">
      <FadeInSection>
        <SectionHeader number="M" title="Manifesto" />
        <h1 className="text-6xl md:text-8xl font-serif italic text-white mb-16 leading-none">
          The Golden Age <br/><span className="text-salon-gold">of Influence.</span>
        </h1>
        <div className="space-y-8 text-xl md:text-2xl font-light leading-relaxed text-gray-300">
          <p>We believe in the power of the individual. The decentralized economy is not just a trend; it is the fundamental shift of our generation.</p>
          <p>For too long, connection has been commoditized by algorithms that favor noise over signal. Salon exists to restore the art of curation to the digital landscape.</p>
          <p className="text-white font-serif italic border-l-2 border-salon-gold pl-6 py-2">"True influence is not about volume. It is about resonance."</p>
          <p>We are building the infrastructure for the next era of media—where brands and creators meet as equals, backed by data, verified by trust, and amplified by technology.</p>
        </div>
        <div className="mt-24 pt-12 border-t border-white/10 flex justify-between items-end">
           <div className="text-[10px] uppercase tracking-widest text-gray-500">San Francisco, CA</div>
           <div className="font-serif italic text-2xl">Salon Technologies</div>
        </div>
      </FadeInSection>
    </div>
  </section>
);

const PlatformPage = () => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-charcoal">
    <div className="container mx-auto">
      <FadeInSection>
        <SectionHeader number="P" title="The Platform" />
        <div className="mb-24">
          <h1 className="text-6xl font-bold mb-6">Engineered for <span className="text-salon-gold">Scale.</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl">Our unified architecture combines proprietary AI with enterprise-grade workflow tools.</p>
        </div>
      </FadeInSection>

      <div className="space-y-32">
        {[
          { title: "Discovery Engine", desc: "Identify rising stars before they break. Our neural networks analyze velocity, engagement quality, and audience sentiment.", icon: <Search size={40}/>, image: "https://picsum.photos/id/1/1200/600" },
          { title: "Predictive Analytics", desc: "Forecast campaign ROI with 94% accuracy based on historical performance data and real-time market trends.", icon: <BarChart3 size={40}/>, image: "https://picsum.photos/id/20/1200/600" },
          { title: "Smart Contracts", desc: "Automate payments, rights management, and deliverables with integrated legal frameworks designed for the creator economy.", icon: <Briefcase size={40}/>, image: "https://picsum.photos/id/3/1200/600" }
        ].map((feat, i) => (
          <FadeInSection key={i} delay={i*100}>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                   <div className="text-salon-gold mb-6">{feat.icon}</div>
                   <h2 className="text-4xl font-bold mb-4">{feat.title}</h2>
                   <p className="text-gray-400 text-lg leading-relaxed mb-8">{feat.desc}</p>
                   <ul className="space-y-4 mb-8">
                      {['Real-time data', 'API Access', 'White-glove support'].map((item, j) => (
                        <li key={j} className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-gray-500">
                          <div className="w-1 h-1 bg-white rounded-full"></div> {item}
                        </li>
                      ))}
                   </ul>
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

const CreatorsPage = () => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto">
      <FadeInSection>
        <SectionHeader number="C" title="Creator Index" />
        <h1 className="text-5xl md:text-7xl font-serif italic mb-12">The <span className="text-salon-gold">Index</span></h1>
      </FadeInSection>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                <p className="text-gray-400 font-light text-sm mb-6 h-12">{inf.description}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                  <span className="text-xs uppercase tracking-widest text-gray-600">Reach</span>
                  <span className="text-white font-bold">{inf.followers}</span>
                </div>
              </div>
            </div>
          </FadeInSection>
        ))}
      </div>
    </div>
  </section>
);

const FirmPage = () => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto">
      <FadeInSection>
         <SectionHeader number="F" title="The Firm" />
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
            <div>
              <h1 className="text-6xl font-serif italic mb-8">Building the <br/> future of media.</h1>
            </div>
            <div className="text-xl text-gray-400 font-light leading-relaxed">
              <p className="mb-6">Salon was founded by a team of engineers, designers, and data scientists from Silicon Valley's top firms. We are backed by world-class investors who share our vision.</p>
              <p>We are headquartered in San Francisco with offices in New York, London, and Tokyo.</p>
            </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {['Sarah Jenkins / CEO', 'David Chang / CTO', 'Elena Ross / Head of Product'].map((person, i) => (
              <FadeInSection key={i} delay={i * 100}>
                 <div className="aspect-[3/4] bg-gray-900 mb-6 grayscale relative overflow-hidden group">
                    <img src={`https://picsum.photos/id/${100 + i}/600/800`} className="object-cover w-full h-full" alt=""/>
                 </div>
                 <h3 className="text-lg font-bold text-white uppercase tracking-widest mb-1">{person.split(' / ')[0]}</h3>
                 <p className="text-xs text-salon-gold font-bold uppercase tracking-widest">{person.split(' / ')[1]}</p>
              </FadeInSection>
            ))}
         </div>
      </FadeInSection>
    </div>
  </section>
);

const CareersPage = () => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto max-w-4xl">
       <SectionHeader number="Cr" title="Careers" />
       <h1 className="text-5xl font-bold mb-16">Join the <span className="text-salon-gold">Vanguard.</span></h1>
       <div className="space-y-6">
         {[
           { role: "Senior Machine Learning Engineer", loc: "San Francisco", type: "Engineering" },
           { role: "Founding Product Designer", loc: "New York / Remote", type: "Design" },
           { role: "Head of Creator Partnerships", loc: "Los Angeles", type: "Operations" },
           { role: "Enterprise Account Executive", loc: "London", type: "Sales" }
         ].map((job, i) => (
           <FadeInSection key={i} delay={i * 50}>
             <div className="group flex flex-col md:flex-row md:items-center justify-between p-8 border border-white/10 hover:border-salon-gold hover:bg-white/5 transition-all cursor-pointer">
                <div>
                   <h3 className="text-xl font-bold text-white mb-2 group-hover:text-salon-gold transition-colors">{job.role}</h3>
                   <div className="flex gap-4 text-xs text-gray-500 uppercase tracking-widest">
                      <span>{job.type}</span>
                      <span>•</span>
                      <span>{job.loc}</span>
                   </div>
                </div>
                <ArrowRight className="hidden md:block text-gray-600 group-hover:text-white transition-colors"/>
             </div>
           </FadeInSection>
         ))}
       </div>
    </div>
  </section>
);

const ContactPage = () => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto max-w-4xl">
       <SectionHeader number="Ct" title="Contact" />
       <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-bold mb-8">Get in Touch</h1>
            <p className="text-gray-400 mb-12">For enterprise inquiries, press, or partnership opportunities.</p>
            
            <div className="space-y-8">
               <div className="flex items-start gap-4">
                 <MapPin className="text-salon-gold mt-1"/>
                 <div>
                   <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Headquarters</h4>
                   <p className="text-gray-400 text-sm">415 Mission Street<br/>San Francisco, CA 94105</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <Mail className="text-salon-gold mt-1"/>
                 <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-2">Email</h4>
                    <p className="text-gray-400 text-sm">hello@salon.tech</p>
                    <p className="text-gray-400 text-sm">press@salon.tech</p>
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

const DocsPage = () => (
  <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-salon-black">
    <div className="container mx-auto max-w-3xl text-center">
       <SectionHeader number="D" title="Documentation" />
       <div className="border border-white/10 p-12 bg-[#080808]">
          <Layers className="mx-auto text-salon-gold mb-6" size={48}/>
          <h1 className="text-3xl font-bold mb-4">API Documentation</h1>
          <p className="text-gray-400 mb-8">Access our full developer portal to integrate Salon intelligence into your stack.</p>
          <button className="border border-white/20 text-white px-8 py-3 font-bold uppercase tracking-widest text-[10px] hover:border-salon-gold hover:text-salon-gold transition-colors">
             View API Reference
          </button>
       </div>
    </div>
  </section>
);

const EarlyAccessPage = () => (
   <section className="min-h-screen flex items-center justify-center px-6 bg-salon-black relative overflow-hidden">
     <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
     <div className="relative z-10 w-full max-w-md p-8 md:p-12 border border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="text-center mb-8">
           <div className="inline-block w-2 h-2 bg-salon-gold rounded-full mb-4 animate-pulse"></div>
           <h2 className="text-3xl font-serif italic text-white mb-2">Request Access</h2>
           <p className="text-gray-400 text-sm">Join the waitlist for Q4 2024.</p>
        </div>
        <form className="space-y-4">
           <input type="text" placeholder="Full Name" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           <input type="email" placeholder="Work Email" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           <input type="text" placeholder="Company" className="w-full bg-black/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-salon-gold outline-none transition-colors" />
           <button className="w-full bg-salon-gold text-black font-bold uppercase tracking-widest text-[10px] py-4 hover:bg-white transition-colors">
             Submit Request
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
      case 'manifesto': return <ManifestoPage />;
      case 'platform': return <PlatformPage />;
      case 'creators': return <CreatorsPage />;
      case 'firm': return <FirmPage />;
      case 'careers': return <CareersPage />;
      case 'contact': return <ContactPage />;
      case 'docs': return <DocsPage />;
      case 'early-access': return <EarlyAccessPage />;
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