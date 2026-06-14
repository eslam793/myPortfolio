// src/data/portfolioData.js

export const profileData = {
  // Full professional name mapping
  name: "Eslam Ashraf",
  title: "Systems & Software Developer",
  location: "Giza, Egypt",

  // High-impact bio emphasizing hardware-software convergence
  bio: "Bridging the gap between low-level hardware performance and modern full-stack interfaces. Specialized in building optimized control systems, custom microcontrollers firmware, and rapid application dashboards.",

  // Terminal booting sequence data
  bootLogs: [
    "LOADING CORE_PROFILE_MODULES... OK",
    "FETCHING ACADEMIC_INFO... Faculty of Science, Cairo University [Physics & Meteorology]",
    "STATUS... Ready to deploy."
  ]
};

export const skillsData = {
  // Core programming languages for systems and scripting
  languages: ["Python", "C++", "PHP", "JavaScript", "HTML/CSS"],

  // GUIs, Web Frameworks, and Embedded UI Libraries
  frameworks: ["React", "VueJS", "FastAPI", "Flutter", "Qt", "PyQt6", "LVGL"],

  // Database management and Object-Relational Mapping
  databases: ["PostgreSQL", "MySQL", "SQLite", "SQLAlchemy"],

  // Cloud infrastructure and deployment platforms
  cloud: ["Google Cloud Platform", "Oracle Cloud", "Heroku", "Render"],

  // Engineering tools, virtualization, and build systems
  tools: ["Fedora Linux", "KVM / Virt-manager", "Git/GitHub", "LaTeX", "CMake", "Tailwind CSS"],

  // Hardware architectures and low-level development
  hardware: ["ESP32", "PCB Design", "MicroPython", "Embedded Firmware", "E-Paper & Touch Displays"]
};

export const projectsData = [
  {
    id: "statusHub",
    title: "StatusHub - Control Center",
    subtitle: "System Resource Monitor",
    description: "A dark, highly customized system monitoring suite that hooks directly into system resource tracks to map CPU cores, memory limits, and process temperatures in a responsive dashboard interface.",
    tags: ["React", "Python", "FastAPI", "Tailwind"],
    githubLink: "https://github.com/eslamemoo/statusHub",
    complexity: "CRITICAL",
    status: "ACTIVE", // ACTIVE shows progress bar, DONE hides it completely
    progress: 85       // Dynamic percentage control (0 - 100)
  },
  {
    id: "mytools",
    title: "MyTools Utility",
    subtitle: "C++/Qt Core Desktop App",
    description: "A modular, plugin-based utility platform written in C++ and Qt built for fast PDF manipulations and automated image format conversion.",
    tags: ["C++", "Qt", "CMake"],
    githubLink: "https://github.com/eslamemoo/MyTools",
    complexity: "STABLE",
    status: "DONE",    // Completed project -> No progress bar will render
    progress: 100
  },
  {
    id: "esp32-reader",
    title: "ESP32 Hardware Node",
    subtitle: "Custom E-Paper Reader",
    description: "Firmware development and UI system architecture using ESP32-S3 and capacitive touch E-paper displays for dedicated system readout metrics.",
    tags: ["ESP32", "C++", "MicroPython", "Hardware"],
    githubLink: "https://github.com/eslamemoo/esp32-reader",
    complexity: "CRITICAL",
    status: "ACTIVE",  // In active development loop
    progress: 60
  }
];

export const contactData = {
  email: "eslamashraf3110@gmail.com", // Your active email node
  phone: "+201156473718",            // Your dynamic mobile line node
  linkedin: "https://www.linkedin.com/in/eslam-ashraf-e793/",
  github: "https://github.com/eslamemoo" // Your GitHub repositories link
};