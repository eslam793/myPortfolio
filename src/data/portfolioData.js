// All site content lives here. Edit this file to update the portfolio;
// no component code needs to change.

export const profile = {
  name: 'Eslam Ashraf',
  handle: 'eslam',
  title: 'Systems & Software Developer',
  location: 'Giza, Egypt',
  bio:
    'I build things end to end: C++ daemons and ESP32 firmware, FastAPI backends, ' +
    'Flutter and React front ends, and the Linux servers they run on. Most of what I ' +
    'ship solves a real problem for me or the people around me, and it runs in production.',
  bootLogs: [
    'loading profile ............ ok',
    'education ... Faculty of Science, Cairo University (Physics & Meteorology)',
    'day job ..... finance & revenue management, equipment rental & contracting',
    'status ...... building, shipping, self-hosting',
  ],
  // "Currently" list in the about panel. Keep it short and update it often.
  now: [
    'Rolling out timesheets and settlements in Elhabib App',
    'Building the ESP32-S3 desk display for statusHub',
    'Downscaling CMIP6 projections for the Helwan study',
  ],
};

// Each group renders as one block in the capabilities panel.
// `accent: true` uses the green chip style.
export const skillGroups = [
  {
    id: 'languages',
    label: 'languages',
    items: ['Python', 'C++', 'Dart', 'TypeScript', 'JavaScript', 'SQL', 'Go', 'Rust'],
  },
  {
    id: 'frameworks',
    label: 'frameworks',
    items: ['FastAPI', 'React', 'Flutter', 'Qt / PyQt6', 'FTXUI', 'LVGL', 'SQLAlchemy', 'Tailwind CSS'],
  },
  {
    id: 'data',
    label: 'data & science',
    items: ['PostgreSQL', 'SQLite', 'MySQL', 'pandas', 'ERA5 / CMIP6', 'ML downscaling'],
  },
  {
    id: 'infra',
    label: 'infra & tools',
    items: ['Linux', 'Docker & Compose', 'Nginx', "Let's Encrypt", 'Cloudflare', 'Gitea', 'KVM', 'Git'],
  },
  {
    id: 'hardware',
    label: 'hardware',
    accent: true,
    items: ['ESP32-S3', 'KiCad PCB design', 'SPI / I²C displays', 'Embedded firmware', 'MicroPython'],
  },
];

// status: 'live' | 'active' | 'research' | 'done'
// links: optional { live, repo }. Projects without a public repo show "private source".
export const projects = [
  {
    id: 'baro',
    title: 'Baro',
    subtitle: 'Gold & currency prices for Egypt',
    status: 'live',
    description:
      'A Flutter Android app (Arabic, dark navy-and-gold UI) backed by my own FastAPI service. ' +
      'The backend pulls rates from Banque Misr, CIB and the Central Bank of Egypt, averages them, ' +
      'and stores history in SQLite. It tracks 24k, 21k and 18k gold and has an any-to-any converter.',
    tags: ['Flutter', 'FastAPI', 'SQLite', 'Docker'],
  },
  {
    id: 'elhabib',
    title: 'Elhabib App',
    subtitle: 'Operations system for an equipment-rental office',
    status: 'live',
    description:
      'Replaces the Excel sheets for a heavy-equipment rental and contracting office: employees, ' +
      'site assignments, attendance, advances, timesheets and settlements, with flexible pay rules ' +
      'for travel, paid or unpaid leave and rounding. An installable Arabic RTL PWA, in daily use.',
    tags: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'PWA'],
  },
  {
    id: 'statushub',
    title: 'statusHub',
    subtitle: 'Hardware telemetry, from terminal to desk display',
    status: 'active',
    description:
      'A C++ daemon that reads system telemetry and renders a responsive terminal dashboard with FTXUI. ' +
      'Data streams to a FastAPI and SQLite backend in Docker, which feeds a Flutter Android app. ' +
      'Next is an ESP32-S3 desk display with gauges and a weather tab.',
    tags: ['C++', 'FTXUI', 'FastAPI', 'Flutter', 'ESP32'],
  },
  {
    id: 'personal-mcp',
    title: 'personal-mcp',
    subtitle: 'A shared logbook for me and my AI assistant',
    status: 'live',
    description:
      'A self-hosted MCP server and REST API that track my projects, daily progress logs, tasks ' +
      'and an idea inbox, so the assistant always knows where things stand. ' +
      'SQLite storage, a PWA dashboard, daily backups.',
    tags: ['Python', 'FastAPI', 'MCP', 'SQLite', 'Docker'],
  },
  {
    id: 'helwan',
    title: 'Helwan Thermal Comfort',
    subtitle: 'Co-authored research, Cairo University',
    status: 'research',
    description:
      'How a spa town became an industrial city, and what it did to its climate. The study compares ' +
      'observatory records from the early 1900s with modern data, then projects outdoor thermal ' +
      'discomfort to 2041–2060 using ML-downscaled CMIP6 scenarios.',
    tags: ['Python', 'pandas', 'CMIP6', 'Machine learning'],
  },
  {
    id: 'mylogix',
    title: 'MyLogix',
    subtitle: 'Offline-first tasks, journal and notes',
    status: 'active',
    description:
      'A personal Flutter app for Android and Linux: tasks with subtasks, a daily journal and notes, ' +
      'with Markdown editing, a stats heatmap and proper Arabic/English RTL handling. ' +
      'All data stays on the device in SQLite.',
    tags: ['Flutter', 'Riverpod', 'SQLite'],
  },
  {
    id: 'infra',
    title: 'Self-hosted infrastructure',
    subtitle: 'The server behind all of the above',
    status: 'live',
    description:
      'An Ubuntu VPS running every service in Docker behind a host Nginx reverse proxy, with ' +
      'wildcard TLS through Cloudflare DNS. It hosts a Gitea instance, the APIs above, ' +
      'and this site. Admin panels stay off the public internet.',
    tags: ['Linux', 'Docker', 'Nginx', 'Gitea', 'Cloudflare'],
  },
  {
    id: 'screener',
    title: 'Systematic Review Screener',
    subtitle: 'Desktop tool for researchers, a collaboration',
    status: 'active',
    description:
      'A tool that helps researchers screen papers for systematic reviews, built together with a researcher. ' +
      'I own the new PyQt6 desktop interface, built in phases with Windows as the main target.',
    tags: ['Python', 'PyQt6'],
  },
  {
    id: 'mytools',
    title: 'MyTools',
    subtitle: 'C++/Qt desktop utility',
    status: 'done',
    description:
      'A modular, plugin-based desktop utility in C++ and Qt for fast PDF manipulation ' +
      'and batch image-format conversion.',
    tags: ['C++', 'Qt', 'CMake'],
  },
];

export const contact = {
  email: 'eslamashraf3110@gmail.com',
  github: 'https://github.com/eslam793',
  linkedin: 'https://www.linkedin.com/in/eslam-ashraf-e793/',
};

export const site = {
  url: 'https://eslamashraf.dev',
};
