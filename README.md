# SADiQUE. — Personal Portfolio (`pmsadique.in`)

A dark-premium personal portfolio website for **Muhammed Sadique** (`pmsadique.in`), crafted with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Fonts:** Syne, Plus Jakarta Sans, and JetBrains Mono via `next/font/google`

---

## Sections & Features

- **Navbar:** `SADiQUE.` wordmark, active section tracking, smooth anchor navigation, responsive mobile drawer, and `Let's Talk` CTA.
- **Hero Section:** Editorial typography introduction (`HELLO, I'M` / `MUHAMMED SADIQUE`), role discipline bar, CTAs (`Explore My Work` & `Let's Talk`), and a studio portrait placeholder frame.
- **About Me:** Narrative highlighting creativity, design thinking, and digital problem solving, paired with editable availability and base metadata.
- **Services:** Six structured service cards covering Graphic Design, Video Editing, Digital Marketing, Website Development, SEO Optimization, and Social Media Management.
- **Skills & Tools:** Dedicated showcase for Adobe Photoshop, Illustrator, Premiere Pro, Canva, WordPress, Next.js, SEO, and Meta Ads.
- **Selected Work:** Interactive category filter bar (`All`, `Graphic Design`, `Branding`, `Website`, `Social Media`, `Video Editing`) and accessible project preview modal using replaceable image placeholders.
- **My Process:** Five-stage workflow (`Discover` → `Plan` → `Design` → `Develop` → `Deliver`).
- **Contact Section:** Client-side and server-side validated contact form (`/api/contact`), copy-to-clipboard email, editable contact details, and configurable WhatsApp CTA.
- **SEO & Metadata:** Open Graph image generator (`src/app/opengraph-image.tsx`), custom icon (`src/app/icon.tsx`), `sitemap.xml`, `robots.txt`, and `Person` JSON-LD structured data.

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional)**

   Copy `.env.example` to `.env.local` and update your contact email and WhatsApp number:

   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production**

   ```bash
   npm run build
   npm start
   ```

> **Note for restricted Windows environments:** If Windows Application Control blocks native `.node` SWC binaries locally, install `@next/swc-wasm-nodejs` (included in `devDependencies`) and run builds using `--webpack` with `NEXT_TEST_WASM_DIR` pointing to `node_modules/@next/swc-wasm-nodejs`.

---

## Customization Guide

All editable content, contact placeholders, social links, and project entries are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **Personal Details & WhatsApp:** Update `siteConfig.contact` (or set `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, and `NEXT_PUBLIC_WHATSAPP_DISPLAY` in `.env.local` / Vercel).
- **Social Links:** Update `siteConfig.socialLinks` with your live Instagram, LinkedIn, Behance, and GitHub URLs.
- **Portrait & Project Images:** Replace the placeholder artwork in `public/images/` (`profile-placeholder.svg` and `public/images/projects/*.svg`) with your photography or case study renders (`.jpg`, `.png`, or `.webp`) and update the corresponding paths in `src/data/portfolio.ts`.
- **Contact Form Delivery:** Wire your preferred email provider (such as Resend, Nodemailer, or Formspree) inside [`src/app/api/contact/route.ts`](src/app/api/contact/route.ts).

---

## Deploying to GitHub & Vercel

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release for pmsadique.in"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Import the repository in the [Vercel Dashboard](https://vercel.com/new).
   - Add optional environment variables (`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_WHATSAPP_DISPLAY`).
   - Deploy (`npm run build` runs automatically).
   - Attach your custom domain `pmsadique.in` under **Project Settings → Domains**.
