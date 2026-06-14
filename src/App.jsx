// src/App.jsx
import React, {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {Terminal, Cpu, Layers, Command, Mail} from 'lucide-react';
import {profileData, skillsData, projectsData, contactData} from './data/portfolioData';

// Importing local downloaded assets safely to ensure 100% compile success
import githubIcon from './assets/icons/github.svg';
import linkedinIcon from './assets/icons/linkedin.svg';

// Reusable Typewriter Component
const Typewriter = ({text, delay = 0, speed = 0.03, onComplete}) => {
  const letters = Array.from(text);
  const container = {
    hidden: {opacity: 0}, visible: {
      opacity: 1, transition: {
        staggerChildren: speed, delayChildren: delay,
      },
    },
  };

  const child = {
    visible: {opacity: 1, transition: {duration: 0.05}}, hidden: {opacity: 0},
  };

  return (<motion.span
    variants={container}
    initial="hidden"
    animate="visible"
    onAnimationComplete={onComplete}
    className="inline"
  >
    {letters.map((letter, index) => (<motion.span key={index} variants={child} className="inline">
      {letter}
    </motion.span>))}
  </motion.span>);
};

export default function App() {
  const [activeProject, setActiveProject] = useState(null);

  // Pipeline synchronization stages
  const [startInitCommand, setStartInitCommand] = useState(false);
  const [showUpperGrid, setShowUpperGrid] = useState(false);
  const [startBio, setStartBio] = useState(false);
  const [startFetchCommand, setStartFetchCommand] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [startConnectCommand, setStartConnectCommand] = useState(false);
  const [showContactCard, setShowContactCard] = useState(false);

  // Stage 1: Trigger the very first top terminal command on mount
  useEffect(() => {
    const timer = setTimeout(() => setStartInitCommand(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (<div
    className="min-h-screen bg-terminal-bg text-slate-100 font-sans p-4 md:p-8 pt-6 md:pt-12 scanlines selection:bg-terminal-green selection:text-terminal-bg">

    {/* MAIN CONTAINER */}
    <div className="max-w-7xl mx-auto space-y-6">

      {/* TOP TERMINAL: PURE CLEAN INITIALIZATION PIPELINE WITH DYNAMIC TYPOGRAPHY */}
      <motion.div
        initial={{opacity: 0, y: -10}}
        animate={{opacity: 1, y: 0}}
        className="border border-slate-800 bg-terminal-panel p-4 md:p-5 rounded-2xl font-mono flex items-center justify-between transition-colors hover:border-slate-700"
      >
        {/* Dynamic sizing logic text-[3.2vw] scales fluidly on ultra-small viewports */}
        <div className="flex items-center gap-1.5 md:gap-2 flex-1 text-slate-400 flex-wrap text-[3.2vw] sm:text-xs">
          <span className="text-terminal-green font-bold whitespace-nowrap">eslam@system_node:~#</span>
          <span className="text-terminal-cyan font-medium min-h-[16px] whitespace-nowrap">
              {startInitCommand && (<Typewriter
                text="init --user-info --load=capabilities"
                delay={0.1}
                speed={0.03}
                onComplete={() => setShowUpperGrid(true)}
              />)}
            </span>
          <motion.span
            animate={{opacity: [1, 0]}}
            transition={{repeat: Infinity, duration: 0.8, ease: "easeInOut"}}
            className="w-1.5 h-3.5 md:h-4 bg-terminal-cyan inline-block align-middle shrink-0"
          />
        </div>
      </motion.div>

      {/* UPPER GRID: ABOUT & SKILLS */}
      <AnimatePresence>
        {showUpperGrid && (<motion.div
          initial={{opacity: 0, scale: 0.99}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.4}}
          className="grid grid-cols-12 gap-4 auto-rows-max"
        >
          {/* ABOUT ME BOX (MOBILE OPTIMIZED & FULL RESPONSIVE) */}
          <motion.section
            className="col-span-12 md:col-span-7 border border-slate-800 bg-terminal-panel p-5 md:p-6 rounded-xl relative overflow-hidden group hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-terminal-green">
                <Terminal size={18}/>
                <h2 className="font-mono text-xs uppercase tracking-widest font-bold">system_init_log.sh</h2>
              </div>
            </div>

            {/* Fixed height (h-32 overflow-hidden) removed to fully display uncut logs on smaller viewports */}
            <div className="font-mono text-xs space-y-2.5 text-terminal-textMuted mb-6 h-auto">
              {profileData.bootLogs.map((log, idx) => (<motion.div
                key={idx}
                initial={{x: -20, opacity: 0}}
                animate={{x: 0, opacity: 1}}
                transition={{delay: idx * 0.12}}
                className="flex gap-2 items-start"
                onAnimationComplete={() => {
                  if (idx === profileData.bootLogs.length - 1) setStartBio(true);
                }}
              >
                <span className="text-terminal-green font-bold shrink-0">&gt;</span>
                <p className="break-words leading-relaxed">{log}</p>
              </motion.div>))}
            </div>

            {/* Heading dynamic text size adjusted for full single-line visualization on fluid mobile devices */}
            <h1
              className="text-2xl sm:text-4xl font-bold font-mono tracking-tight mb-4 text-slate-100 whitespace-nowrap">
              I'm <span className="text-terminal-green text-glow-green">
                    {startBio && <Typewriter text={profileData.name} speed={0.08}/>}
                  </span>
            </h1>

            {/* Added text-justify class for solid typographical alignment across full widths */}
            <div
              className="text-xs sm:text-sm text-terminal-textMuted leading-relaxed font-sans text-justify whitespace-normal break-words mt-2 min-h-[40px]">
              {startBio && (<Typewriter
                text={profileData.bio}
                delay={1.0}
                speed={0.01}
                onComplete={() => setStartFetchCommand(true)}
              />)}
            </div>
          </motion.section>
          {/* SKILLS BOX */}
          <motion.section
            className="col-span-12 md:col-span-5 border border-slate-800 bg-terminal-panel p-6 rounded-xl flex flex-col justify-between group hover:border-slate-700 transition-all hover:shadow-glow-cyan">
            <div>
              <div className="flex items-center gap-2 text-terminal-cyan mb-6 border-b border-slate-800 pb-3">
                <Cpu size={20} className="text-terminal-cyan"/>
                <h2 className="font-mono text-sm uppercase tracking-widest font-bold">capabilities.sys</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-5">
                  <div>
                    <h3 className="text-xs font-mono font-bold text-slate-400 mb-2.5 tracking-wider">//
                      CORE_LANGS</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skillsData.languages.map((s) => (
                        <motion.span whileHover={{scale: 1.05, borderColor: '#06b6d4'}} key={s}
                                     className="text-xs font-mono bg-slate-900/80 border border-slate-800 px-2.5 py-1 rounded text-slate-200 transition-colors cursor-default">{s}</motion.span>))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-slate-400 mb-2.5 tracking-wider">//
                      FRAMEWORKS</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skillsData.frameworks.slice(0, 4).map(s => (
                        <motion.span whileHover={{scale: 1.05, borderColor: '#06b6d4'}} key={s}
                                     className="text-xs font-mono bg-slate-900/80 border border-slate-800 px-2.5 py-1 rounded text-slate-200 transition-colors cursor-default">{s}</motion.span>))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-mono font-bold text-slate-400 mb-2.5 tracking-wider">//
                      HARDWARE_IOT</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skillsData.hardware.map(s => (
                        <motion.span whileHover={{scale: 1.05, borderColor: '#10b981'}} key={s}
                                     className="text-xs font-mono bg-terminal-green/5 border border-terminal-green/20 px-2.5 py-1 rounded text-terminal-green font-medium transition-colors cursor-default">{s}</motion.span>))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-slate-400 mb-2.5 tracking-wider">// SYSTEMS</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skillsData.tools.slice(0, 3).map(s => (
                        <motion.span whileHover={{scale: 1.05, borderColor: '#06b6d4'}} key={s}
                                     className="text-xs font-mono bg-slate-900/80 border border-slate-800 px-2.5 py-1 rounded text-slate-200 transition-colors cursor-default">{s}</motion.span>))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        </motion.div>)}
      </AnimatePresence>

      {/* MID TERMINAL: CLEAN INTERACTIVE PROJECTS PIPELINE WITH DYNAMIC TYPOGRAPHY */}
      <AnimatePresence>
        {startFetchCommand && (<motion.div
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          className="border border-slate-800 bg-terminal-panel p-4 md:p-5 rounded-2xl font-mono flex items-center justify-between transition-colors hover:border-slate-700"
        >
          <div
            className="flex items-center gap-1.5 md:gap-2 flex-1 text-slate-400 flex-wrap text-[3.2vw] sm:text-xs">
            <span className="text-terminal-green font-bold whitespace-nowrap">eslam@terminal:~#</span>
            <span className="text-terminal-cyan font-medium min-h-[16px] whitespace-nowrap">
                  <Typewriter
                    text="fetch --repo=projects --render=grid --all"
                    delay={0.1}
                    speed={0.03}
                    onComplete={() => setShowProjects(true)}
                  />
                </span>
            <motion.span
              animate={{opacity: [1, 0]}}
              transition={{repeat: Infinity, duration: 0.8, ease: "easeInOut"}}
              className="w-1.5 h-3.5 md:h-4 bg-terminal-cyan inline-block align-middle shrink-0"
            />
          </div>
        </motion.div>)}
      </AnimatePresence>

      {/* LOWER GRID: RESPONSIVE PROJECTS CORNER WITH PLUGGABLE DYNAMIC PROGRESS & CONDITIONALS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {showProjects && projectsData.map((project, index) => (
            <motion.section
              key={project.id}
              initial={{y: 20, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{delay: index * 0.12, duration: 0.4}}
              className="group relative border border-slate-800 bg-terminal-panel p-6 rounded-2xl overflow-hidden transition-all duration-500 hover:border-terminal-cyan/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] flex flex-col justify-between min-h-[320px] h-auto"
              onAnimationComplete={() => {
                if (index === projectsData.length - 1) setStartConnectCommand(true);
              }}
            >
              <div
                className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-terminal-cyan/0 group-hover:border-terminal-cyan/40 transition-all duration-500"/>
              <div
                className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-terminal-cyan/0 group-hover:border-terminal-cyan/40 transition-all duration-500"/>

              <div className="relative z-10 h-full flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-2 w-2 rounded-full bg-terminal-cyan animate-pulse"/>
                      <span
                        className="font-mono text-[10px] tracking-[0.2em] text-terminal-cyan uppercase">Node_ID: {project.id}</span>
                    </div>
                    <Layers size={16}
                            className="text-slate-600 group-hover:text-terminal-cyan transition-colors duration-300"/>
                  </div>

                  <h2
                    className="text-2xl font-bold font-mono tracking-tight text-white mb-2 group-hover:translate-x-1 transition-transform">
                    {project.title}
                  </h2>

                  <p className="text-xs text-terminal-textMuted leading-relaxed mb-5 font-sans text-justify">
                    {project.description}
                  </p>

                  {/* Conditional Rendering: Only show progress architecture if system status is NOT DONE */}
                  {project.status !== 'DONE' ? (
                    <div className="space-y-2 mb-5">
                      <div className="w-full bg-slate-900/60 h-1 rounded-full overflow-hidden">
                        <motion.div
                          initial={{width: 0}}
                          animate={{width: `${project.progress}%`}}
                          className={`h-full bg-gradient-to-r ${project.complexity === 'CRITICAL' ? 'from-terminal-green/40 to-terminal-green' : 'from-terminal-cyan/40 to-terminal-cyan'}`}
                        />
                      </div>
                      <div
                        className="flex justify-between font-mono text-[8px] md:text-[9px] text-slate-500 tracking-wider">
                        <span>COMPLEXITY_INDEX</span>
                        <span
                          className={project.complexity === 'CRITICAL' ? 'text-terminal-green' : 'text-terminal-cyan'}>
                              {project.complexity} ({project.progress}%)
                            </span>
                      </div>
                    </div>
                  ) : (
                    /* Clean spacer context for completed nodes to keep strict layout heights unified */
                    <div
                      className="mb-5 font-mono text-[8px] md:text-[9px] text-slate-600 tracking-wider flex justify-between border-t border-slate-900 pt-2">
                      <span>DEPLOYMENT_STATUS</span>
                      <span className="text-terminal-green font-bold">// COMPLETED_NODE</span>
                    </div>
                  )}
                </div>

                {/* Tags and Pure Link Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800/60 mt-auto">
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map(t => (
                      <span key={t}
                            className="text-[9px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded-md">
                          #{t}
                        </span>
                    ))}
                  </div>

                  <motion.a
                    whileHover={{scale: 1.05, x: 3}}
                    whileTap={{scale: 0.95}}
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-terminal-cyan font-mono text-xs font-bold group/link"
                  >
                    <span
                      className="hidden sm:inline opacity-0 group-hover/link:opacity-100 transition-opacity">[RUN_SOURCE]</span>
                    <Command size={14} className="group-hover/link:rotate-90 transition-transform duration-300"/>
                  </motion.a>
                </div>
              </div>
            </motion.section>
          ))}
        </AnimatePresence>
      </div>

      {/* BOTTOM TERMINAL: CLEAN INTERACTIVE CONTACT PIPELINE WITH DYNAMIC TYPOGRAPHY */}
      <AnimatePresence>
        {startConnectCommand && (<motion.div
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          className="border border-slate-800 bg-terminal-panel p-4 md:p-5 rounded-2xl font-mono flex items-center justify-between transition-colors hover:border-slate-700"
        >
          <div
            className="flex items-center gap-1.5 md:gap-2 flex-1 text-slate-400 flex-wrap text-[3.2vw] sm:text-xs">
            <span className="text-terminal-green font-bold whitespace-nowrap">eslam@terminal:~#</span>
            <span className="text-terminal-cyan font-medium min-h-[16px] whitespace-nowrap">
                  <Typewriter
                    text="connect --target=socials --ping --secure"
                    delay={0.1}
                    speed={0.03}
                    onComplete={() => setShowContactCard(true)}
                  />
                </span>
            <motion.span
              animate={{opacity: [1, 0]}}
              transition={{repeat: Infinity, duration: 0.8, ease: "easeInOut"}}
              className="w-1.5 h-3.5 md:h-4 bg-terminal-cyan inline-block align-middle shrink-0"
            />
          </div>
        </motion.div>)}
      </AnimatePresence>

      {/* CONTACT & SOCIAL HUB CARD */}
      <AnimatePresence>
        {showContactCard && (<motion.section
          initial={{opacity: 0, y: 15}}
          animate={{opacity: 1, y: 0}}
          className="border border-slate-800 bg-terminal-panel p-6 rounded-2xl transition-all duration-300 hover:border-slate-700"
        >
          <div className="flex items-center gap-2 text-terminal-green mb-6 border-b border-slate-800 pb-3">
            <Command size={18}/>
            <h2 className="font-mono text-xs uppercase tracking-widest font-bold">communication_gate.io</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Email Node */}
            <motion.a
              whileHover={{y: -4, borderColor: '#10b981', boxShadow: '0 0 25px rgba(16, 185, 129, 0.15)'}}
              href={`mailto:${contactData.email}`}
              className="flex items-center gap-4 p-4 border border-slate-800 bg-slate-950/60 rounded-xl font-mono text-xs transition-all duration-300 group cursor-pointer"
            >
              <Mail size={20}
                    className="text-slate-500 group-hover:text-terminal-green transition-colors duration-300"/>
              <div>
                <span className="text-[9px] text-slate-600 block tracking-wider">// EMAIL_NODE</span>
                <span
                  className="text-slate-300 font-medium text-sm group-hover:text-white transition-colors duration-300">Contact Via Mail</span>
              </div>
            </motion.a>

            {/* Phone / Dial Node */}
            <motion.a
              whileHover={{y: -4, borderColor: '#10b981', boxShadow: '0 0 25px rgba(16, 185, 129, 0.15)'}}
              href={`tel:${contactData.phone}`}
              className="flex items-center gap-4 p-4 border border-slate-800 bg-slate-950/60 rounded-xl font-mono text-xs transition-all duration-300 group cursor-pointer"
            >
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
                   className="w-5 h-5 text-slate-500 group-hover:text-terminal-green transition-colors duration-300">
                <path strokeLinecap="round" strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.122-4.1-6.924-6.924l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
              </svg>
              <div>
                <span className="text-[9px] text-slate-600 block tracking-wider">// DIAL_NODE</span>
                <span
                  className="text-slate-300 font-medium text-sm group-hover:text-white transition-colors duration-300">Call Terminal</span>
              </div>
            </motion.a>

            {/* LinkedIn Network Node */}
            <motion.a
              whileHover={{y: -4, borderColor: '#06b6d4', boxShadow: '0 0 25px rgba(6, 182, 212, 0.15)'}}
              href={contactData.linkedin} target="_blank" rel="noreferrer"
              className="flex items-center gap-4 p-4 border border-slate-800 bg-slate-950/60 rounded-xl font-mono text-xs transition-all duration-300 group cursor-pointer"
            >
              <img src={linkedinIcon} alt="LinkedIn"
                   className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:brightness-125 transition-all duration-300 grayscale group-hover:grayscale-0"/>
              <div>
                <span className="text-[9px] text-slate-600 block tracking-wider">// LINKEDIN_NETWORK</span>
                <span
                  className="text-slate-300 font-medium text-sm group-hover:text-white transition-colors duration-300">Connect Professional</span>
              </div>
            </motion.a>

            {/* GitHub Repos Node */}
            <motion.a
              whileHover={{y: -4, borderColor: '#06b6d4', boxShadow: '0 0 25px rgba(6, 182, 212, 0.15)'}}
              href={contactData.github} target="_blank" rel="noreferrer"
              className="flex items-center gap-4 p-4 border border-slate-800 bg-slate-950/60 rounded-xl font-mono text-xs transition-all duration-300 group cursor-pointer"
            >
              <img src={githubIcon} alt="GitHub"
                   className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:brightness-125 transition-all duration-300 grayscale group-hover:grayscale-0"/>
              <div>
                <span className="text-[9px] text-slate-600 block tracking-wider">// GITHUB_REPOS</span>
                <span
                  className="text-slate-300 font-medium text-sm group-hover:text-white transition-colors duration-300">Explore Open Source</span>
              </div>
            </motion.a>
          </div>
        </motion.section>)}
      </AnimatePresence>

      {/* FOOTER COMMAND INPUT */}
      <motion.section
        initial={{opacity: 0}}
        animate={{opacity: showContactCard ? 1 : 0}}
        className="border border-slate-800 bg-terminal-panel p-4 rounded-xl flex items-center gap-2 font-mono text-xs"
      >
        <Command size={14} className="text-terminal-green animate-pulse"/>
        <span className="text-terminal-green">eslam@terminal:~#</span>
        <input type="text" placeholder="pipeline_complete. awaiting_interaction..."
               className="bg-transparent border-none outline-none flex-1 text-terminal-cyan placeholder-slate-800 focus:ring-0"
               disabled/>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-slate-800"/>
          <div className="w-2 h-2 rounded-full bg-slate-800"/>
          <div className="w-2 h-2 rounded-full bg-terminal-green animate-ping"/>
        </div>
      </motion.section>

    </div>
  </div>);
}