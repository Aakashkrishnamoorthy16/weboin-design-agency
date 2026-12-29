# PixelCraft Studio — Design Agency Homepage

A modern, responsive design agency homepage built as a task-based evaluation
for the Next.js Developer Internship at Weboin Technologies Pvt Ltd.

**Live demo:** _deployment link to be added after Vercel deploy_

## Tech Stack

- **Next.js 15** (App Router, functional components)
- **React 19**
- **Tailwind CSS 3** for styling
- **next/image** for optimised portfolio thumbnails (Unsplash source images)

## Sections

1. **Hero** — agency name, tagline, CTA buttons, gradient background, stats
2. **Services** — 4 service cards (UI/UX, Web Development, Branding, Digital Marketing)
3. **Portfolio** — 6-project responsive grid with hover zoom effects
4. **Contact** — form with client-side validation and success message

## Additional Features

- Dark mode toggle
- SEO metadata + Open Graph tags via Next.js `metadata` API
- Smooth-scroll navigation with mobile menu
- Entrance / float animations
- Fully responsive (mobile, tablet, desktop)

## Project Structure

```
app/
  layout.js      Root layout + SEO metadata
  page.js        Homepage composition
  globals.css    Tailwind + base styles
components/
  Navbar.js      Sticky nav, dark-mode toggle, mobile menu
  Hero.js        Hero section
  Services.js    Services section
  Portfolio.js   Portfolio grid
  Contact.js     Contact form with validation
  Footer.js      Footer
data/
  content.js     Services & projects data
```

## Setup Instructions

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Production build:

```bash
npm run build
npm start
```

## Assumptions

- Agency name, copy, stats and portfolio projects are sample content created
  for this assignment.
- The contact form is front-end only; on submit it validates input and shows
  a success message (no backend/email integration).
- Portfolio images are loaded from Unsplash.

## Author

Aakash Krishnamoorthy — 2026 B.Tech Information Technology graduate, Chennai.
GitHub: https://github.com/Aakashkrishnamoorthy16
