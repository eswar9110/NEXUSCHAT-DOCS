# NexusChat — Interactive Presentation Website

A premium, keynote-style interactive presentation built with **HTML5, CSS3, and vanilla JavaScript** — no frameworks, no build step. Open `index.html` in any modern browser to run it.

## What this is

A single-scroll, full-screen "slide" presentation (like an Apple keynote or a Stripe Sessions site) that explains NexusChat end-to-end: product, problem, solution, audiences, features, architecture, security, business model, roadmap, investment case, and contact — without requiring any extra explanation from a presenter.

## How to run

Just open `index.html` in your browser. No server, no build, no dependencies to install. (CDN links for fonts, Font Awesome, AOS, and Chart.js require an internet connection.)

## Folder structure

```
NexusChat-Presentation/
├── index.html          → all markup / sections
├── style.css            → design system + layout + animation
├── script.js            → interactivity, canvas animation, charts
├── assets/
│   ├── images/
│   ├── icons/
│   ├── illustrations/
│   ├── videos/
│   └── lottie/
└── README.md
```

## Design system

- **Palette:** Midnight black, deep navy, purple-to-blue gradient, cyan accent, glassmorphism panels.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (data / labels).
- **Signature element:** a live canvas "constellation" — animated, mouse-reactive nodes and connecting lines — used in the hero and contact sections to visually represent "everyone, connected."

## Features implemented

- Sticky navbar with scroll progress bar, slide counter, dark/light toggle, fullscreen toggle, and active-section highlighting.
- Keyboard navigation (↑ / ↓ / Page Up / Page Down) and a right-edge dot navigator.
- Animated hero with live stat counters, aurora gradients, particle grid, and a constellation canvas background.
- Scroll-revealed sections (via AOS) for: product overview, problem/solution comparison, target audiences, a tabbed feature showcase (Communication, Voice & Video, Gaming, Startup, Enterprise, AI), a styled product UI mockup, technology stack, animated system architecture pipeline, core data model, security checklist, pricing tiers with Chart.js revenue charts, a five-year roadmap timeline, investment thesis cards with a forecast chart, and a closing contact section with a demo-request modal and toast notifications.
- Fully responsive down to mobile, with `prefers-reduced-motion` support and visible keyboard focus states.

## Customizing

- Replace placeholder copy (pricing, stats, roadmap dates) with real figures before sharing externally.
- Swap the QR placeholder and "Download Proposal" buttons for real assets/links once available.
- Add real screenshots/illustrations to `assets/` and reference them in `index.html` where mockups are currently styled with CSS only.
