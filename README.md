# Hirage Homes — React Hero Section

Full-screen hero with video background, glassmorphism navbar, and custom design system.

## Tech Stack
- **Vite** (dev server + bundler)
- **React 18**
- **Tailwind CSS 3**
- **lucide-react** (Chevron / Menu / X icons)

## Design System
| Token | Value |
|-------|-------|
| Primary purple | `#7b39fc` |
| Dark purple | `#2b2344` |
| Nav / UI font | Manrope |
| Buttons / tags | Cabin |
| Headlines | Instrument Serif |
| Body | Inter |

## Quick Start (requires Node.js ≥ 18)

> **First time only:** Install Node.js from https://nodejs.org (LTS version)

```bash
# Open this folder in VS Code → open the integrated terminal (Ctrl + `)

# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

## Build for Production / Hosting

```bash
# Create optimised build
npm run build

# Preview the production build locally
npm run preview
```

The `dist/` folder can be uploaded to any static host:
- **Netlify** — drag-and-drop the `dist/` folder at netlify.com/drop
- **Vercel** — `npx vercel` from this folder
- **GitHub Pages** — push `dist/` with `gh-pages` package

## Project Structure
```
hirage-hero-react/
├── index.html                  ← Google Fonts loaded here
├── tailwind.config.js          ← Custom fonts + brand colours
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css               ← Tailwind directives
│   └── components/
│       ├── Navbar.jsx          ← Desktop nav + mobile overlay
│       └── HeroSection.jsx     ← Video bg + hero content
```
