# Sanjana Chaudhary | Full Stack ePortfolio

> **CET-138 Full Stack Development — Assignment 1**
> Student ID: `bj19ur`

An interactive, accessible, and fully responsive single-page **ePortfolio** built with semantic HTML5, modern CSS3, Bootstrap 5, and vanilla JavaScript. The site showcases six core topics from the CET-138 module — Full Stack Development, HTML, CSS, Bootstrap, JavaScript, and Best Practices — each enriched with live interactive demos, code samples, and personal reflections.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Interactive Demos](#-interactive-demos)
- [Keyboard Shortcuts](#%EF%B8%8F-keyboard-shortcuts)
- [Accessibility](#-accessibility)
- [Browser Support](#-browser-support)
- [Author](#-author)
- [License](#-license)

---

## 🌐 Overview

This ePortfolio is a self-contained, three-file web application designed as a learning showcase for the **CET-138 Full Stack Development** module. It demonstrates practical mastery of front-end web technologies through six themed sections — each one combining theory (introduction, key concepts), practice (live interactive demo), code (annotated example), and a personal learning reflection.

The project is built as a **static site** (no backend dependencies), but the demos simulate real full-stack behaviour, including an animated request-flow visualizer that walks through a Frontend → Backend → Database → Frontend round-trip.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎨 **Dual Theme** | Light & dark mode with auto-detection of `prefers-color-scheme`. Choice persists via `localStorage`. |
| 📱 **Fully Responsive** | Mobile-first Bootstrap 5 grid + fluid `clamp()` typography. Tested down to 320px. |
| ♿ **Accessible (a11y)** | Semantic landmarks, ARIA labels, skip link, keyboard navigation, focus-visible outlines, `prefers-reduced-motion` support. |
| ⌨️ **Keyboard Shortcuts** | Seven global shortcuts (1–5, T, D) with on-screen toast feedback. |
| 📊 **Scroll Progress Bar** | Gold progress bar at the top of the viewport tracks reading position. |
| 🔝 **ScrollSpy + Back-to-Top** | Active section highlighting in the navbar; floating back-to-top button. |
| 💡 **Syntax Highlighting** | Code blocks styled via Highlight.js (Atom One Dark theme). |
| 📋 **Copy-to-Clipboard** | Every code example has a one-click copy button (with `execCommand` fallback). |
| 🎉 **Confetti Animation** | Vanilla `<canvas>` celebration when a to-do task is completed. |
| 🔒 **XSS-safe** | User input is sanitized via `textContent` and a custom `escapeHtml()` helper. |
| 💾 **Persistent State** | To-do list & theme preference saved in `localStorage`. |

---

## 🛠 Tech Stack

**Core**

- **HTML5** — semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`), ARIA attributes, native form validation.
- **CSS3** — CSS Custom Properties (variables), Flexbox, Grid, `clamp()` fluid typography, `@keyframes`, 3D transforms, `prefers-reduced-motion` and `prefers-color-scheme` media queries.
- **JavaScript (ES6+)** — IIFE module pattern, `IntersectionObserver`, `requestAnimationFrame` throttling, async/await, `localStorage`, Canvas API.

**Libraries / CDNs**

- [Bootstrap 5.3.2](https://getbootstrap.com/) — grid system, navbar, modal, utility classes
- [Font Awesome 6.4.2](https://fontawesome.com/) — iconography
- [Highlight.js 11.8.0](https://highlightjs.org/) — code syntax highlighting (Atom One Dark)
- [Google Fonts](https://fonts.google.com/) — `Inter`, `Space Grotesk`, `JetBrains Mono`

> ✅ No build step, no bundler, no npm install — just three plain files.

---

## 📁 Project Structure

```
bj19ur_Sanjana_Chaudhary_A1/
├── index.html      # Semantic page structure & content (six sections + hero + footer)
├── style.css       # Theme tokens, layout, components, animations, responsive rules
└── script.js       # All interactivity: theme, scroll, demos, to-do, confetti, shortcuts
```

| File | Approx. Size | Purpose |
|---|---|---|
| `index.html` | ~45 KB | Markup, semantic structure, content of all 6 sections |
| `style.css` | ~17 KB | Design system: variables, typography, components, responsive |
| `script.js` | ~25 KB | All client-side behaviour, organized into modular `init*()` functions |

---

## 🚀 Getting Started

### Option 1 — Just open it

The project has zero dependencies to install. Simply open `index.html` in any modern browser:

```bash
# macOS
open index.html

# Windows
start index.html

# Linux
xdg-open index.html
```

### Option 2 — Local web server (recommended)

For best results (clipboard API, secure context features), serve over `http://`:

```bash
# Python 3
python3 -m http.server 8000

# Node.js (with npx)
npx serve .

# VS Code
# → Install "Live Server" extension → right-click index.html → "Open with Live Server"
```

Then visit **http://localhost:8000** in your browser.

---

## 🎬 Interactive Demos

Each section includes a hands-on demo so visitors can experience the concept, not just read about it.

### Section 1 — Full Stack Request Flow
An animated packet traverses three layer cards (Frontend → Backend → Database → Backend → Frontend) with a live status log timestamping each step of the simulated HTTP round-trip. Adapts to vertical layout on mobile.

### Section 2 — HTML5 Form + Knowledge Quiz
A semantic contact form with native HTML5 validation, floating labels, live character counter (0/150), and a multiple-choice quiz with instant success/error feedback.

### Section 3 — CSS 3D Flip Cards + Theme Switcher
Three flippable cards built with `perspective`, `transform-style: preserve-3d`, and `backface-visibility`. Three buttons (Navy / Forest / Crimson) dynamically rewrite a CSS Custom Property to retheme the cards in real time.

### Section 4 — Bootstrap Responsive Grid + Modal
A 3-column responsive grid (`col-12 col-md-6 col-lg-4`) plus a fully functional modal launched purely via `data-bs-*` attributes — no custom JS required.

### Section 5 — Secure To-Do App
A persistent task manager with add / complete / delete actions. Tasks are saved to `localStorage`, rendered safely via `textContent` (XSS-proof), and completing a task triggers a vanilla canvas confetti burst 🎉. Supports both click and `Enter` key submission.

---

## ⌨️ Keyboard Shortcuts

A friendly toast appears in the bottom centre confirming each shortcut press.

| Key | Action |
|:---:|---|
| `1` | Jump to Section 1 — Full Stack |
| `2` | Jump to Section 2 — HTML |
| `3` | Jump to Section 3 — CSS |
| `4` | Jump to Section 4 — Bootstrap |
| `5` | Jump to Section 5 — JavaScript |
| `T` | Scroll back to top |
| `D` | Toggle Dark / Light mode |

> Shortcuts are intelligently disabled when typing inside `<input>`, `<textarea>`, or contenteditable elements.

---

## ♿ Accessibility

This project takes accessibility seriously:

- **Skip-to-content link** for keyboard users
- **Semantic landmarks** (`<nav>`, `<main>`, `<header>`, `<footer>`, `<section>`) with `aria-label` / `aria-labelledby`
- **Logical heading hierarchy** (H1 → H2 → H3) without skipping levels
- **Focus-visible outlines** on all interactive elements (gold, high-contrast)
- **`aria-live` regions** for dynamic content (toasts, quiz feedback, task stats, status log)
- **`prefers-reduced-motion`** respected — all transitions/animations short-circuit when the user opts out
- **Colour contrast** meets WCAG AA in both light and dark themes
- **All icons** marked `aria-hidden="true"` (decorative) with text labels nearby

---

## 🌍 Browser Support

Tested and working in the latest two versions of:

- ✅ Chrome / Edge (Chromium)
- ✅ Firefox
- ✅ Safari (macOS & iOS)

> Uses modern APIs (`IntersectionObserver`, `matchMedia`, `localStorage`, Clipboard API). A legacy `execCommand('copy')` fallback is included for older / insecure contexts.

---

## 👩‍💻 Author

**Sanjana Chaudhary**
Student ID: `bj19ur`
Module: **CET-138 Full Stack Development**
Assignment 1 Submission

---

## 📜 License

This project was created for academic submission as part of the CET-138 module coursework. All third-party libraries are used under their respective open-source licenses (Bootstrap — MIT, Font Awesome — CC BY 4.0 / SIL OFL / MIT, Highlight.js — BSD-3-Clause).

---

<p align="center">
  Designed &amp; Developed for Assignment 1 Submission · © 2026
</p>
