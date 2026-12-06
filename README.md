# Karthik Sherigara — Portfolio

A cinematic, interactive developer & applied AI portfolio built for **Karthik Sherigara** (`B.Tech Computer Engineering`, University of Mumbai, Class of 2027).

Designed around a restrained luxury palette (**Obsidian `#0F0F10`**, **Chocolate Copper `#C87D55`**, **Warm Sand `#D6C7B2`**, and **Ivory White `#E8E6DF`**) with GPU-accelerated Three.js particle systems, scroll-driven storytelling, and tactile micro-interactions.

---

## Key Features

- **3D Particle Morph Hero (`CinematicHero` + `ParticleFaceCanvas`)**:
  - Particles emerge scattered across the viewport, swirl into facial coordinates, and crystallize into the hero portrait beneath a warm copper scan beam.
  - Cursor-reactive architectural dot-grid spotlight, magnetic CTA buttons, interactive role pills (`AI Engineer`, `Full Stack Developer`, `Product Builder`), and scroll-driven particle dissolution.
- **Interactive Identity & Topology (`WhoIAmPinned`)**:
  - Scroll-synced and clickable 4-chapter narrative (`Foundation` → `Applied AI` → `Full Stack` → `Execution`) with a 3D tilt spotlight card and a live `<canvas>` node-constellation visualizer that reacts to hover and click pulses.
- **Featured Systems & Use-Case Animations**:
  - **TradeMind** ([`KSS-1227/TradeMind`](https://github.com/KSS-1227/TradeMind)) — Trading & market intelligence workspace with live animated equity signal waveforms (`NVDA`, `AAPL`, `SPY`), technical + sentiment fusion, and ATR risk metrics.
  - **Multi-Modal GraphRAG Chatbot** ([`KSS-1227/awshackathon`](https://github.com/KSS-1227/awshackathon)) — AWS Hackathon multi-modal knowledge graph retrieval pipeline with animated graph traversal and hybrid scoring.
  - **Model Context Protocol (`MCPShowcase`)** — Interactive 5-pillar specification (`Tools`, `Agents`, `Workflows`, `Resources`, `Connections`) with a live bidirectional `HOST ↔ JSON-RPC 2.0 ↔ SANDBOX` packet animation.
- **3D Skills Galaxy (`SkillsGalaxyCanvas`)**:
  - Interactive Three.js Fibonacci-sphere skill constellation with drag inertia, raycast hover detection, and off-screen `IntersectionObserver` pausing.
- **Sticky Horizontal Experience Timeline (`EditorialTimeline`)**:
  - GPU-composited sticky horizontal scroll timeline (`2024 → 2026+`) powered by GSAP `ScrollTrigger` and Lenis smooth scroll.
- **Contact & Interactive Resume (`EditorialContact`)**:
  - One-click Gmail copy (`sherigarakarthik17@gmail.com`), direct links to [GitHub (`KSS-1227`)](https://github.com/KSS-1227) and [LinkedIn](https://www.linkedin.com/in/karthik-sherigara-406449453), plus an interactive Resume Preview modal and downloadable `public/resume.pdf`.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router, Static Prerendering)
- **Language & Styling**: TypeScript, Tailwind CSS
- **3D & Shaders**: Three.js (`BufferGeometry`, custom GLSL vertex/fragment `ShaderMaterial`)
- **Motion & Scroll**: GSAP (`ScrollTrigger`) + Lenis Smooth Scroll
- **Icons & Audio**: Lucide React, procedural Web Audio API sound effects

---

## Local Development & Deployment

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Typecheck
npx tsc --noEmit

# Build for production (Vercel-ready)
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deploy on Vercel
Import [`KSS-1227/Portfolio`](https://github.com/KSS-1227/Portfolio) in Vercel with the default **Next.js** preset (`next build`). No environment variables are required.
