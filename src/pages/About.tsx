import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Sparkles,
  TrendingUp,
  Zap,
  ArrowRight,
  Shield,
  HelpCircle,
  Eye,
  Compass,
  GitMerge,
  Server,
  Users,
  Layers3,
  Minimize2,
  Maximize2,
  AlertTriangle,
  Flame,
  LineChart,
  Lightbulb,
  HeartHandshake,
  Check,
  Expand,
  ArrowUpRight,
  Workflow,
  Linkedin
} from 'lucide-react';
import { HARRIS_LINKEDIN } from '../identity';


interface TeamMember {
  name: string;
  role: string;
  tagline: string;
  experience: string;
  passion: string;
  story: string;
  icon: React.ComponentType<any>;
  gradColor: string;
  /* Photo path under /assets ,  files already exist in the repo and were used
     on the previous site. */
  photo?: string;
  group: 'Core Leadership' | 'Operations & Growth' | 'Advisory Board';
  /* Personal LinkedIn. Rendered as a real anchor rather than living only in
     JSON-LD: structured data tells a crawler two profiles are the same person,
     but an actual outbound link is the signal users and crawlers both follow.
     Only added for people who have confirmed the URL is current. */
  linkedin?: string;
}

export default function AboutPage() {
  const [activeStoryChapter, setActiveStoryChapter] = useState<number>(0);
  const [selectedNameNode, setSelectedNameNode] = useState<string>('understanding');
  const [selectedTeamMember, setSelectedTeamMember] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const storyChapters = [
  {
    "title": "What we saw",
    "subtitle": "The end of a shift",
    "text": "Supervisors were piecing together reports after the shift had finished.",
    "subtext": "By the time the delay showed up on paper, the chance to fix it that day had passed."
  },
  {
    "title": "Where the answer was",
    "subtitle": "Records people already kept",
    "text": "A job sheet held the timings. A shift note explained why the line waited.",
    "subtext": "Together they told a story neither record could tell on its own."
  },
  {
    "title": "What was missing",
    "subtitle": "The next decision",
    "text": "A chart could show that output had fallen.",
    "subtext": "The team still needed to know which problem to tackle first."
  },
  {
    "title": "Why we built Inshira",
    "subtitle": "A tool for the shift team",
    "text": "We wanted manufacturers to be able to use those records alongside the knowledge of the people doing the work.",
    "subtext": "That became Inshira: a product for finding losses, testing changes and checking what lasts."
  }
];

  const nameNodes = {
    understanding: {
      title: 'Expanding Understanding',
      definition: 'Translating abstract PLC micro-currents and fragmented ERP batches into a unified, high-fidelity timeline.',
      visualText: 'Siloed Logs → Actionable Causal Graph',
      impact: 'Eliminates unlogged micro-stoppages by matching actual runs directly against design constraints.'
    },
    possibilities: {
      title: 'Expanding Possibilities',
      definition: 'Opening access to continuous improvement strategies that were previously restricted to massive multinational conglomerates.',
      visualText: 'Zero-Hardware Overlay Technology',
      impact: 'Enables high-mix mid-market manufacturers to confidently bid on and secure high-margin commercial batches.'
    },
    potential: {
      title: 'Expanding Operational Potential',
      definition: 'Finding where existing equipment has time available for more work.',
      visualText: 'Asset Extension & Thermal Tuning',
      impact: 'Translates thermal stability recommendations into instant waste and scrap prevention.'
    },
    human: {
      title: 'Expanding Human Capability',
      definition: 'Supporting operators with explainable artificial intelligence that honors and preserves floor tribal knowledge.',
      visualText: 'Operator-in-the-Loop Collaboration',
      impact: 'Provides trusted, localized step-by-step instructions that align engineer expertise with digital insights.'
    }
  };

  const teamMembers: TeamMember[] = [
    {
      name: 'Dr. Mohammad Harris',
      role: 'Managing Director & Founder',
      tagline: 'Sustainable manufacturing, AI, and engineering leadership.',
      experience: 'PhD, MRes, BEng (Hons), FHEA, MIET. Published across circular manufacturing, agile manufacturing, and machine learning for thermal and production systems.',
      passion: 'Making stage-level loss diagnostics accessible to manufacturers without enterprise budgets.',
      story: 'Inshira grew out of peer-reviewed research into circular manufacturing and machine learning for production systems, applied to the SMEs that rarely get access to it.',
      icon: Cpu,
      gradColor: 'from-teal-500/10 to-blue-500/5',
      photo: '/assets/FLARE 2026 051.JPG',
      group: 'Core Leadership',
      linkedin: HARRIS_LINKEDIN
    },
    {
      name: 'Fatema Tuj Jahura',
      role: 'Executive Assistant & Operations Support',
      tagline: 'Supports operations, coordination, and execution.',
      experience: 'MSc, BSc. Coordinates day-to-day operations and delivery across the business.',
      passion: 'Keeping delivery organised so engineering work reaches manufacturers on time.',
      story: 'Holds the operational thread across projects, partners, and programmes.',
      icon: Workflow,
      gradColor: 'from-amber-500/10 to-orange-500/5',
      photo: '/assets/fatema.jpeg',
      group: 'Operations & Growth'
    },
    {
      name: 'Van Nguyen',
      role: 'Market Development Lead (Vietnam)',
      tagline: 'Leads market development and manufacturer engagement.',
      experience: 'MSc, BSc. Builds manufacturer relationships and market presence across Vietnam and the wider region.',
      passion: 'Bringing loss diagnostics to fast-growing manufacturing bases in South East Asia.',
      story: 'Connects Inshira’s diagnostics work to manufacturers operating in high-growth export markets.',
      icon: Database,
      gradColor: 'from-emerald-500/10 to-teal-500/5',
      photo: '/assets/van.jpeg',
      group: 'Operations & Growth'
    },
    {
      name: 'Professor Hongwei Wu',
      role: 'University of Hertfordshire',
      tagline: 'Advises on sustainable manufacturing and energy systems.',
      experience: 'FIMechE, FRAeS, FEI. Research leadership in thermal engineering, energy systems, and sustainable manufacturing.',
      passion: 'Grounding industrial software in validated engineering science.',
      story: 'Co-author on the SHIF Framework work underpinning Inshira’s approach to circular manufacturing.',
      icon: Shield,
      gradColor: 'from-indigo-500/10 to-cyan-500/5',
      photo: '/assets/hwu.jpg',
      group: 'Advisory Board'
    },
    {
      name: 'Puja Hazlehurst',
      role: 'Ex-Caeli Nova & Rolls-Royce',
      tagline: 'Advises on product engineering and scale.',
      experience: 'FIMechE, CEng, MEng. Product engineering leadership across aerospace and advanced manufacturing.',
      passion: 'Turning engineering prototypes into products that scale.',
      story: 'Advises on productisation and the engineering discipline needed to scale reliably.',
      icon: Workflow,
      gradColor: 'from-rose-500/10 to-orange-500/5',
      photo: '/assets/Puja.jpg',
      group: 'Advisory Board'
    },
    {
      name: 'Dr. Saed Hussain',
      role: 'Fractional CTO',
      tagline: 'Advises on AI and optimisation.',
      experience: 'PhD, BEng (Hons). Applied AI and optimisation across defence, aerospace, and enterprise software.',
      passion: 'Optimisation methods that hold up against messy real-world industrial data.',
      story: 'Advises on the causal and optimisation methods behind Inshira’s diagnostics.',
      icon: Cpu,
      gradColor: 'from-violet-500/10 to-blue-500/5',
      photo: '/assets/saed.jpeg',
      group: 'Core Leadership'
    }
  ];

  /* ==========================================================================
     PEER-REVIEWED RESEARCH ,  ported from the previous site's Research section.
     These DOI links carry real SEO value and external authority; they were
     absent from the AI Studio draft.
     ========================================================================== */
  const publications = [
    {
      title: 'SHIF Framework ,  Circular Manufacturing in Heat Sink Development',
      citation: 'Harris & Wu, Journal of Cleaner Production, 2025',
      doi: 'https://doi.org/10.1016/j.jclepro.2025.146731'
    },
    {
      title: 'Agile manufacturing and machine learning for heat transfer',
      citation: 'Harris, Babar & Wu, International Journal of Heat and Mass Transfer, 2024',
      doi: 'https://doi.org/10.1016/j.ijheatmasstransfer.2024.126581'
    },
    {
      title: 'Design for manufacturing, numerical simulation, and machine learning',
      citation: 'Harris, Wu et al., Thermal Science and Engineering Progress, 2024',
      doi: 'https://doi.org/10.1016/j.tsep.2024.102606'
    },
    {
      title: 'Engine Mass Airflow Sensor Production via TQM, TPM, and Machine Learning',
      citation: 'Harris, Operations Research Forum, 2021',
      doi: 'https://doi.org/10.1007/s43069-021-00102-y'
    },
    {
      title: 'Integration of Industry 4.0 and IoT in the Automotive Sectors',
      citation: 'Harris, Ndiaye & Farrell, SAE Technical Paper, 2020',
      doi: 'https://doi.org/10.4271/2020-01-5079'
    }
  ];

  return (
    <div id="about-premium-story-page" className="space-y-24 pt-8 pb-20 relative overflow-hidden">
      
      {/* Living Animated Background Grid Environment */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[450px] h-[450px] bg-teal-500/5 rounded-full blur-[140px] animate-pulse-slow"></div>
        <div className="absolute bottom-[20%] right-[5%] w-[550px] h-[550px] bg-indigo-500/5 rounded-full blur-[160px]"></div>
      </div>

      {/* Cinematic Hero Header */}
      <section id="about-hero" className="inshira-hero inshira-hero-art relative space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono text-[12px] uppercase tracking-widest block mx-auto font-bold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <a href="#about-team-roster">Meet the team</a>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight max-w-4xl leading-tight"
        >
          The people and story behind <br />
          <span className="text-[#226353]">
            Inshira
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-sans text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed"
        >
          We build operational intelligence software for manufacturers. It brings the records you already keep together with what your shift team knows.
        </motion.p>
      </section>

      {/* Chapter 1: Interactive Storytelling (Scrolling / Transforming Chapter Selection) */}
      <section id="about-storytelling-chapters" className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center sm:text-left mb-10 space-y-2">
          <span className="font-mono text-[12px] text-teal-400 uppercase tracking-widest block font-bold">
            Chapter I
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wider">
            Our Story: Born from Floor Friction
          </h2>
          <p className="font-sans text-xs text-slate-400 max-w-2xl">
            Click through our operational timeline to trace how solving physical challenges led to the creation of Inshira.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Timeline Nav Column */}
          <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
            {storyChapters.map((chap, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStoryChapter(idx)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  activeStoryChapter === idx
                    ? 'bg-gradient-to-r from-teal-950/20 to-indigo-950/20 border-teal-500/40 text-white shadow-xl shadow-teal-500/5'
                    : 'bg-[#0b0b0b]/40 border-white/5 text-slate-500 hover:border-white/10 hover:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                    activeStoryChapter === idx ? 'bg-teal-500 text-slate-950' : 'bg-white/5 text-slate-400'
                  }`}>
                    0{idx + 1}
                  </span>
                  <span className="font-display text-xs font-bold uppercase tracking-wider">
                    {chap.title}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Detailed Narrative Stage */}
          <div className="lg:col-span-8 flex flex-col justify-between p-6 sm:p-10 bg-[#080808]/90 border border-white/5 rounded-2xl relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-teal-500/5 rounded-full blur-[90px] pointer-events-none"></div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStoryChapter}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 relative z-10"
              >
                <span className="font-mono text-[12px] text-teal-400 uppercase tracking-widest block font-bold">
                  {storyChapters[activeStoryChapter].subtitle}
                </span>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white uppercase tracking-tight">
                  {storyChapters[activeStoryChapter].title}
                </h3>

                <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed font-semibold">
                  {storyChapters[activeStoryChapter].text}
                </p>

                <p className="font-sans text-xs text-slate-400 leading-relaxed">
                  {storyChapters[activeStoryChapter].subtext}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Progress Line */}
            <div className="border-t border-white/5 pt-6 mt-8 flex items-center justify-between text-[12px] font-mono text-slate-500 relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
                <span>Active Reading Step: Chapter 0{activeStoryChapter + 1} of 04</span>
              </div>
              <button 
                onClick={() => setActiveStoryChapter((prev) => (prev + 1) % 4)}
                className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 font-bold uppercase"
              >
                Next Chapter
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Chapter 2: The Meaning Behind Our Name (MEMORABLE MOMENT) */}
      <section id="about-name-expansion" className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 sm:p-12 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-500/20 to-transparent"></div>
          
          {/* Expansion Description Block */}
          <div className="lg:col-span-5 space-y-6 relative z-10">
            <div className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-400"></span>
              <span className="font-mono text-[12px] text-teal-400 font-bold uppercase tracking-widest">
                The Origin Story
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight leading-tight">
              THE MEANING BEHIND OUR NAME
            </h2>

            <p className="font-sans text-sm text-slate-300 leading-relaxed">
              <strong>"Inshira"</strong> is inspired by the Arabic word for expansion. It represents expanding possibilities, expanding understanding, expanding operational potential, and expanding human capability through technology.
            </p>

            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              For us, expansion means giving the people who run a factory more room to act on what they know.
            </p>

            {/* Selector Node Description Panel */}
            <div className="p-4 bg-[#0d0d0d] border border-white/5 rounded-xl space-y-2">
              <span className="font-mono text-[12px] text-teal-400 font-bold uppercase block tracking-wider">
                {nameNodes[selectedNameNode as keyof typeof nameNodes].title}
              </span>
              <p className="font-sans text-xs text-slate-300 leading-relaxed">
                {nameNodes[selectedNameNode as keyof typeof nameNodes].definition}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[12px] font-mono text-slate-500">
                <span>{nameNodes[selectedNameNode as keyof typeof nameNodes].visualText}</span>
              </div>
            </div>
          </div>

          {/* Interactive Core Graphic (Memory Moment) */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center p-6 bg-slate-900/40 rounded-2xl border border-white/5 relative overflow-hidden min-h-[380px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              
              {/* Dynamic SVG Connection Lines linking central node to orbital buttons */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {/* Connector Top-Left */}
                <line 
                  x1="50%" y1="50%" x2="20%" y2="20%" 
                  stroke={selectedNameNode === 'understanding' ? '#00d1ff' : 'rgba(255,255,255,0.06)'} 
                  strokeWidth="2" 
                  className={selectedNameNode === 'understanding' ? 'animate-flow-dash' : ''}
                  style={{ strokeDasharray: '6 6' }}
                />
                {/* Connector Top-Right */}
                <line 
                  x1="50%" y1="50%" x2="80%" y2="20%" 
                  stroke={selectedNameNode === 'possibilities' ? '#00d1ff' : 'rgba(255,255,255,0.06)'} 
                  strokeWidth="2" 
                  className={selectedNameNode === 'possibilities' ? 'animate-flow-dash' : ''}
                  style={{ strokeDasharray: '6 6' }}
                />
                {/* Connector Bottom-Left */}
                <line 
                  x1="50%" y1="50%" x2="20%" y2="80%" 
                  stroke={selectedNameNode === 'potential' ? '#00d1ff' : 'rgba(255,255,255,0.06)'} 
                  strokeWidth="2" 
                  className={selectedNameNode === 'potential' ? 'animate-flow-dash' : ''}
                  style={{ strokeDasharray: '6 6' }}
                />
                {/* Connector Bottom-Right */}
                <line 
                  x1="50%" y1="50%" x2="80%" y2="80%" 
                  stroke={selectedNameNode === 'human' ? '#00d1ff' : 'rgba(255,255,255,0.06)'} 
                  strokeWidth="2" 
                  className={selectedNameNode === 'human' ? 'animate-flow-dash' : ''}
                  style={{ strokeDasharray: '6 6' }}
                />
                
                {/* Pulsing Outer Orbit Ring */}
                <circle cx="50%" cy="50%" r="42%" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1.5" />
              </svg>

              {/* Central Glowing Core Button (INSHIRA) */}
              <div className="absolute z-10 w-24 h-24 rounded-full bg-[#070707] border-2 border-teal-500/50 flex flex-col items-center justify-center text-center shadow-2xl shadow-teal-500/10">
                <span className="font-mono text-[12px] text-teal-400 font-bold tracking-widest block leading-none">CORE</span>
                <span className="font-display text-xs font-black text-white block mt-1 uppercase tracking-widest">INSHIRA</span>
                <span className="font-mono text-[12px] text-slate-500 block leading-none mt-1 animate-pulse">EXPANSION</span>
              </div>

              {/* Orbital Button 1: TOP-LEFT (Understanding / Data) */}
              <button
                onClick={() => setSelectedNameNode('understanding')}
                className={`absolute top-4 left-4 z-20 w-16 h-16 rounded-full flex flex-col items-center justify-center border transition-all select-none ${
                  selectedNameNode === 'understanding'
                    ? 'bg-teal-500/20 border-teal-400 text-teal-300 scale-110 shadow-lg shadow-teal-500/10'
                    : 'bg-[#080808]/90 border-white/5 text-slate-400 hover:border-white/20'
                }`}
              >
                <Database className="w-5 h-5 stroke-[1.5]" />
                <span className="font-mono text-[12px] mt-1 font-semibold uppercase tracking-wider">DATA</span>
              </button>

              {/* Orbital Button 2: TOP-RIGHT (Possibilities / Engineering) */}
              <button
                onClick={() => setSelectedNameNode('possibilities')}
                className={`absolute top-4 right-4 z-20 w-16 h-16 rounded-full flex flex-col items-center justify-center border transition-all select-none ${
                  selectedNameNode === 'possibilities'
                    ? 'bg-teal-500/20 border-teal-400 text-teal-300 scale-110 shadow-lg shadow-teal-500/10'
                    : 'bg-[#080808]/90 border-white/5 text-slate-400 hover:border-white/20'
                }`}
              >
                <Cpu className="w-5 h-5 stroke-[1.5]" />
                <span className="font-mono text-[12px] mt-1 font-semibold uppercase tracking-wider">ENGINEERING</span>
              </button>

              {/* Orbital Button 3: BOTTOM-LEFT (Potential / CI) */}
              <button
                onClick={() => setSelectedNameNode('potential')}
                className={`absolute bottom-4 left-4 z-20 w-16 h-16 rounded-full flex flex-col items-center justify-center border transition-all select-none ${
                  selectedNameNode === 'potential'
                    ? 'bg-teal-500/20 border-teal-400 text-teal-300 scale-110 shadow-lg shadow-teal-500/10'
                    : 'bg-[#080808]/90 border-white/5 text-slate-400 hover:border-white/20'
                }`}
              >
                <TrendingUp className="w-5 h-5 stroke-[1.5]" />
                <span className="font-mono text-[12px] mt-1 font-semibold uppercase tracking-wider">POTENTIAL</span>
              </button>

              {/* Orbital Button 4: BOTTOM-RIGHT (Human / People) */}
              <button
                onClick={() => setSelectedNameNode('human')}
                className={`absolute bottom-4 right-4 z-20 w-16 h-16 rounded-full flex flex-col items-center justify-center border transition-all select-none ${
                  selectedNameNode === 'human'
                    ? 'bg-teal-500/20 border-teal-400 text-teal-300 scale-110 shadow-lg shadow-teal-500/10'
                    : 'bg-[#080808]/90 border-white/5 text-slate-400 hover:border-white/20'
                }`}
              >
                <Users className="w-5 h-5 stroke-[1.5]" />
                <span className="font-mono text-[12px] mt-1 font-semibold uppercase tracking-wider">PEOPLE</span>
              </button>

            </div>
          </div>

        </div>
      </section>
      {/* Chapter 5: Meet the Team (Reused & Enhanced from inshira.co.uk) */}
      <figure className="relative flex flex-wrap items-center gap-5 rounded-2xl border border-emerald-400/40 bg-[#081526] p-6 text-white">
        <img src="/assets/FLARE%202026%20051.JPG" alt="Portrait of Dr Mohammad Harris" loading="lazy" className="size-24 rounded-xl object-cover object-top" />
        <figcaption><strong className="text-xl">Dr Mohammad Harris</strong><br />Founder and Managing Director, industrial AI and operational efficiency</figcaption>
      </figure>
      <section id="about-team-roster" className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center sm:text-left mb-10 space-y-2">
          <span className="font-mono text-[12px] text-teal-400 uppercase tracking-widest block font-bold">
            Our people
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wider">
            Minds Behind the Machines
          </h2>
          <p className="font-sans text-xs text-slate-400 max-w-2xl">
            Meet the people behind the product. Select a profile to read about their experience and what brought them to Inshira.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => {
            const MemberIcon = member.icon;
            const isSelected = selectedTeamMember === idx;
            return (
              <div
                key={idx}
                onMouseMove={handleMouseMove}
                onClick={() => setSelectedTeamMember(isSelected ? null : idx)}
                className={`glow-card rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden cursor-pointer transition-all ${
                  isSelected ? 'border-teal-500/50 bg-slate-900/50 scale-[1.02]' : 'hover:scale-[1.01]'
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Real photo where we have one, icon frame as fallback */}
                  <div className="relative w-14 h-14 rounded-2xl bg-slate-950 border border-white/10 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-15 bg-gradient-to-br from-teal-500 to-indigo-500"></div>
                    <div className="absolute inset-0 opacity-[0.06]"
                      style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '8px 8px' }}></div>
                    {member.photo ? (
                      <img
                        src={member.photo}
                        alt={`${member.name}, ${member.role} at Inshira Technologies`}
                        width={56}
                        height={56}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <MemberIcon className="w-6 h-6 text-teal-400 relative z-10 stroke-[1.5]" />
                    )}
                  </div>

                  <div>
                    <span className="font-mono text-[12px] text-slate-500 uppercase tracking-widest font-bold block mb-1">
                      {member.group}
                    </span>
                    <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider block">
                      {member.name}
                    </h3>
                    <span className="font-mono text-[12px] text-teal-400 uppercase tracking-widest font-bold">
                      {member.role}
                    </span>
                    <p className="font-sans text-[12px] text-slate-300 italic mt-2 leading-snug">
                      "{member.tagline}"
                    </p>
                  </div>

                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    {member.experience}
                  </p>

                  {/* The surrounding card is itself a click target (it expands
                      the bio), so this anchor must stop propagation or clicking
                      the link would also toggle the card underneath it. */}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="me noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
                      className="inline-flex items-center gap-1.5 min-h-[24px] px-2 py-1 -ml-2 rounded-lg font-mono text-[12px] font-bold uppercase tracking-wider text-slate-400 hover:text-teal-400 hover:bg-teal-500/10 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5 shrink-0" />
                      LinkedIn
                    </a>
                  )}

                </div>

                <div className="border-t border-white/5 pt-4 mt-4 space-y-2">
                  <div className="flex items-center justify-between text-[12px] font-mono text-slate-500">
                    <span>{isSelected ? 'Click to collapse' : 'Click to inspect passion'}</span>
                    <ArrowUpRight className={`w-3 h-3 transition-transform ${isSelected ? 'rotate-90 text-teal-400' : ''}`} />
                  </div>

                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-2.5 pt-2 border-t border-white/5"
                      >
                        <div className="p-3 bg-black/60 rounded-xl border border-teal-500/20">
                          <span className="font-mono text-[12px] text-teal-400 font-bold block uppercase tracking-wider mb-1">
                            Battle Passion & Problem
                          </span>
                          <p className="font-sans text-[12px] text-slate-200 font-semibold leading-relaxed">
                            {member.passion}
                          </p>
                        </div>
                        
                        <div className="p-2">
                          <span className="font-mono text-[12px] text-slate-500 font-bold block uppercase tracking-wider mb-0.5">
                            Our Origins
                          </span>
                          <p className="font-sans text-[13px] text-slate-400 leading-normal">
                            {member.story}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          RESEARCH ,  ported from the previous site. These outbound DOI links
          are a genuine authority signal and were missing from the draft.
          ==================================================================== */}
      <section id="about-research" className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center sm:text-left mb-10 space-y-2">
          <span className="font-mono text-[12px] text-teal-400 uppercase tracking-widest block font-bold">
            Evidence Base
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white uppercase tracking-wider">
            Built on Research
          </h2>
          <p className="font-sans text-xs text-slate-400 max-w-2xl">
            Peer-reviewed manufacturing and engineering work underpinning the platform.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {publications.map((paper, idx) => (
            <a
              key={idx}
              href={paper.doi}
              rel="noopener"
              target="_blank"
              className="group glow-card rounded-xl px-5 py-4 flex items-start gap-3 transition-all hover:border-teal-500/40 hover:translate-x-1"
            >
              <ArrowUpRight className="w-4 h-4 text-teal-400 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <div>
                <span className="font-sans text-[13px] font-semibold text-white group-hover:text-teal-400 transition-colors block leading-snug">
                  {paper.title}
                </span>
                <span className="font-mono text-[12px] text-slate-500 italic block mt-1">
                  {paper.citation}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <div className="relative text-center"><a href="/contact/" className="inline-flex rounded-xl bg-teal-400 px-6 py-3 font-bold text-slate-950">Book a diagnostic</a></div>

    </div>
  );
}
