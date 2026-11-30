import Typewriter from './Typewriter';

/** A terminal prompt line used as a section header. */
export default function Prompt({ command, user = 'eslam@eslamashraf.dev', as: Tag = 'div', id, delay = 0 }) {
  return (
    <Tag
      id={id}
      className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-line bg-panel px-4 py-3.5 font-mono text-xs sm:text-sm md:px-5"
    >
      <span className="font-bold text-accent">{user}:~$</span>
      <Typewriter text={command} delay={delay} className="text-cyan" />
      <span className="caret" aria-hidden="true" />
    </Tag>
  );
}
