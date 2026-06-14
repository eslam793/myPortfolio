# ⚡ myPortfolio

![React](https://img.shields.io/badge/React-19.0-blue?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animated-black?style=flat-square&logo=framer)
![Vite](https://img.shields.io/badge/Vite-Bundler-646CFF?style=flat-square&logo=vite)

A high-performance, responsive, and minimalist developer portfolio heavily inspired by a low-level Linux/Unix terminal interface. Built with strict separation of concerns, the application implements an asynchronous console boot-up sequence, dynamic system data mapping, and live hardware telemetry layouts.

## 📸 Interface Preview

*(Drop your portfolio screenshot here)*
`![Portfolio Preview](./assets/preview.png)`

## ✨ Core Features

* **Real-time Terminal Boot Pipeline:** Simulates sequential micro-kernel environment synchronization utilizing asynchronous React staging hooks.
* **Decoupled Data Architecture:** All projects, credentials, system logging specs, and layout metrics are driven dynamically by static constants in a single configuration file. No UI code editing is required to update content.
* **Fluid Mobile Component Architecture:** Eliminates rigid word-breaks and screen clipping. Headers are locked using fluid typography scales, and textual nodes leverage clean alignment parameters.
* **Dynamic Complexity & Progress Trackers:** Projects render discrete, state-driven progression graphics (`0-100%`) directly linked to pipeline metadata. Finished repositories dynamically strip tracking elements to display a clean `// COMPLETED_NODE` flag.
* **Pure Terminal Visual Layout:** Deep dark-mode parameters with subtle glowing interactive elements, explicit border tracking highlights, and structural CRT emulation overlays.

---

## 🛠️ Configuration & Customization

To completely update the content displayed on your live portfolio, modify your metadata inside `src/data/portfolioData.js`:

### 1. Repo Tracking & Complexity Engine
Control active progress graphs or clear them out globally via states (`ACTIVE` / `DONE`):

```javascript
export const projectsData = [
  {
    id: "statusHub",
    title: "StatusHub - Control Center",
    description: "A dark, highly customized system monitoring suite...",
    tags: ["React", "Python", "FastAPI"],
    githubLink: "[https://github.com/eslamemoo/statusHub](https://github.com/eslamemoo/statusHub)",
    complexity: "CRITICAL",
    status: "ACTIVE",  // Renders a dynamic colored tracking bar
    progress: 85       // Length mapping factor (0 - 100)
  },
  {
    id: "mytools",
    title: "MyTools Utility",
    description: "A modular, plugin-based utility platform written in C++ and Qt...",
    tags: ["C++", "Qt", "CMake"],
    githubLink: "[https://github.com/eslamemoo/MyTools](https://github.com/eslamemoo/MyTools)",
    complexity: "STABLE",
    status: "DONE",    // Automatically strips the tracking bar to display completion flag
    progress: 100
  }
];

```

### 2. Contact & Node Mapping

```javascript
export const contactData = {
  email: "eslamashraf3110@gmail.com",
  phone: "+201156473718",
  linkedin: "[https://www.linkedin.com/in/eslam-ashraf-e793/](https://www.linkedin.com/in/eslam-ashraf-e793/)",
  github: "[https://github.com/eslamemoo](https://github.com/eslamemoo)"
};

```

---

## 📂 Architecture Mapping

```bash
src/
├── App.jsx                 # Monolithic Core Layout & Animation Stages
├── main.jsx                # Render Mount Context
├── assets/                 # Vector Graphics & SVG Assets
│   ├── github.svg
│   └── linkedin.svg
└── data/
    └── portfolioData.js    # Decoupled Data Layer

```

---

## 🚀 Installation & Deployment

**1. Clone the repository and install dependencies:**

```bash
npm install

```

**2. Execute Local Development Server:**

```bash
npm run dev

```

**3. Compile Production Asset Distribution:**

```bash
npm run build

```

---