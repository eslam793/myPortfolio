import { motion, useReducedMotion } from 'framer-motion';

/** Bordered card with a terminal-style title bar. */
export default function Panel({ title, icon: Icon, tone = 'accent', className = '', children, delay = 0 }) {
  const reduceMotion = useReducedMotion();
  const toneClass = tone === 'cyan' ? 'text-cyan' : 'text-accent';

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-line-strong md:p-6 ${className}`}
    >
      {title && (
        <h2 className={`mb-5 flex items-center gap-2 border-b border-line pb-3 font-mono text-xs font-bold uppercase tracking-[0.18em] ${toneClass}`}>
          {Icon && <Icon size={16} aria-hidden="true" />}
          {title}
        </h2>
      )}
      {children}
    </motion.section>
  );
}
