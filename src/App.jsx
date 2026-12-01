import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Cpu, MapPin, Send, Terminal } from 'lucide-react';
import Contact from './components/Contact';
import Panel from './components/Panel';
import ProjectCard from './components/ProjectCard';
import Prompt from './components/Prompt';
import Typewriter from './components/Typewriter';
import { contact, profile, projects, skillGroups } from './data/portfolioData';

function BootLog({ lines }) {
  const reduceMotion = useReducedMotion();
  return (
    <ul className="mb-6 space-y-1.5 font-mono text-xs text-muted">
      {lines.map((line, i) => (
        <motion.li
          key={line}
          initial={reduceMotion ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 + i * 0.08 }}
          className="flex gap-2"
        >
          <span className="text-accent" aria-hidden="true">&gt;</span>
          <span>{line}</span>
        </motion.li>
      ))}
    </ul>
  );
}

function Skills({ groups }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.id}>
          <h3 className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-subtle">// {group.label}</h3>
          <ul className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <li
                key={item}
                className={
                  group.accent
                    ? 'rounded border border-accent/25 bg-accent/5 px-2 py-0.5 font-mono text-xs text-accent'
                    : 'rounded border border-line bg-bg/60 px-2 py-0.5 font-mono text-xs text-slate-200'
                }
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="scanlines min-h-screen bg-bg px-4 pb-10 pt-6 text-slate-100 md:px-8 md:pt-12">
      <a href="#projects" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">
        Skip to projects
      </a>

      <main className="mx-auto max-w-6xl space-y-5">
        <Prompt command="whoami --verbose" delay={200} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Panel title="about.sh" icon={Terminal} className="lg:col-span-7" delay={0.05}>
            <BootLog lines={profile.bootLogs} />

            <h1 className="font-mono text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="text-slate-100">I'm </span>
              <span className="text-accent text-glow">{profile.name}</span>
            </h1>
            <p className="mt-2 font-mono text-sm text-cyan">{profile.title}</p>
            <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-muted">{profile.bio}</p>

            <div className="mt-6 rounded-xl border border-line bg-bg/50 p-4">
              <h2 className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-subtle">// currently</h2>
              <ul className="space-y-1.5 text-sm text-slate-300">
                {profile.now.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="interactive inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 font-mono text-xs font-bold text-bg [--hover-color:var(--color-accent)]"
              >
                <ArrowDown size={14} aria-hidden="true" /> view projects
              </a>
              <a
                href="#contact"
                className="interactive inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2 font-mono text-xs font-bold text-slate-200"
              >
                <Send size={14} className="hover-icon" aria-hidden="true" /> <span className="hover-text">get in touch</span>
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                <MapPin size={13} aria-hidden="true" /> {profile.location}
              </span>
            </div>
          </Panel>

          <Panel title="capabilities.sys" icon={Cpu} tone="cyan" className="lg:col-span-5" delay={0.12}>
            <Skills groups={skillGroups} />
          </Panel>
        </div>

        <Prompt as="h2" id="projects" command={`ls ~/projects  # ${projects.length} entries`} />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <Prompt as="h2" id="contact" command="contact --open" />

        <Panel>
          <p className="mb-5 text-sm text-muted">
            Want to work together or ask about one of these projects? Email is the fastest way to reach me.
          </p>
          <Contact contact={contact} />
        </Panel>

        <footer className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-4 py-3 font-mono text-[11px] text-subtle">
          <span>
            © {year} {profile.name}
          </span>
          <span>
            <Typewriter text="self-hosted · docker · nginx · react" speed={20} delay={600} />
          </span>
        </footer>
      </main>
    </div>
  );
}
