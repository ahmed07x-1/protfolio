# Mohd Younus Ahmed – Portfolio (React + Vite)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build for production

```bash
npm run build    # output in dist/
npm run preview  # serve the built site locally
```

## Updating content

All text, skills, projects, experience and links are in `src/data/portfolio.js`.
Edit that file to add a project or skill; no component changes needed.

- Profile photo: `public/assets/PROFILE.png`
- Resume PDF: `public/assets/Mohd-Younus-Ahmed-Resume.pdf` (replace it, keep the name)

## Structure

```
src/
  data/portfolio.js      all content
  components/            Navbar, Hero, About, Skills, Projects, Contact,
                         Timeline (Education / Experience / Certifications),
                         Section (fade-in wrapper + scroll helper)
  hooks/                 useTypingEffect, useActiveSection
  index.css              styles
```

## Deploying (Vercel / Netlify)

- Root directory: `my-portfolio`
- Build command: `npm run build`
- Output directory: `dist`
