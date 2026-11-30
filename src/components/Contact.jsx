import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import githubIcon from '../assets/icons/github.svg';
import linkedinIcon from '../assets/icons/linkedin.svg';

function LinkTile({ href, label, value, icon, external = true }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group flex items-center gap-4 rounded-xl border border-line bg-bg/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:shadow-glow-cyan"
    >
      {icon}
      <span className="min-w-0">
        <span className="block font-mono text-[11px] tracking-wider text-subtle">{label}</span>
        <span className="block truncate text-sm font-medium text-slate-200 group-hover:text-white">{value}</span>
      </span>
    </a>
  );
}

export default function Contact({ contact }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const iconClass = 'h-5 w-5 shrink-0 opacity-60 transition-opacity group-hover:opacity-100';

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="group flex items-center gap-3 rounded-xl border border-line bg-bg/60 p-4 transition-colors hover:border-accent/50">
        <Mail className="h-5 w-5 shrink-0 text-subtle group-hover:text-accent" aria-hidden="true" />
        <a href={`mailto:${contact.email}`} className="min-w-0 flex-1">
          <span className="block font-mono text-[11px] tracking-wider text-subtle">email</span>
          <span className="block truncate text-sm font-medium text-slate-200 group-hover:text-white">{contact.email}</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="rounded-md border border-line p-1.5 text-subtle transition-colors hover:border-accent/60 hover:text-accent"
          aria-label={copied ? 'Email copied' : 'Copy email address'}
          title={copied ? 'Copied' : 'Copy'}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>

      <LinkTile
        href={contact.linkedin}
        label="linkedin"
        value="Eslam Ashraf"
        icon={<img src={linkedinIcon} alt="" className={iconClass} />}
      />
      <LinkTile
        href={contact.github}
        label="github"
        value={contact.github.replace('https://', '')}
        icon={<img src={githubIcon} alt="" className={iconClass} />}
      />
    </div>
  );
}
