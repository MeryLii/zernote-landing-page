import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, FileText, Database, Users, LineChart, LayoutTemplate,
  Target, CheckCircle2, ShieldCheck, PlayCircle, Quote, SlidersHorizontal, Layers,
  Lightbulb, ChevronDown, Check, X, UserCircle2, BarChart3, TrendingUp, Lock, Server, Shield
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Auto-scrolling presentation slides for the hero section
const Slideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    // Slide 1: Hypothesis & Quote (Neutral Ecology Theme)
    <div key="slide-1" className="h-[280px] flex flex-col justify-center">
      {/* Validated Hypothesis */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Check className="w-4 h-4 text-green-500" />
          <div className="text-xs text-zinc-300 font-medium">Hypothesis 1: Carbon footprint tracking drives daily app usage</div>
        </div>
        <div className="ml-6 relative">
          <div className="absolute left-[-11px] top-0 bottom-[-16px] w-px bg-zinc-800"></div>
          <div className="absolute left-[-11px] top-[14px] w-2 h-px bg-zinc-800"></div>
          <div className="bg-zinc-900/80 border border-zinc-800 rounded-md p-3 ml-2 relative group hover:border-zinc-600 transition-colors cursor-text">
            <Quote className="w-3 h-3 text-zinc-500 absolute -top-1.5 -left-1.5 bg-zinc-950 p-0.5 rounded-sm" />
            <p className="text-[10px] text-zinc-400 italic mb-2 leading-relaxed">
              "It's like closing my Apple Watch rings, but for the planet. Seeing my transportation footprint update in real-time each evening makes me want to bike to the office more."
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-blue-400/80 hover:text-blue-400 flex items-center gap-1 cursor-pointer">
                <PlayCircle className="w-2.5 h-2.5" /> Source: Sarah L., Eco-Initiative Interview #12 (18:42)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Refuted Hypothesis */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <X className="w-4 h-4 text-red-500" />
          <div className="text-xs text-zinc-300 font-medium">Hypothesis 2: Users want social leaderboards for tree planting</div>
        </div>
        <div className="ml-6 relative">
          <div className="absolute left-[-11px] top-[14px] w-2 h-px bg-zinc-800"></div>
          <div className="bg-zinc-900/30 border border-red-900/20 rounded-md p-2 ml-2">
            <p className="text-[10px] text-zinc-500 leading-relaxed">
              <strong className="text-zinc-400 font-medium">Invalidated:</strong> 85% of respondents described sustainability rankings as "performative" or "anxiety-inducing." They prefer private historical tracking.
            </p>
          </div>
        </div>
      </div>
    </div>,

    // Slide 2: Persona Representation
    <div key="slide-2" className="h-[280px] flex flex-col justify-center py-2">
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-zinc-800/50">
        <div className="flex items-center gap-2">
          <UserCircle2 className="w-4 h-4 text-purple-400" />
          <div className="text-xs text-zinc-300 font-medium uppercase tracking-wide">User Profile // Persona</div>
        </div>
        <div className="text-[9px] text-zinc-500">Project: EcoTracker</div>
      </div>

      <div className="flex gap-4 flex-1 mt-1">
        {/* Left Column */}
        <div className="w-[40%] flex flex-col gap-3">
          <div className="flex gap-3 items-center">
            <div className="w-12 h-12 rounded-full bg-zinc-800 border-2 border-zinc-700 flex items-center justify-center shrink-0">
               <span className="text-zinc-400 text-sm font-medium">SL</span>
            </div>
            <div className="space-y-1 w-full">
              <div className="flex justify-between items-end border-b border-zinc-800 pb-0.5">
                <span className="text-[9px] text-zinc-500">Name</span>
                <span className="text-[10px] text-zinc-300">Sarah L.</span>
              </div>
              <div className="flex justify-between items-end border-b border-zinc-800 pb-0.5">
                <span className="text-[9px] text-zinc-500">Age / Loc</span>
                <span className="text-[10px] text-zinc-300">28 / Urban</span>
              </div>
              <div className="flex justify-between items-end border-b border-zinc-800 pb-0.5">
                <span className="text-[9px] text-zinc-500">Job</span>
                <span className="text-[10px] text-zinc-300">Designer</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 mt-2">
             <div className="text-[9px] text-zinc-500 font-semibold tracking-wider">PSYCHOGRAPHICS</div>
             <div className="flex flex-wrap gap-1.5">
               <span className="text-[9px] px-1.5 py-0.5 rounded border border-purple-500/30 text-purple-400 bg-purple-500/10 hover:bg-purple-500/20 cursor-default transition-colors">Environmentally aware</span>
               <span className="text-[9px] px-1.5 py-0.5 rounded border border-zinc-700 text-zinc-400">Socially responsible</span>
               <span className="text-[9px] px-1.5 py-0.5 rounded border border-zinc-700 text-zinc-400">Introvert</span>
             </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 flex flex-col gap-3 border-l border-zinc-800/50 pl-4">
           <div>
             <div className="text-[9px] text-zinc-500 font-semibold tracking-wider mb-1.5">NEEDS / FRUSTRATIONS</div>
             <div className="bg-zinc-900/50 border border-zinc-800 rounded p-2">
               <p className="text-[10px] text-zinc-300 leading-relaxed">
                 Needs to track daily carbon offset effortlessly. <span className="text-red-400/90 font-medium">Frustrated by apps that force public sharing</span> or make eco-tracking feel like a competition.
               </p>
             </div>
           </div>

           <div className="flex gap-2 h-full">
             <div className="flex-1 flex flex-col justify-between">
               <div className="text-[9px] text-zinc-500 font-semibold tracking-wider mb-1">MOTIVATIONS</div>
               <div className="bg-zinc-900/30 border border-zinc-800/50 rounded p-2 space-y-1.5 flex-1">
                 <div className="flex flex-col gap-1">
                   <div className="flex justify-between items-center"><span className="text-[9px] text-zinc-400">Self-Actualization</span><span className="text-[8px] text-emerald-400">High</span></div>
                   <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden"><div className="w-[85%] h-full bg-emerald-500/70"></div></div>
                 </div>
                 <div className="flex flex-col gap-1 mt-1">
                   <div className="flex justify-between items-center"><span className="text-[9px] text-zinc-400">Social Belonging</span><span className="text-[8px] text-zinc-500">Low</span></div>
                   <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden"><div className="w-[20%] h-full bg-zinc-600"></div></div>
                 </div>
               </div>
             </div>

             <div className="flex-1 flex flex-col justify-between">
               <div className="text-[9px] text-zinc-500 font-semibold tracking-wider mb-1">BEHAVIOR & BRANDS</div>
               <div className="bg-zinc-900/30 border border-zinc-800/50 rounded p-2 flex-1 flex flex-col gap-2">
                 <div className="text-[9px] text-zinc-400">
                   <span className="text-zinc-300 font-medium border-b border-zinc-700 pb-0.5">Brand Loyal</span> / Impulsive
                 </div>
                 <div className="text-[10px] text-zinc-400 font-medium mt-auto">
                   Patagonia, Strava, Oatly
                 </div>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>,

    // Slide 3: Financial Chart
    <div key="slide-3" className="h-[280px] flex flex-col">
       <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-800/50">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          <div className="text-xs text-zinc-300 font-medium">TAM / SAM / SOM & Financial Projections</div>
        </div>
      </div>

      <div className="flex justify-between mb-6 px-2">
        <div>
          <div className="text-[9px] text-zinc-500 mb-0.5">Year 1 ARR</div>
          <div className="text-sm font-medium text-white">$1.7M</div>
        </div>
        <div>
          <div className="text-[9px] text-zinc-500 mb-0.5">Year 1 Burn</div>
          <div className="text-sm font-medium text-red-400/80">$1.06M</div>
        </div>
        <div>
          <div className="text-[9px] text-zinc-500 mb-0.5">Year 2 ARR</div>
          <div className="text-sm font-medium text-emerald-400">$4.2M</div>
        </div>
      </div>

      <div className="flex-1 border-b border-l border-zinc-800 relative flex items-end justify-around pb-0 pt-4 px-2">
         <div className="absolute top-4 left-0 w-full h-[1px] bg-zinc-800/50"></div>
         <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-800/50"></div>

         <div className="flex items-end gap-1.5 relative z-10 w-24 justify-center h-full">
            <div className="w-6 bg-blue-500/80 rounded-t-sm" style={{ height: '35%' }}></div>
            <div className="w-6 bg-orange-500/70 rounded-t-sm" style={{ height: '25%' }}></div>
            <div className="w-6 bg-emerald-500/70 rounded-t-sm" style={{ height: '15%' }}></div>
            <div className="absolute -bottom-5 text-[9px] text-zinc-500 w-full text-center">Year 1</div>
         </div>

         <div className="flex items-end gap-1.5 relative z-10 w-24 justify-center h-full">
            <div className="w-6 bg-blue-500/80 rounded-t-sm" style={{ height: '85%' }}></div>
            <div className="w-6 bg-orange-500/70 rounded-t-sm" style={{ height: '45%' }}></div>
            <div className="w-6 bg-emerald-500/70 rounded-t-sm" style={{ height: '40%' }}></div>
            <div className="absolute -bottom-5 text-[9px] text-zinc-500 w-full text-center">Year 2</div>
         </div>
      </div>
      <div className="flex gap-4 justify-center mt-7">
         <div className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500/80 rounded-sm"></div><span className="text-[8px] text-zinc-500">ARR</span></div>
         <div className="flex items-center gap-1"><div className="w-2 h-2 bg-orange-500/70 rounded-sm"></div><span className="text-[8px] text-zinc-500">Total Burn</span></div>
         <div className="flex items-center gap-1"><div className="w-2 h-2 bg-emerald-500/70 rounded-sm"></div><span className="text-[8px] text-zinc-500">Operating Surplus</span></div>
      </div>
    </div>
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="flex-1 bg-white/5 border border-white/10 rounded-lg p-5 relative overflow-hidden">
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-6 bg-zinc-400' : 'w-2 bg-zinc-800 cursor-pointer hover:bg-zinc-700'}`} onClick={() => setCurrentIndex(i)} />
          ))}
        </div>
        <div className="text-[10px] text-zinc-500 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 flex items-center gap-1 backdrop-blur-md">
           <SlidersHorizontal className="w-2.5 h-2.5" /> Fully Editable
        </div>
      </div>

      <div className="relative h-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            {slides[currentIndex]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-50 font-sans overflow-hidden relative">

      {/* BACKGROUND GRID SCENE */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-center">
        <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_40%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-white opacity-[0.03] blur-[120px] rounded-full pointer-events-none"></div>
      </div>

      {/* NAVBAR */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 w-full max-w-7xl mx-auto border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded-sm"></div>
          <span className="font-semibold tracking-tight text-white">Zernote</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#input-output" className="hover:text-white transition-colors">Input & Output</a>
          <a href="#roles" className="hover:text-white transition-colors">Stakeholders</a>
          <a href="#security" className="hover:text-white transition-colors">Security</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-zinc-400 hover:text-white transition-colors hidden md:block">Log in</button>
          <button className="text-sm font-medium bg-white text-black px-4 py-2 rounded-md hover:bg-zinc-200 transition-colors">
            Get started
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-32 pb-20 px-6 mx-auto max-w-7xl text-center">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-center">

          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-semibold tracking-tight max-w-4xl leading-[1.1] mb-6">
            You know the insights. We make them defensible.
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-zinc-400 max-w-2xl font-light mb-10 leading-relaxed">
            We don't do the research for you. You bring your initial conclusions, hypotheses, and raw interviews. Zernote instantly backs up your findings with exact quotes and formats them into an editable presentation tailored for your specific stakeholder.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-lg text-lg font-medium hover:bg-zinc-200 transition-colors w-full sm:w-auto justify-center">
              Back up your research
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

        </motion.div>

        {/* HERO ABSTRACT UI MOCKUP */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mt-20 mx-auto max-w-6xl rounded-xl border border-white/10 bg-zinc-900/40 backdrop-blur-xl p-2 shadow-2xl shadow-black/80 ring-1 ring-white/5"
        >
          <div className="rounded-lg border border-white/5 bg-zinc-950 overflow-hidden flex flex-col md:flex-row h-[460px]">
             {/* Left Panel: Inputs */}
             <div className="w-full md:w-[30%] border-r border-white/5 p-4 flex flex-col bg-zinc-950/80">
              <div className="flex items-center justify-between mb-4">
                 <div className="text-xs text-zinc-500 font-medium uppercase tracking-wider flex items-center gap-2">
                  <Database className="w-4 h-4" /> Your Inputs
                 </div>
              </div>

              <div className="space-y-3 flex-1 overflow-hidden relative">
                {/* Overlay gradient to fade out bottom items */}
                <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-zinc-950 to-transparent z-10 pointer-events-none"></div>

                <div className="p-3 rounded-md bg-zinc-900/50 border border-zinc-700 shadow-[0_0_15px_rgba(255,255,255,0.05)] flex gap-3 items-center">
                    <Lightbulb className="w-4 h-4 text-purple-400" />
                    <div className="text-sm text-zinc-100 font-medium">Your Initial Conclusions</div>
                </div>
                <div className="p-3 rounded-md bg-zinc-900/50 border border-zinc-800 flex gap-3 items-center">
                    <Target className="w-4 h-4 text-blue-400" />
                    <div className="text-sm text-zinc-300">Tested Hypotheses</div>
                </div>
                <div className="p-3 rounded-md bg-zinc-900/50 border border-transparent flex gap-3 items-center opacity-70">
                    <PlayCircle className="w-4 h-4 text-zinc-400" />
                    <div className="text-sm text-zinc-400">Raw Interviews</div>
                </div>
                <div className="p-3 rounded-md bg-zinc-900/50 border border-transparent flex gap-3 items-center opacity-70">
                    <FileText className="w-4 h-4 text-zinc-400" />
                    <div className="text-sm text-zinc-400">Messy Notes & Summaries</div>
                </div>
              </div>
            </div>

            {/* Middle: Synthesis Progress */}
            <div className="hidden lg:flex w-full md:w-[25%] border-r border-white/5 p-6 flex-col justify-center items-center relative overflow-hidden bg-zinc-950/50">
               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_0%,transparent_70%)]"></div>
               <div className="absolute w-[150%] h-[1px] top-1/2 left-[5%] bg-gradient-to-r from-transparent via-zinc-700 to-transparent shadow-[0_0_10px_rgba(255,255,255,0.1)]"></div>
               <div className="w-20 h-20 rounded-full border border-dashed border-zinc-700 flex items-center justify-center relative bg-zinc-950/80">
                 <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center animate-pulse border border-zinc-600 shadow-md shadow-white/5">
                   <ShieldCheck className="w-5 h-5 text-zinc-300" />
                 </div>
               </div>
               <p className="mt-6 text-xs text-zinc-400 text-center relative z-10 px-2 lg:px-4 leading-relaxed tracking-wide">
                 Linking your conclusions to exact interview quotes...
               </p>
            </div>

            {/* Right: Output Structure (Personalized Deck Carousel) */}
            <div className="w-full md:w-[45%] p-4 bg-zinc-900/20 relative flex flex-col">
              {/* Top Controls Mockup */}
              <div className="flex items-center justify-between py-2 px-3 bg-zinc-900 border border-zinc-800 rounded-lg mb-4 shadow-sm">
                <div className="flex items-center gap-3 w-full">
                  <div className="flex-1 flex justify-center text-zinc-400 text-xs font-medium tracking-wide pointer-events-none">
                    Preview Screens
                  </div>
                </div>
              </div>

              {/* Animated Presentation Slideshow */}
              <Slideshow />

            </div>
          </div>
        </motion.div>
      </section>

      {/* CLARITY OF BOUNDARIES SECTION */}
      <section id="boundaries" className="py-24 px-6 relative z-10 border-t border-white/5 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-6">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">We don't invent insights. We prove yours.</h2>
            <p className="text-zinc-400 text-lg font-light">As a researcher or PM, you form conclusions during discoveries. But when communicating with stakeholders, you need more than your word—you need exact quotes, clear context, and structured logic. Zernote bridges the gap between your brain and the final presentation.</p>
          </div>
        </div>
      </section>

      {/* INPUT / OUTPUT EXPLANATION SECTION */}
      <section id="input-output" className="py-24 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-16">
                <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs mb-2 block">Project Boundaries</span>
                <h2 className="text-3xl md:text-4xl font-medium tracking-tight">What goes in. What comes out.</h2>
                <p className="text-zinc-400 font-light max-w-2xl mx-auto mt-4">We are strictly a processing and formatting workspace, designed to turn raw chaos into a structured narrative you can control.</p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex flex-col md:flex-row gap-8 justify-center">
                {/* Inputs */}
                <div className="flex-1 p-8 rounded-2xl bg-zinc-900/20 border border-zinc-800/50 text-left">
                    <h3 className="text-xl font-medium mb-4 flex items-center gap-2 text-white">
                      <Database className="w-5 h-5 text-zinc-400" /> What you provide
                    </h3>
                    <ul className="space-y-4 text-zinc-300">
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-zinc-500 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-medium text-white">Your Conclusions & Recommendations</span>
                            <p className="text-sm text-zinc-400 mt-1">What you've realized during the interviews.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-zinc-500 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-medium text-white">Hypotheses</span>
                            <p className="text-sm text-zinc-400 mt-1">The assumptions you were testing (e.g., "Users will pay $20/mo").</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-zinc-500 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-medium text-white">Raw Interviews</span>
                            <p className="text-sm text-zinc-400 mt-1">Audio, video, or full text transcripts of the conversations.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-zinc-500 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-medium text-white">Messy Notes</span>
                            <p className="text-sm text-zinc-400 mt-1">Your own field notes, rough summaries, scattered thoughts.</p>
                          </div>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col justify-center items-center px-4 text-zinc-600 hidden md:flex">
                    <ArrowRight className="w-8 h-8" />
                </div>

                {/* Outputs */}
                <div className="flex-1 p-8 rounded-2xl bg-zinc-900/20 border border-white/10 text-left relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                    <h3 className="text-xl font-medium mb-4 flex items-center gap-2 text-white">
                      <LayoutTemplate className="w-5 h-5 text-white" /> What you receive
                    </h3>
                    <ul className="space-y-4 text-zinc-300">
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-zinc-300 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-medium text-white">Personalized Editable Presentation</span>
                            <p className="text-sm text-zinc-400 mt-1">A structured deck. You can edit any block, rewrite conclusions, or change the layout manually.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-zinc-300 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-medium text-white">Confirmed/Refuted Hypotheses with Proof</span>
                            <p className="text-sm text-zinc-400 mt-1">Your initial hypotheses sorted clearly, with exact user quotes attached to each statement.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-zinc-300 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-medium text-white">TAM/SAM/SOM & Financial Modeling (For Investors)</span>
                            <p className="text-sm text-zinc-400 mt-1">Market sizing and basic financial projections extracted and validated against competitor benchmarks.</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-zinc-300 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-medium text-white">Evidence-backed Insights</span>
                            <p className="text-sm text-zinc-400 mt-1">Every recommendation you made is automatically linked to a transcript timestamp so stakeholders believe you.</p>
                          </div>
                        </li>
                    </ul>
                </div>
            </motion.div>
        </div>
      </section>

      {/* STAKEHOLDER VARIATIONS */}
      <section id="roles" className="py-24 px-6 relative z-10 border-t border-white/5 bg-zinc-950/80">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-12">
            <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs mb-2 block">Choose your audience</span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-4 max-w-2xl">One dataset. Formatted for every recipient.</h2>
            <p className="text-zinc-400 text-lg font-light max-w-2xl">Select who needs to see the report. Zernote adjusts the presentation style and highlights the specific evidence that matters to them, but you retain full editing control.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { role: "For Product Managers", focus: "Prioritization & Requirements", desc: "Prioritizes user friction points, JTBD, and shifts focus onto your feature recommendations validated by data." },
              { role: "For Designers", focus: "Journeys & Usability", desc: "Highlights exact quotes about usability flaws, interaction drop-offs, and emotional reactions during the interview." },
              { role: "For Founders", focus: "Strategy & Market Reality", desc: "Generates high-level strategic alignment decks answering: 'What does the market actually want?'" },
              { role: "For Developers", focus: "Context & Edge Cases", desc: "Strips away the marketing fluff and outputs raw technical scenarios and 'Why we build this' context." },
              { role: "For Investors (with FinModel)", focus: "TAM/SAM/SOM & Traction Validation", desc: "Compiles a clean validation track—showing which business hypotheses were proven right, plus market sizing & ARR burn modeling." },
              { role: "For Researchers", focus: "The Source of Truth", desc: "Provides dense, fully mapped documentation encompassing all hypotheses, personas, and source links." }
            ].map((item, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="group p-8 rounded-2xl bg-zinc-900/20 border border-zinc-800/50 hover:border-zinc-700 transition-all flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl font-medium text-zinc-100 mb-2">{item.role}</h3>
                  <div className="text-xs text-zinc-500 mb-4 pb-4 border-b border-white/5 uppercase tracking-wider">{item.focus}</div>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ENTERPRISE SECURITY SECTION */}
      <section id="security" className="py-24 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-zinc-500 font-medium tracking-wider uppercase text-xs mb-2 block">Enterprise Trust</span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-4">Your research data remains strictly yours.</h2>
            <p className="text-zinc-400 text-lg font-light">We know we are processing proprietary business hypotheses and sensitive user interviews. Security isn't a feature for us; it's the foundation of the workspace.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 flex flex-col items-start text-left">
                <Lock className="w-8 h-8 text-zinc-400 mb-5" />
                <h3 className="text-lg font-medium text-zinc-100 mb-2">Zero AI Training</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">Your raw interviews, financial data, and strategic hypotheses are completely isolated. We absolutely do not use your data to train our core AI models.</p>
             </motion.div>
             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 flex flex-col items-start text-left">
                <Shield className="w-8 h-8 text-zinc-400 mb-5" />
                <h3 className="text-lg font-medium text-zinc-100 mb-2">SOC2 & GDPR Ready</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">Built from day one to meet the strict compliance requirements of enterprise IT teams, ensuring your users' PII is handled securely and legally.</p>
             </motion.div>
             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 flex flex-col items-start text-left">
                <Server className="w-8 h-8 text-zinc-400 mb-5" />
                <h3 className="text-lg font-medium text-zinc-100 mb-2">E2E Data Encryption</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">All customer quotes, video files, and financial models are encrypted at rest with AES-256 and protected in transit using TLS 1.3 protocols.</p>
             </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 relative z-10 border-t border-white/5">
        <div className="absolute inset-0 bg-white/5 [mask-image:radial-gradient(ellipse_at_center,white_0%,transparent_50%)] pointer-events-none opacity-20"></div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">Bring your insights. We'll handle the structure.</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button className="bg-white text-black px-8 py-4 rounded-lg font-medium hover:bg-zinc-200 transition-colors w-full sm:w-auto text-lg">
              Start structuring your data
            </button>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-12 px-6 text-sm text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div>© 2026 Zernote Research Inc.</div>
            <div className="flex gap-6">
                <a href="#" className="hover:text-zinc-300">Product</a>
                <a href="#security" className="hover:text-zinc-300">Security</a>
                <a href="#" className="hover:text-zinc-300">Privacy</a>
            </div>
        </div>
      </footer>

    </div>
  );
}
