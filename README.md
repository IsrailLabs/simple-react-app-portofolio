<div align="center">

# Personal Portfolio

**A sleek, responsive personal portfolio built with React, TypeScript, and Tailwind CSS.**

[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-20232A?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-Bundler-20232A?style=for-the-badge&logo=vite&logoColor=646CFF)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Modern_UI-20232A?style=for-the-badge&logo=tailwind-css&logoColor=38B2AC)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20232A?style=for-the-badge)](LICENSE)

[Live Demo](https://simple-react-app-portofolio.vercel.app/) · [Report Bug](#) · [Request Feature](#)

</div>

---

## Overview

A fast, minimalist single-page portfolio built with **React** and **TypeScript** to showcase featured projects, technical skills, and contact links. Designed with a dark-mode aesthetic, smooth micro-interactions, and a mobile-first responsive layout.

<!-- Replace with a screenshot of your deployed portfolio -->
<!-- ![Portfolio Preview](./public/preview.png) -->

---

## Key Features

- **Modern Dark-Mode UI** — High-contrast slate palette (`#0f172a`) accented with `1px` glassmorphic borders and clear typographic hierarchy.
- **End-to-End Type Safety** — Strictly typed component props, project schemas, and configuration files powered by TypeScript.
- **Bento-Style Responsive Grid** — Asymmetric layout that adapts cleanly across desktop, tablet, and mobile viewports.
- **Smooth Micro-Interactions** — Subtle hover elevations, active scroll-spy navigation, and GPU-accelerated transitions.
- **Modular Component Architecture** — Decoupled `.tsx` components (`Navbar`, `Hero`, `ProjectCard`, `TechStack`, `Contact`) driven by a centralized data file for easy customization.

---

## Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | React 19 (Functional Components & Hooks) |
| **Language** | TypeScript 5 |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS |
| **Deployment** | Vercel / Netlify / GitHub Pages |

---

## Project Structure

```text
├── public/              # Static assets (favicon, preview image, resume PDF)
├── src/
│   ├── components/      # Reusable UI components (Navbar, Hero, ProjectCard, etc.)
│   ├── data/            # Typed portfolio content (projects, skills, social links)
│   ├── types/           # Shared TypeScript interfaces
│   ├── App.tsx          # Root layout & section composition
│   └── main.tsx         # Application entry point
├── index.html
├── package.json
└── tsconfig.json