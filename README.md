# Mohd Younus Ahmed – Developer Portfolio

**Live site:** https://mohd-younus-portfolio.netlify.app

Personal portfolio of **Mohd Younus Ahmed**, Full Stack Developer (Java, Spring Boot, React.js, MySQL) and Certified Ethical Hacker (CEH v13).
Built with **React + Vite** and deployed on **Netlify**.

---

## ✨ Features

- Responsive layout for desktop, tablet and mobile, with a hamburger menu on small screens
- Sticky navbar with smooth scrolling and active-section highlighting
- Typing animation in the hero section
- Fade-in animations as sections scroll into view
- Skills grouped by category (Languages, Back-End, Front-End, Databases, DevOps & Tools, Security)
- Project cards with tech tags and live demo links
- Education, Experience & Training, and Certifications timelines
- One-click resume download
- Clickable contact cards (email, phone, GitHub, LinkedIn)
- All content in a single data file, so updates take one edit

## 🛠️ Tech Stack

| Area        | Tools                                        |
|-------------|----------------------------------------------|
| Framework   | React 19                                     |
| Build tool  | Vite 7                                       |
| Styling     | CSS3 (custom, responsive, glassmorphism)     |
| Icons/Fonts | Font Awesome, Google Fonts (Poppins)         |
| Hosting     | Netlify (auto-deploys from `main`)           |

## 🚀 Featured Projects

| Project | Description | Live |
|---------|-------------|------|
| **MediReach** | Full stack medicine donation platform with 4 roles, JWT + Spring Security, OCR scanning, Docker on Render, TiDB | [Demo](https://medireach-frontend.vercel.app/) |
| **SpendSense** | React expense tracker with Context API and Recharts | [Demo](https://spendsense-expense-tracker.vercel.app/) |
| **TastyKart** | Food ordering app with cart and a JSON Server API | [Demo](https://tastykart.netlify.app/) |
| **Recipe Management System** | Normalized MySQL database with JOINs and aggregates | — |
| **Farm Connect** | Java OOP console application | — |

## 📁 Project Structure

```
my-portfolio/
├── public/assets/          # Profile photo and resume PDF
├── src/
│   ├── data/portfolio.js   # All site content (edit here to update)
│   ├── components/         # Navbar, Hero, About, Skills, Projects,
│   │                       # Timeline, Contact, Section
│   ├── hooks/              # useTypingEffect, useActiveSection
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
netlify.toml                # Netlify build settings
```

## 💻 Run Locally

```bash
git clone https://github.com/ahmed07x-1/protfolio.git
cd protfolio/my-portfolio
npm install
npm run dev
```

Then open http://localhost:5173

## 📦 Build

```bash
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## ✏️ Updating Content

All text, skills, projects, experience and links live in **`my-portfolio/src/data/portfolio.js`**.
To add a new project or skill, add an entry to that file; no component changes are needed.

- Profile photo: `my-portfolio/public/assets/PROFILE.png`
- Resume: `my-portfolio/public/assets/Mohd-Younus-Ahmed-Resume.pdf` (replace the file and keep the same name)

## 🌐 Deployment

Deployed on **Netlify**. Every push to `main` triggers a new build.
Build settings are in `netlify.toml`:

- Base directory: `my-portfolio`
- Build command: `npm run build`
- Publish directory: `dist`

## 📬 Contact

- **Email:** mohdyounus2004@gmail.com
- **LinkedIn:** [mohd-younus-ahmed](https://www.linkedin.com/in/mohd-younus-ahmed-5746b9239)
- **GitHub:** [ahmed07x-1](https://github.com/ahmed07x-1)

---

© 2026 Mohd Younus Ahmed
