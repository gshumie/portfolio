# 🌐 Getasew Shumie — Personal Portfolio

[![Website](https://img.shields.io/website?down_color=red&down_message=offline&up_color=green&up_message=online&url=https%3A%2F%2Fgshumie.github.io%2Fportfolio%2F)](https://gshumie.github.io/portfolio/)
[![GitHub repo](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/gshumie/portfolio)
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?logo=googlechrome&logoColor=white)](https://gshumie.github.io/portfolio/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Modern, responsive personal developer portfolio showcasing full-stack web development projects, skills, certifications, and contact workflows.**

🔗 **Live Website:** [https://gshumie.github.io/portfolio/](https://gshumie.github.io/portfolio/)  
📌 **Projects Section:** [https://gshumie.github.io/portfolio/#projects](https://gshumie.github.io/portfolio/#projects)

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Featured Projects](#-featured-projects)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Contact Form Setup (Formspree)](#-contact-form-setup-formspree)
- [Deployment (GitHub Pages)](#-deployment-github-pages)
- [Skills Overview](#-skills-overview)
- [Certifications](#-certifications)
- [Contact & Connect](#-contact--connect)
- [License](#-license)

---

## 🌟 Overview

This repository contains the source code for the personal developer portfolio of **Getasew Shumie**, a Full-Stack Web Developer. The site serves as a comprehensive hub to demonstrate technical skills, showcase web development projects, present verified certifications, and enable potential employers, collaborators, or clients to get in touch.

---

## ✨ Key Features

- **🌓 Dark / Light Mode Switcher**: Seamless theme toggle with persistent user preference using `localStorage`.
- **📱 Fully Responsive**: Fluid, mobile-first design optimized for phones, tablets, and desktop displays.
- **⚡ Dynamic Interactivity**:
  - Typing text animation in the hero section.
  - Interactive skill progress meters.
  - Smooth scroll transitions and scroll-triggered reveal animations.
- **📂 Curated Project Showcase**: Highlighting production-grade applications with verified live demo and GitHub repository links.
- **📬 Accessible & Validated Contact Form**: Integrated with Formspree for direct email notifications with client-side validation.
- **📄 Downloadable Resume**: Direct one-click download for curriculum vitae (CV).
- **♿ Semantic & Accessible**: Semantic HTML tags, ARIA attributes, and accessible contrast ratios.

---

## 🚀 Featured Projects

All active projects feature live demos and accessible GitHub source code repositories:

| Project | Description | Live Demo | Source Code |
| :--- | :--- | :---: | :---: |
| **Cadence Ledger** | Full-stack personal finance and subscription ledger featuring dual-currency support (`USD` & `ETB`), Supabase multi-user authentication with instant demo mode, automated recurring bill scheduling, interactive Recharts analytics, CSV export, and installable PWA mobile support. | [🔗 Live Demo](https://cadence-ledger.vercel.app) | [💻 GitHub](https://github.com/gshumie/cadence-ledger) |
| **OrbitFlow** | Full-stack task and project management dashboard with a 4-column Kanban board, sprint velocity analytics, My Day focus view, Instant Demo Mode, and installable mobile PWA support. | [🔗 Live Demo](https://orbitflow-gray.vercel.app) | [💻 GitHub](https://github.com/gshumie/orbitflow) |
| **Habesha Luxe** | Modern e-commerce web application featuring Chapa payment API integration, cart management, and seamless administrative workflows. | [🔗 Live Demo](https://habesha-luxe.vercel.app/) | [💻 GitHub](https://github.com/gshumie/habesha-luxe) |
| **FolioMD** | High-craft Markdown to PDF / HTML converter built with clean Swiss UI aesthetics and client-side processing. | [🔗 Live Demo](https://folio-md.vercel.app) | [💻 GitHub](https://github.com/gshumie/FolioMD) |
| **NOVA** | Sleek, modern digital agency and SaaS landing page featuring responsive interactive layouts and seamless contact workflows. | [🔗 Live Demo](https://gshumie.github.io/nova/) | [💻 GitHub](https://github.com/gshumie/nova) |
| **Savora Express** | Responsive, multi-page restaurant website and frontend ordering demonstration with mobile-friendly layout. | [🔗 Live Demo](https://gshumie.github.io/Savora-express/) | [💻 GitHub](https://github.com/gshumie/Savora-express) |
| **Personal Portfolio** | The source code powering this modern, responsive portfolio site built with semantic HTML, CSS, and JavaScript. | [🔗 Live Demo](https://gshumie.github.io/portfolio/) | [💻 GitHub](https://github.com/gshumie/portfolio) |

---

## 🛠️ Tech Stack

- **Markup & Semantics:** HTML5
- **Styling & Layout:** CSS3 (Flexbox, CSS Grid, Custom CSS Properties / Variables)
- **Scripting & Interactivity:** Vanilla JavaScript (ES6+)
- **Form Handling:** Formspree API
- **Deployment & Hosting:** GitHub Pages / Vercel
- **Version Control:** Git & GitHub Actions (CI/CD)

---

## 📁 Project Structure

```plaintext
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment workflow
├── files/
│   └── Getasew_Shumie_CV.pdf   # Downloadable curriculum vitae (CV)
├── image/
│   └── profile.jpg             # Profile portrait asset
├── index.html                  # Main semantic HTML structure
├── style.css                   # Custom styling, dark/light themes, and responsive queries
├── script.js                   # Interactive logic (theme toggle, animations, form validation)
├── robots.txt                  # Search engine crawler instructions
├── sitemap.xml                 # XML sitemap for SEO discovery
├── LICENSE                     # MIT open-source license
└── README.md                   # Repository documentation
```

---

## 💻 Getting Started

To run or customize this portfolio locally:

### 1. Clone the repository
```bash
git clone https://github.com/gshumie/portfolio.git
cd portfolio
```

### 2. Open locally
You can open `index.html` directly in your favorite browser:
- **VS Code:** Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, right-click `index.html`, and select **"Open with Live Server"**.
- **Direct browser launch:**
  ```bash
  # Windows
  start index.html

  # macOS
  open index.html

  # Linux
  xdg-open index.html
  ```

---

## 📬 Contact Form Setup (Formspree)

The contact form is configured to send messages directly without a backend server:
1. Register an account at [formspree.io](https://formspree.io).
2. Create a new form endpoint to get your endpoint ID (e.g. `https://formspree.io/f/your_form_id`).
3. In `index.html`, update the `action` attribute on `<form id="contactForm">`:
   ```html
   <form id="contactForm" class="contact-form" action="https://formspree.io/f/xdeeaavo" method="POST" novalidate>
   ```
4. Submissions are delivered to your inbox with asynchronous client-side validation and feedback.

---

## 🚀 Deployment (GitHub Pages)

This project is configured for automated deployment via GitHub Actions:
1. Push your changes to the `main` branch of `https://github.com/gshumie/portfolio`.
2. In your repository on GitHub, go to **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. The `.github/workflows/deploy.yml` workflow automatically publishes the latest build to [https://gshumie.github.io/portfolio/](https://gshumie.github.io/portfolio/).

---

## 📊 Skills Overview

- **HTML5:** Semantic architecture, web accessibility (a11y), SEO optimization
- **CSS3:** Responsive layouts, Flexbox, Grid, keyframe animations, dark/light themes
- **JavaScript (ES6+):** DOM manipulation, asynchronous programming, APIs, event handling
- **Responsive Design:** Mobile-first approach, cross-browser compatibility
- **Version Control:** Git workflows, GitHub repository management, CI/CD with GitHub Actions

---

## 📜 Certifications

- **Responsive Web Design:** In-depth focus on semantic HTML, modern CSS layouts, and accessibility principles.
- **JavaScript Essentials:** Practical knowledge of DOM manipulation, events, APIs, and frontend interactivity.
- **GitHub Foundations:** Version control, collaboration workflows, and modern software development habits.

---

## 📬 Contact & Connect

Feel free to connect or reach out regarding web development opportunities, projects, or collaborations!

- **Email:** [getasewshumie@gmail.com](mailto:getasewshumie@gmail.com)
- **GitHub:** [@gshumie](https://github.com/gshumie)
- **LinkedIn:** [Getasew Shumie](https://www.linkedin.com/in/getasew-shumie-837a02456)
- **Portfolio:** [https://gshumie.github.io/portfolio/](https://gshumie.github.io/portfolio/)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
