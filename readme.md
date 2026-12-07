<div align="center">

<img src="./public/assets/images/og-image.png" alt="Rayyan Ahmed — Frontend Developer portfolio" width="100%">

# Rayyan Ahmed — Frontend Developer

**A fast, accessible, and thoughtfully designed portfolio for ideas that deserve to feel real.**

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Visit_Now-ef476f?style=for-the-badge&logo=githubpages&logoColor=white)](https://rayyan-ahmed-coder.github.io/My_Portfolio/)
[![GitHub](https://img.shields.io/badge/GitHub-Rayyan--ahmed--coder-181717?style=for-the-badge&logo=github)](https://github.com/Rayyan-ahmed-coder)

[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)

</div>

---

## ✨ About

This repository contains my personal developer portfolio: a responsive React 19 experience focused on **performance, accessibility, responsive design, and memorable interaction details**.

It combines a polished visual identity with a practical frontend stack, automated testing and security checks, Lighthouse quality gates, PWA support, and a GitHub Actions deployment pipeline.

The portfolio includes:

- A focused introduction and availability card
- A project showcase
- About and skills sections
- An interactive Discover → Build → Launch process
- Portfolio analytics generated from project data
- A working contact form
- Theme switching
- Keyboard-friendly command navigation
- Scroll progress and back-to-top controls
- Offline support and update notifications
- Resume and social links

---

## 🌐 Live

**[View the portfolio](https://rayyan-ahmed-coder.github.io/My_Portfolio/)**

The site is published with GitHub Pages at:

```text
https://rayyan-ahmed-coder.github.io/My_Portfolio/
```

---

## 🚀 Featured Projects

| Project | Description | Stack | Link |
|:--|:--|:--|:--|
| **Calculator** | A responsive calculator for everyday arithmetic with a clean, accessible interface. | HTML, CSS, JavaScript | [Live demo](https://rayyan-ahmed-coder.github.io/Calculator/) |
| **Air Jumper** | A browser game with canvas animation, collision detection, particles, and dynamic environments. | HTML Canvas, TypeScript | [Live demo](https://rayyan-ahmed-coder.github.io/Air_jumper.game/) |
| **Personal Portfolio** | This portfolio experience, built as a component-driven and data-backed React application. | React, TypeScript, CSS | [Repository](https://github.com/Rayyan-ahmed-coder/My_Portfolio) |

---

## 🧰 Technology Stack

### Core

| Technology | Usage |
|:--|:--|
| React 19 | Component-based interface and application structure |
| TypeScript | Static typing and safer application code |
| Vite 6 | Development server and production build pipeline |
| CSS | Responsive layouts, themes, and micro-interactions |
| Lucide React | Consistent interface icons |

### Quality and tooling

| Tool | Purpose |
|:--|:--|
| Vitest | Unit and component testing |
| Testing Library | Accessibility-oriented React testing |
| ESLint | Code quality and React/TypeScript rules |
| Prettier | Consistent source formatting |
| Lightning CSS | CSS transformation and optimization |
| Lighthouse CI | Performance, accessibility, SEO, and best-practice checks |
| GitHub Actions | Validation and deployment automation |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A[React UI] --> B[Typed Components]
    B --> C[JSON Project Data]
    B --> D[JSON Feature Data]
    B --> E[Theme and Navigation Modules]
    A --> F[Command Panel]
    A --> G[Service Worker]
    G --> H[App Shell Cache]
    G --> I[Offline Page]
    J[Vite Build] --> K[Optimized Assets]
    K --> L[GitHub Pages]
    M[GitHub Actions] --> J
    M --> N[Tests and Lint]
    M --> O[CodeQL and Secret Scan]
```

Key project areas:

- `src/components/` — React sections and interactive UI
- `src/data/` — Project, technology, feature, and command data
- `src/modules/` — Theme, navigation, scrolling, and cursor behavior
- `src/core/` — Shared configuration and utilities
- `src/css/style.css` — Main design system and responsive styles
- `src/sw.ts` — Custom inject-manifest service worker
- `.github/workflows/pipeline.yml` — CI validation and GitHub Pages deployment

---

## ⚡ Experience Highlights

- **Responsive by default** — layouts adapt across mobile, tablet, laptop, and wide screens
- **Accessible interactions** — semantic markup, keyboard navigation, skip links, and reduced-motion support
- **Theme-aware** — light and dark themes with persistent local preferences
- **PWA-ready** — installable app metadata, precaching, runtime image caching, updates, and offline fallback
- **Performance-oriented** — hashed chunks, React vendor splitting, asset inlining, tree shaking, and Brotli/Gzip compression
- **SEO-ready** — canonical URL, Open Graph and Twitter metadata, sitemap, robots file, and JSON-LD structured data
- **Privacy-conscious** — strict-origin referrer policy and an explicit content security policy

---

## 🛠️ Local Development

### Prerequisites

- Node.js 22 or newer
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Rayyan-ahmed-coder/My_Portfolio.git
cd My_Portfolio
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure the contact form

Copy the example environment file:

```bash
cp .env.example .env.local
```

Set your Web3Forms access key:

```dotenv
VITE_WEB3FORMS_KEY="your_web3forms_access_key"
```

> Keep real keys outside source control. `.env.local` is excluded by the repository's local environment setup.

### 4. Start development

```bash
npm run dev
```

Open `http://localhost:5173`.

---

## 📋 Available Scripts

| Command | Description |
|:--|:--|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Type-check both the app and service worker |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run coverage` | Generate test coverage |
| `npm run lint` | Lint the workspace |
| `npm run format:check` | Check source formatting |
| `npm run format` | Format source files |

---

## 🔐 Security

Security findings should not be opened as public issues or pull requests.

- Read the [Security Policy](./SECURITY.md)
- Review the public [.well-known/security.txt](./public/.well-known/security.txt)
- Report vulnerabilities responsibly by email: **rayyan.workhost@gmail.com**

The CI workflow includes secret scanning, CodeQL analysis, dependency auditing, tests, linting, and formatting checks before deployment.

---

## 🔁 Deployment Pipeline

Every push and pull request to `main`, `master`, or `dev` triggers validation. A push to `main` additionally builds and publishes the site to GitHub Pages after the checks pass.

The workflow uses Node.js 22 and runs:

- Prettier formatting checks
- ESLint
- TruffleHog secret scanning
- Production dependency audit
- Vitest tests
- CodeQL static analysis
- Lighthouse CI
- GitHub Pages deployment

---

## 🤝 Contributing

Ideas and improvements are welcome.

1. Fork the repository
2. Create a descriptive branch
3. Make focused changes
4. Run `npm run typecheck`, `npm test`, and `npm run lint`
5. Open a pull request

For substantial design or architecture changes, open an issue first so the approach can be discussed.

---

## 📬 Contact

- **Email:** [rayyan.workhost@gmail.com](mailto:rayyan.workhost@gmail.com)
- **Portfolio:** [rayyan-ahmed-coder.github.io/My_Portfolio](https://rayyan-ahmed-coder.github.io/My_Portfolio/)
- **GitHub:** [github.com/Rayyan-ahmed-coder](https://github.com/Rayyan-ahmed-coder)

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).

<div align="center">

**Built with curiosity, care, and React.**

<sub>Rayyan Ahmed — Frontend Developer</sub>

</div>
