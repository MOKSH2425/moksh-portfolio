# ✨ Moksh Shah — Portfolio v3

**Stack:** Next.js 16 · React 18 · CSS Modules · GSAP

---

## 🚀 Quick Start

```bash
npm ci
npm run dev
# http://localhost:3000
```

Run `npm run lint` for ESLint checks and `npm run build` for a production build.

---

## 🗂 Structure

```
app/
  layout.js          → Root layout + SEO meta
  page.js            → Assembles all sections
  globals.css        → Reset, utilities, keyframes

components/
  Navbar/            → Sticky glass navbar, scroll spy, mobile drawer
  Hero/              → Gradient mesh, typewriter, stats, socials
  About/             → Bio, photo card, info chips
  Experience/        → React Native internship and Flutter freelance delivery
  Skills/            → Glass skill cards
  Projects/          → 3D tilt cards, featured layout
  Education/         → Animated timeline
  Contact/           → Info card + clean form
  Footer/            → Brand, nav links, contact
  ui/                 → Immersive background, particles, badges, marquee, contact shortcut

constants/
  index.js           → Active nav, experience, skills, projects, education, and social data
  nav.js              → Re-export of active navigation data
  projects.js         → Older project dataset retained for reference
  skills.js           → Older skill dataset retained for reference

hooks/
  useGSAP.js          → Scroll-triggered reveal hook
  useTypewriter.js    → Animated role text

styles/
  variables.css      → Design tokens imported by app/globals.css
```

---

## ✏️ Personalise

| What                     | Where                            |
| ------------------------ | -------------------------------- |
| Page content             | `constants/index.js`             |
| Typed roles              | `hooks/useTypewriter.js`         |
| Colors and layout tokens | `styles/variables.css`           |
| SEO metadata             | `app/layout.js`                  |
| Social links             | `constants/index.js` → `SOCIALS` |

---

## Photo and Resume

The About section uses `public/assets/img/moksh.jpg`. The resume download uses `public/assets/CV_WEBDEV_MOKSH_FULLSTACK.pdf`.

---

## Contact Form

The form posts to the Formspree endpoint configured in `components/Contact/Contact.jsx`. Replace that URL to use a different Formspree form. Required-field validation and success or failure feedback are included.

---

## 🌐 Deploy

```bash
# Vercel (recommended)
npx vercel

# or push to GitHub → connect at vercel.com (zero config)
```

---

Made with 💜 by **Moksh Shah** · shahmoksh7@gmail.com · Surat, India
