# Itzfizz Studio — Scroll-Driven Hero

A premium, fully animated hero section built with **React 19**, **GSAP 3**, and **Tailwind CSS v4**. Features a scroll-driven car animation, staggered entrance sequence, and a seamless dark / light theme toggle.

---

## Preview

| Dark Mode | Light Mode |
|---|---|
| Deep `#080808` background with white wireframe car | Violet-to-pink gradient background with dark navy car |

---

## Features

- **Scroll-driven animation** — the wireframe car sweeps across the viewport as the user scrolls, powered by GSAP `ScrollTrigger` with `scrub: 1.5` and a 100vh pin
- **Staggered intro timeline** — headline letters fade + rise + skew in sequence, followed by stats cascade and car fade-in
- **Dark / Light theme** — one-click toggle via React Context; all colours, gradients, and SVG strokes respond instantly with `0.4s` transitions
- **Wireframe car SVG** — inline SVG with theme-aware colour tokens (body gradient, cabin, wheels, spokes, bumpers, lights)
- **Frosted-glass navbar** — `backdrop-filter: blur(18px)`, sliding underline nav links, logo mark, and a CTA pill button
- **Impact stats** — three animated metrics with staggered GSAP entrance
- **Pulsing scroll hint** — infinite `scaleY` pulse on a gradient line, delayed to start after the intro timeline completes
- **Fully responsive** — fluid type with `clamp()`, mobile hamburger menu, and word-wrap-safe headline layout

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build Tool | Vite 7 |
| Animation | GSAP 3 + ScrollTrigger |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite`) |
| State | React Context API |

---

## Project Structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Root — wraps with ThemeProvider
├── index.css                 # Global reset, Tailwind import, nav CSS classes
│
├── context/
│   └── ThemeContext.jsx       # isDark state + toggleTheme, useTheme() hook
│
└── components/
    ├── HeroSection.jsx        # Orchestrator — owns all refs + every GSAP animation
    ├── Navbar.jsx             # Frosted-glass header, nav links, ThemeToggle, CTA
    ├── Headline.jsx           # forwardRef — WELCOME / ITZ / FIZZ letter spans
    ├── Stats.jsx              # Callback ref — 3 animated impact metrics
    ├── CarSVG.jsx             # Pure SVG wireframe car, theme-aware colour tokens
    ├── ScrollHint.jsx         # forwardRef — pulsing scroll indicator
    └── ThemeToggle.jsx        # Pill button that calls toggleTheme()
```

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
# Clone or open the project folder
cd Assignment-1

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is written to `dist/`. Preview the production build with:

```bash
npm run preview
```

---

## Animation Architecture

### Intro Timeline (`gsap.timeline`)

| Step | Target | Animation |
|---|---|---|
| 1 | `.letter` spans (16 total) | `opacity 0→1`, `y 55→0`, `skewX 6→0`, stagger `0.045s` |
| 2 | 3 stat blocks | `opacity 0→1`, `y 28→0`, stagger `0.2s` |
| 3 | Car wrapper | `opacity 0→1`, `y 18→0` |
| 4 | Scroll hint | `opacity 0→1` |

Total intro duration: ~**2.5 seconds**.

### Scroll Animation (`ScrollTrigger`)

- Trigger: `top top` → `+=100%` (100vh of scroll travel)
- Car sweeps from `xPercent: -108` to `xPercent: 8` (left edge → right edge)
- `scrub: 1.5` — smooth 1.5s lag behind scroll position
- `pin: true` — hero section is pinned for the full scroll duration
- `anticipatePin: 1` — prevents layout jump on fast scroll

### Performance Notes

- Only `transform` properties are animated (no `left`, `top`, `width`)
- `willChange: "transform"` applied to the car wrapper for GPU compositing
- `gsap.context()` used for scoped cleanup on unmount
- `ScrollTrigger.refresh()` called after mount to account for font/layout shifts

---

## Theme System

Theme state lives in `src/context/ThemeContext.jsx` and defaults to **dark mode**.

```jsx
const { isDark, toggleTheme } = useTheme();
```

Every component derives its colours from `isDark` at render time — no CSS variables, no class toggling. Transitions are handled with inline `transition: 'color 0.4s ease'` / `'background 0.4s ease'` on individual elements.

**`CarSVG`** receives `isDark` as a prop and switches between two full colour palettes:

| Token | Dark | Light |
|---|---|---|
| Body gradient | `#ffffff` | `#1a1230` |
| Wheel fill | `rgba(0,0,0,0.45)` | `rgba(18,12,48,0.88)` |
| Spoke stroke | `rgba(255,255,255,0.45)` | `rgba(255,255,255,0.55)` |
| Ground shadow | `rgba(255,255,255,0.04)` | `rgba(0,0,0,0.07)` |

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint across all source files |

---

## License

This project was created as a course assignment and is intended for educational purposes.
