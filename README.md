<div align="center">

# 👋 Hi, I'm Dinesh Kumar

### Full-Stack Developer — React · Node.js · PostgreSQL · MongoDB · Redis

This repo powers my personal portfolio — a fast, animated, dark-mode-ready site built from scratch with Next.js 15, showcasing my work, skills, and experience.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)](https://dinesh-kumar-n-portfolio.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**[🌐 Live Site](https://dinesh-kumar-n-portfolio.vercel.app/)** · **[🐛 Report an Issue](https://github.com/Dinesh-Kumar143/portfolio/issues)** · **[💼 LinkedIn](https://www.linkedin.com/in/dinesh-kumar17/)**

</div>

---

## 📖 Table of Contents

- [About](#-about-this-project)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Getting Started](#️-getting-started)
- [Project Structure](#-project-structure)
- [Customization](#-making-it-yours)
- [Sections Overview](#-sections-overview)
- [Deployment](#-deployment)
- [Contact](#-lets-connect)

---

## 🧠 About This Project

This portfolio isn't a drag-and-drop template — every section is built from typed, centralized data files (`src/data/*.ts`), so the entire site's content can be edited without ever touching a component. It's also a small demonstration of how I like to build real products: clean architecture, dark mode done properly (no flash-of-wrong-theme), scroll-triggered motion with zero animation-library bloat, and an animated modal gallery instead of an endless scroll of project cards.

> 💡 I'm an Full-stack developer who enjoys building and hardening production APIs — from secure backend systems to responsive React/React Native frontends. This site is where you can see that work in one place.

---

## 🚀 Features

| | |
|---|---|
| ⚡ **Next.js 15 + React 19** | Modern App Router conventions throughout |
| 🌓 **Light & Dark Mode** | Toggle with `localStorage` persistence — no flash on load |
| 🪄 **Scroll-Reveal Animations** | Custom `IntersectionObserver` hooks power reveal + timeline animations — no Framer Motion needed |
| 🗂️ **Project Modal Gallery** | 4 featured projects shown up front; "Show all projects" opens an animated modal with the full list |
| 🧩 **Typed Data Layer** | All bio, skills, experience, and project content lives in typed `.ts` files |
| 📱 **Fully Responsive** | From a 320px phone to a 4K monitor |
| 🔍 **SEO Ready** | Metadata & Open Graph tags out of the box |
| 🔤 **Optimized Typography** | `next/font` with Fraunces (serif), Inter (sans), and IBM Plex Mono |
| 🎯 **Interactive Hero** | Mouse-reactive gradient-orb background with parallax depth |

---

## 🛠️ Tech Stack

```
Frontend     → Next.js 15 · React 19 · TypeScript · Tailwind CSS
Animation    → Custom IntersectionObserver hooks
Fonts        → Fraunces · Inter · IBM Plex Mono (via next/font/google)
Deployment   → Vercel
```



## ⚙️ Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### 1. Clone & install

```bash
git clone https://github.com/Dinesh-Kumar143/portfolio.git
cd portfolio
npm install
```

### 2. Run it locally

```bash
npm run dev
```

Visit **http://localhost:3000** to view it.

### 3. Build for production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── projects/          # Project screenshots
│   ├── resume.pdf
│   └── Profile.jpeg
├── src/
│   ├── app/
│   │   ├── globals.css    # Design tokens + all component styles
│   │   ├── layout.tsx     # Root layout (fonts, theme init script)
│   │   └── page.tsx       # Home page composition
│   ├── components/
│   │   ├── layout/        # Navbar, Footer, MobileDrawer
│   │   ├── sections/      # Hero, About, Experience, Skills, Projects, Contact
│   │   └── ui/            # Buttons, project cards, section labels
│   ├── data/               # 🧠 Single source of truth for all content
│   │   ├── personal.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── hooks/              # useScrollReveal, useTimeline, useActiveSection
│   └── types/              # Shared TypeScript interfaces
```

---

## 🎨 Making It Yours

Everything is data-driven — customizing content means editing a `.ts` file, never JSX.

**Personal info** → `src/data/personal.ts`
```typescript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  email: "your.email@example.com",
  // ...
};
```

**Projects** → `src/data/projects.ts`
```typescript
{
  id: 1,
  title: "Project Name",
  description: "What it does and why it matters",
  tags: ["React", "Node.js"],
  liveUrl: "https://...",
  githubUrl: "https://github.com/...",
  imageUrl: "/projects/screenshot.png",
}
```

**Skills** → `src/data/skills.ts` · **Experience** → `src/data/experience.ts`

---

## 🧭 Sections Overview

| Section | What it shows |
|---|---|
| **Hero** | Name, title, availability status, bio, and CTA buttons |
| **About** | Bio paragraphs + a quick-facts card (experience, education, location, socials) |
| **Experience** | Animated vertical timeline of work history |
| **Skills** | Grouped skill pills by category (Frontend, Backend, Data & Caching, DevOps, Languages) |
| **Projects** | 4 featured project cards + a "Show all" modal with the complete list |
| **Contact** | Direct email, phone, and social links — no form, just the fastest way to reach me |

---

## 🚢 Deployment

**Vercel (recommended):**
1. Push to GitHub
2. Import the repo at [vercel.com](https://vercel.com)
3. Deploy — zero config needed 🚀

**Anywhere else:**
```bash
npm run build
npm start
```

---

## 🧑‍💻 Let's Connect

**Dinesh Kumar** — Full-Stack Developer, Karachi, Pakistan

[![GitHub](https://img.shields.io/badge/GitHub-Dinesh--Kumar143-181717?logo=github)](https://github.com/Dinesh-Kumar143)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-dinesh--kumar17-0A66C2?logo=linkedin)](https://www.linkedin.com/in/dinesh-kumar17/)
[![Email](https://img.shields.io/badge/Email-Dineshnarwani175%40gmail.com-D14836?logo=gmail&logoColor=white)](mailto:Dineshnarwani175@gmail.com)
[![Phone](https://img.shields.io/badge/Phone-%2B92%20336--3802440-25D366?logo=whatsapp&logoColor=white)](tel:+923363802440)

---

<div align="center">

### ⭐ If this inspired your own portfolio, a star means a lot!

*Built with Next.js, TypeScript, and a lot of attention to detail.*

</div>