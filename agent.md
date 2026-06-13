# Go Green Website — Agent Guide

> A comprehensive reference for AI agents and developers working on this codebase.

---

## 📌 Project Overview

**Go Green** is a Next.js 16 landing page for a sustainability platform targeting Indonesian-speaking audiences. It promotes eco-friendly lifestyles through carbon tracking, global community features, renewable energy education, and global-impact awareness.

- **Language:** Indonesian (Bahasa Indonesia)
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Runtime:** React 19
- **Deployment:** Vercel (with `@vercel/analytics`)

---

## 🗂️ Project Structure

```
go-green-website/
├── app/
│   ├── globals.css          # Design tokens, Tailwind theme, dark mode variables
│   ├── layout.tsx           # Root layout — metadata, fonts, LayoutWrapper
│   ├── layout-wrapper.tsx   # Client wrapper that provides DarkModeContext
│   └── page.tsx             # Home page — composes all section components
├── components/
│   ├── navbar.tsx           # Fixed top nav with dark mode toggle
│   ├── hero.tsx             # Full-screen video hero section
│   ├── features.tsx         # 4-column features grid
│   ├── cta.tsx              # Gradient CTA with stats and benefits list
│   ├── footer.tsx           # Footer with links grid and social icons
│   └── ui/                  # shadcn/ui component primitives
├── lib/
│   ├── dark-mode-context.tsx  # React Context for dark/light mode state
│   └── utils.ts               # Utility helpers (e.g., cn())
├── public/                  # Static assets (icons, images)
├── next.config.mjs          # Next.js config (TS errors ignored, images unoptimized)
├── components.json          # shadcn/ui configuration
└── package.json
```

---

## 🧩 Component Architecture

### Page Composition (`app/page.tsx`)

The home page renders five components in order:

```
<Navbar />    → Fixed top navigation bar
<Hero />      → Full-screen video background hero
<Features />  → Feature cards grid (id="fitur")
<CTA />       → Call-to-action section (id="cta")
<Footer />    → Site footer with links and socials
```

### Component Details

| Component | File | Key Behaviour |
|-----------|------|---------------|
| `Navbar` | `components/navbar.tsx` | Fixed position, backdrop blur, dark mode toggle via `useDarkMode()` |
| `Hero` | `components/hero.tsx` | Full-viewport video background with overlay + dual CTA buttons + scroll indicator |
| `Features` | `components/features.tsx` | 4-column responsive grid with icon cards; icons from `lucide-react` |
| `CTA` | `components/cta.tsx` | Gradient section with benefits checklist + 4 stat cards |
| `Footer` | `components/footer.tsx` | 4-column link grid (Produk, Perusahaan, Sumber, Hukum) + social icons |

---

## 🎨 Design System

### Color Palette

The design uses a nature-inspired green palette defined in `app/globals.css` as CSS custom properties.

#### Light Mode
| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#618764` | Main brand green |
| `--primary-dark` | `#2B5748` | Dark green accents, headings |
| `--accent` / `--secondary` | `#9CB080` | Soft sage green |
| `--neutral-dark` | `#273338` | Dark text, dark UI |
| `--background` | `#FFFFFF` | Page background |
| `--card` | `#F8F9F7` | Card/section background |
| `--border` / `--muted` | `#E8EAE5` | Borders, subtle fills |

#### Dark Mode
| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#0F1111` | Deep dark background |
| `--card` | `#1A1D1F` | Dark card background |
| `--primary` | `#9CB080` | Sage green (lightened for dark) |
| `--muted-foreground` | `#9CB080` | Muted text |
| `--border` | `#2B3337` | Subtle dark borders |

### Typography

- **Sans font:** Geist Sans (`--font-geist-sans`) via `next/font/google`
- **Mono font:** Geist Mono (`--font-geist-mono`)
- Font variables injected on `<html>` element; applied via `font-sans` Tailwind class.

### Dark Mode Implementation

Dark mode is managed via a custom React Context (`lib/dark-mode-context.tsx`):

1. On mount, reads preference from `localStorage` (`darkMode` key), falls back to `prefers-color-scheme`.
2. Applies `.dark` class to `<html>` element.
3. Persists preference to `localStorage` on toggle.
4. **Provider:** `DarkModeProvider` wraps the app in `layout-wrapper.tsx`.
5. **Hook:** `useDarkMode()` returns `{ isDark, toggleDarkMode }`.

> ⚠️ All components that consume `useDarkMode()` must be marked `'use client'`.

### Tailwind Configuration

