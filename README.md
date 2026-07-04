# Loganayagi OS 2026 — Interactive Digital Workspace

A premium, OS-style personal portfolio for **Loganayagi V**, Computer Science Engineering student.
Built with **only HTML, CSS and JavaScript** — no frameworks, no build step.

## 📁 Folder Structure

```
loganayagi-os/
├── index.html              Main entry point (markup + window templates)
├── style.css                All styling: glassmorphism, neon, animations, responsive layout
├── script.js                 Boot sequence, particles, cursor, window manager, content rendering
├── assets/
│   ├── images/
│   │   └── profile.svg     Placeholder profile portrait (swap with a real photo)
│   ├── icons/               (reserved for any extra icon assets)
│   └── RESUME_PLACEHOLDER.txt
└── README.md
```

## ▶️ How to run

No build tools needed. Just open `index.html` in a modern browser,
or serve the folder locally for the best experience (some browsers restrict
certain features on `file://`):

```bash
# Python 3
python -m http.server 8080
# then visit http://localhost:8080
```

## ✏️ Customizing

- **Profile photo**: replace `assets/images/profile.svg` with a real photo
  (`profile.jpg`/`.png`) and update the `src` in `index.html` (`#profileImg`).
- **Resume**: add a PDF named `Loganayagi_V_Resume.pdf` inside `assets/` —
  the "Download Resume" button already links to that path.
- **Content** (skills, projects, certificates, stats, education, events):
  all data lives in clearly labeled arrays near the top of `script.js`
  (`SKILLS`, `PROJECTS`, `CERTS`, `STATS`, `EDUCATION`, `EVENTS`) — edit the
  objects there, no HTML editing required.
- **Colors**: edit the CSS custom properties at the top of `style.css`
  (`--blue`, `--purple`, `--cyan`, `--pink`, `--bg`, etc).
- **Social links**: update the placeholder `href="#"` LinkedIn/GitHub links
  inside the `tpl-contact` `<template>` in `index.html`.
- **Contact form**: currently captures input client-side only. Hook it to
  a backend or a service like Formspree inside the `bindContactForm()`
  function in `script.js`.

## ✨ Features

- Full-screen animated particle background with connecting nodes
- Custom dual-layer cursor (desktop only)
- Boot/loading sequence with progress bar
- OS-style icon dock — launches draggable, closable glass windows (no page reloads)
- Animated typing effect cycling through roles
- Dark/Light theme toggle
- Optional UI sound effects (WebAudio, togglable, no external audio files)
- Animated skill bars, counters, and a hand-drawn canvas bar chart
- Project cards with sliding detail panels
- Certificate gallery with modal preview
- Timeline-based education section
- Fully responsive: desktop, tablet, mobile
- Respects `prefers-reduced-motion`

## 🧠 Tech

Pure HTML5, CSS3 (custom properties, backdrop-filter, grid/flex), and
vanilla JavaScript (ES6+, Canvas API, WebAudio API). Fonts via Google Fonts
(Sora, Space Grotesk, JetBrains Mono).
