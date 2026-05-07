# 🎨 Theme & Design System — AI Long-to-Short Video Generator

This file defines the visual identity and theme rules for this project.
All agents, AI assistants, and developers **MUST** follow these rules strictly.

---

## 🌑 Color Mode

- **Default mode: DARK** — The app always renders in dark mode. The `dark` class is applied to `<html>`.
- Do NOT implement a light/dark toggle unless explicitly requested.
- Do NOT remove the `dark` class from the root element.

---

## 🎨 Brand Color Palette

The brand uses a **purple-to-violet AI aesthetic** with vivid accent highlights.

| Token               | Value (CSS var)            | Usage                            |
|---------------------|----------------------------|----------------------------------|
| `--brand-primary`   | `#7c3aed` (violet-600)     | Primary CTAs, links, highlights  |
| `--brand-accent`    | `#a855f7` (purple-500)     | Hover states, glow effects       |
| `--brand-glow`      | `#8b5cf6` (violet-500)     | Gradient midpoint, glow halos    |
| `--brand-cyan`      | `#06b6d4` (cyan-500)       | Secondary accent, tags, badges   |
| `--brand-pink`      | `#ec4899` (pink-500)       | Feature icons, special highlights|
| Background          | `#0a0a0f`                  | Page background (near-black)     |
| Surface             | `#111118`                  | Cards, panels                    |
| Surface-raised      | `#1a1a24`                  | Elevated cards, modals           |
| Border              | `rgba(255,255,255,0.08)`   | Subtle borders                   |
| Text-primary        | `#f1f0ff`                  | Main readable text               |
| Text-muted          | `#9ca3af` (gray-400)       | Secondary/helper text            |

---

## 🔠 Typography

- **Font family:** `Inter` (Google Fonts) — loaded via Next.js `next/font/google`
- **Heading scale:** Use Tailwind `text-4xl` to `text-7xl` for hero headings
- **Body:** `text-base` (16px), line-height `leading-relaxed`
- **Font weight for headings:** `font-bold` or `font-extrabold`
- **Letter spacing for headings:** `tracking-tight`

---

## 📐 Spacing & Layout

- Use Tailwind spacing utilities (multiples of 4px).
- Max content width: `max-w-7xl` centered with `mx-auto px-4 sm:px-6 lg:px-8`.
- Section vertical padding: `py-20` to `py-28` for major sections.
- Card padding: `p-6` to `p-8`.

---

## 🌟 Visual Effects

- **Gradient text:** Use `bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent` for impactful headings.
- **Glow buttons:** Primary buttons should have `shadow-[0_0_24px_rgba(124,58,237,0.5)]` on hover.
- **Glassmorphism cards:** `bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl`.
- **Gradient backgrounds on sections:** Use radial/conic gradients with `--brand-primary` tones, very subtle (opacity 10–20%).
- **Animated gradient orbs:** Absolute-positioned blurred circles (`blur-3xl opacity-20`) as decorative background elements.

---

## 🧩 Component Rules

- **Buttons:**
  - Primary: `bg-violet-600 hover:bg-violet-500 text-white` with glow shadow on hover.
  - Secondary/Outline: `border border-violet-500/40 text-violet-300 hover:bg-violet-500/10`.
  - Size: `h-11 px-6 rounded-xl` for CTA buttons.
- **Cards:**
  - Use glassmorphism: `bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm`.
  - Hover: subtle scale `hover:scale-[1.02]` with transition.
- **Badges:**
  - Use `bg-violet-500/10 text-violet-300 border border-violet-500/20 rounded-full px-3 py-1 text-xs`.
- **Icons:**
  - Use `lucide-react` icons. Size `w-5 h-5` inline, `w-8 h-8` for feature cards.
  - Wrap feature icons in a `rounded-xl bg-violet-500/10 p-3` container.

---

## 🏗️ Section Conventions

Each major section should be a separate component in `components/sections/`:

| File                          | Section         |
|-------------------------------|-----------------|
| `header.tsx`                  | Sticky top nav  |
| `hero.tsx`                    | Hero / above fold|
| `how-it-works.tsx`            | Process steps   |
| `features.tsx`                | Feature grid    |
| `pricing.tsx`                 | Pricing cards   |
| `testimonials.tsx`            | Social proof    |
| `faq.tsx`                     | FAQ accordion   |
| `cta.tsx`                     | Final CTA strip |
| `footer.tsx`                  | Footer          |

---

## ✅ Agent Rules (MUST follow)

1. **Always use dark theme.** Never render white/light backgrounds on the page root.
2. **Always import fonts via `next/font/google`**, not CDN links.
3. **Use brand color tokens** (CSS vars or Tailwind violet/purple/cyan classes) — avoid generic grays or blues for accent elements.
4. **Use ShadCN UI components** from `@/components/ui/` for all interactive elements.
5. **Never hardcode hex colors** in JSX className strings — prefer Tailwind classes mapped to the brand palette above.
6. **All section components must be in** `components/sections/` and imported in `app/page.tsx`.
7. **Gradient text on major headings** is required — plain white headings are not acceptable for hero/feature sections.
8. **Add smooth transitions** (`transition-all duration-300`) on all interactive elements.
9. **Use `lucide-react`** for all icons — do not add other icon libraries.
10. **Mobile-first responsive design** — all layouts must work on 375px screens and up.