- Tailwind v4 is configured via PostCSS (`postcss.config.mjs`).
- Custom dark variant: `@custom-variant dark (&:is(.dark *))` — class-based, NOT media-query based.
- Animated utilities via `tw-animate-css`.
- shadcn/ui tokens imported via `shadcn/tailwind.css`.

---

## 🔧 Development

### Prerequisites

- Node.js 18+
- pnpm (preferred, `pnpm-lock.yaml` present) or npm

### Getting Started

```bash
# Install dependencies
pnpm install
# or
npm install

# Start development server
pnpm dev
# or
npm run dev
```

App will be available at `http://localhost:3000`.

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `next dev` | Start local dev server with HMR |
| `build` | `next build` | Production build |
| `start` | `next start` | Start production server |
| `lint` | `eslint .` | Run ESLint |

---

## 📦 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 16.2.6 | App framework (App Router) |
| `react` / `react-dom` | ^19 | UI library |
| `tailwindcss` | ^4.2.0 | Utility-first CSS |
| `shadcn` | ^4.8.0 | Component library primitives |
| `lucide-react` | ^1.16.0 | Icon library |
| `@vercel/analytics` | 1.6.1 | Production analytics (auto-disabled in dev) |
| `tw-animate-css` | ^1.4.0 | CSS animation utilities |
| `class-variance-authority` | ^0.7.1 | Variant-based className management |
| `clsx` + `tailwind-merge` | latest | Conditional className merging |

---

## 🌐 SEO & Metadata

Defined in `app/layout.tsx` via Next.js `Metadata` API:

```ts
title: 'Go Green - Solusi Ramah Lingkungan'
description: 'Platform untuk gaya hidup berkelanjutan dan ramah lingkungan'
lang: 'id'  // Indonesian
```

**Theme colors** for browser chrome:
- Light: `#618764`
- Dark: `#9CB080`

**Favicon strategy:** Separate icons for light/dark OS preference + SVG icon + Apple touch icon.

---

## ⚙️ Next.js Configuration (`next.config.mjs`)

```js
typescript.ignoreBuildErrors: true   // TypeScript errors won't block builds
images.unoptimized: true             // Images served as-is (no Next.js optimization)
```

> 💡 If adding new pages or API routes, note that TypeScript errors are suppressed during build. Always lint manually.

---

## 🛠️ Agent Guidelines

When making changes to this project, follow these rules:

### Adding New Sections / Components

1. Create the component file in `components/` with `'use client'` if it uses hooks or browser APIs.
2. Import and add to `app/page.tsx` in the correct position.
3. Use existing CSS custom properties (e.g., `text-foreground`, `bg-card`, `border-border`) — do NOT hardcode colors.
4. Follow the dark mode pattern: use Tailwind's `dark:` prefix which relies on `.dark` class on `<html>`.

### Styling Rules

- Use Tailwind utility classes; reference design tokens via `--color-*` variables.
- For dark mode styles, use `dark:` prefix (e.g., `dark:bg-neutral-dark`).
- Add hover/transition effects for interactive elements (see existing patterns in `features.tsx` and `cta.tsx`).
- Maintain responsive classes: `sm:`, `lg:` breakpoints.

### Dark Mode

- Never manipulate the `.dark` class directly in components — use `toggleDarkMode()` from `useDarkMode()`.
- New providers or contexts that rely on client-side state must go inside `layout-wrapper.tsx` or a dedicated wrapper.

### Internationalisation

- All user-facing text is in **Bahasa Indonesia**.
- Maintain this convention when adding new content.

### Analytics

- `@vercel/analytics` is conditionally rendered only in `production`:
  ```tsx
  {process.env.NODE_ENV === 'production' && <Analytics />}
  ```
- Do not remove this condition.

---

## 🚀 Deployment

This project is designed for **Vercel** deployment:

- Vercel Analytics is pre-configured.
- Theme color meta tags are set for mobile browser chrome.
- `images.unoptimized: true` is set — if switching to Vercel's image CDN, remove this flag and configure `remotePatterns` as needed.

The video asset in `Hero` is served from an external CDN (`d8j0ntlcm91z4.cloudfront.net`). If the CDN changes, update the `src` in `components/hero.tsx`.

---

## 📁 Public Assets

Store static assets in `public/`. Current expected icons:

| File | Purpose |
|------|---------|
| `/icon-light-32x32.png` | Favicon for light mode |
| `/icon-dark-32x32.png` | Favicon for dark mode |
| `/icon.svg` | SVG favicon (all modes) |
| `/apple-icon.png` | Apple touch icon |

---

*Last updated: June 2026*
