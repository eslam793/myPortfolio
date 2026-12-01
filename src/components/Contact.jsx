import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import githubIcon from '../assets/icons/github.svg';
import linkedinIcon from '../assets/icons/linkedin.svg';

function LinkTile({ href, label, value, icon, external = true }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="interactive flex items-center gap-4 rounded-xl border border-line bg-bg/60 p-4"
    >
      {icon}
      <span className="min-w-0">
        <span className="block font-mono text-[11px] tracking-wider text-subtle">{label}</span>
        <span className="hover-text block truncate text-sm font-medium text-slate-200">{value}</span>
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

  const iconClass = 'hover-icon h-5 w-5 shrink-0 opacity-60';

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {/* Whole tile opens mailto (stretched link); the copy button sits above it. */}
      <div className="interactive relative flex items-center gap-4 rounded-xl border border-line bg-bg/60 p-4">
        <Mail className="hover-icon h-5 w-5 shrink-0 text-subtle opacity-60" aria-hidden="true" />
        <a href={`mailto:${contact.email}`} className="stretched-link min-w-0 flex-1">
          <span className="block font-mono text-[11px] tracking-wider text-subtle">email</span>
          <span className="hover-text block truncate text-sm font-medium text-slate-200">{contact.email}</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="link-hover relative z-10 rounded-md border border-line p-1.5 text-subtle"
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
