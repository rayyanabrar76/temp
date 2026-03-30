# Orbital — Next.js + React Three Fiber Landing Page Template

A production-ready, animated landing page template built with Next.js 16, React Three Fiber, GSAP, Framer Motion, and Lenis smooth scroll. Drop in your content and ship.

---

## Preview

>![alt text](image.png)

---

## Stack

- **Next.js 16** — App Router, TypeScript
- **React Three Fiber + Drei** — 3D scene, orbital objects
- **@react-three/postprocessing** — Bloom and depth of field effects
- **GSAP** — Scroll-driven animations via `useGSAPEntry` hook
- **Framer Motion** — UI transitions and micro-interactions
- **Lenis (via SmoothScroll.tsx)** — Buttery smooth scroll
- **Tailwind CSS v4** — Utility styling

---

## Project Structure

```
orbital-nextjs-template/
├── public/
│   ├── logo/               # Your logo files go here
│   └── videos/             # Your background video goes here
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css     # CSS variables and global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main page — assemble sections here
│   ├── components/
│   │   ├── hub/            # Page sections
│   │   │   ├── Hero.tsx
│   │   │   ├── MarqueeHero.tsx
│   │   │   ├── Brands.tsx
│   │   │   ├── Capabilities.tsx
│   │   │   ├── Steps.tsx
│   │   │   ├── Pillars.tsx
│   │   │   ├── about.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/             # Reusable UI components
│   │       ├── Header.tsx
│   │       ├── FashionVideoGrid.tsx
│   │       └── SmoothScroll.tsx
│   └── hooks/
│       └── useGSAPEntry.ts # GSAP scroll-entry animation hook
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── package.json
└── README.md
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm run start
```

---

## Customization

### Content
Edit each section component inside `src/components/hub/`:
- `Hero.tsx` — headline, subheadline, CTA
- `Brands.tsx` — your brand or product cards
- `Capabilities.tsx` — your services or features
- `Steps.tsx` — your process steps
- `Pillars.tsx` — your values or key points
- `about.tsx` — about section copy
- `Footer.tsx` — links, copyright, socials
- `MarqueeHero.tsx` — scrolling ticker text

### Logo & Media
- Drop your logo into `public/logo/`
- Drop your background video into `public/videos/`
- Update file references in the relevant components

### Colors & Fonts
Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --bg: #F5F3EE;
  --ink: #0C0C0B;
  --ink-dim: #7A7872;
  --accent: #1A1A18;
}
```

Change fonts in `src/app/layout.tsx`.

### 3D Scene
Adjust orbit speed, geometry types, and postprocessing effects in the R3F scene component inside `src/components/`.

### GSAP Animations
The `useGSAPEntry` hook in `src/hooks/useGSAPEntry.ts` handles scroll-triggered entry animations. Adjust easing, duration, and stagger values there.

---

## Deployment

Deploy to Vercel in one command:

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo directly at [vercel.com](https://vercel.com).

---

## License

See `LICENSE.txt` for full terms.
- **Single License ($79)** — one end project
- **Extended License ($149)** — unlimited client projects

---

## Credits

- [Three.js](https://threejs.org) — MIT License
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) — MIT License
- [GSAP](https://gsap.com) — GreenSock Standard License
- [Framer Motion](https://www.framer.com/motion/) — MIT License
- [Lenis](https://github.com/studio-freight/lenis) — MIT License
- Fonts via [Google Fonts](https://fonts.google.com) — Open Font License

---

## Support

Questions? Email: rayyanabrar76@gmail.com