import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Lock } from 'lucide-react';
import githubIcon from '../assets/icons/github.svg';

const STATUS = {
  live: { label: 'live', className: 'border-accent/40 bg-accent/10 text-accent', dot: 'bg-accent animate-pulse' },
  active: { label: 'in progress', className: 'border-cyan/40 bg-cyan/10 text-cyan', dot: 'bg-cyan' },
  research: { label: 'research', className: 'border-amber/40 bg-amber/10 text-amber', dot: 'bg-amber' },
  done: { label: 'complete', className: 'border-line-strong bg-white/5 text-muted', dot: 'bg-muted' },
};

export default function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  const status = STATUS[project.status] ?? STATUS.done;
  const { live, repo } = project.links ?? {};

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.2 + Math.min(index, 8) * 0.04 }}
      className="group relative flex flex-col rounded-2xl border border-line bg-panel p-5 transition-all duration-300 hover:border-cyan/50 hover:shadow-glow-cyan md:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] tracking-[0.15em] text-subtle">~/projects/{project.id}</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${status.className}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
          {status.label}
        </span>
      </div>

      <h3 className="font-mono text-xl font-bold tracking-tight text-white">{project.title}</h3>
      <p className="mt-1 text-sm text-cyan/90">{project.subtitle}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      <div className="mt-5 space-y-3 border-t border-line pt-4">
        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tags.map((t) => (
            <li key={t} className="rounded-md border border-line bg-bg/60 px-2 py-0.5 font-mono text-[11px] text-slate-300">
              {t}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 font-mono text-xs">
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-accent hover:underline">
              <ExternalLink size={13} aria-hidden="true" /> visit
            </a>
          )}
          {repo ? (
            <a href={repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-cyan hover:underline">
              <img src={githubIcon} alt="" className="h-3.5 w-3.5" /> source
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 text-subtle" title="Source code is private">
              <Lock size={12} aria-hidden="true" /> private source
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
