# Dwello

A responsive, single-page real estate landing page built with React, Vite and Tailwind CSS.

## What's on the page

- **Navigation bar** with a collapsible menu on small screens
- **Hero section** with a headline and house image
- **Search bar** with Location, Type and Price Range fields
- **About section** with property and agent statistics
- **Why Choose Us** section with four feature cards

This is a front end only. The search form, navigation links, icon buttons and "Sign up" buttons do not do anything yet, and there is no backend or database. The statistics are hard-coded.

## Tech stack

| Tool | Purpose |
| --- | --- |
| React 19 | User interface |
| Vite 8 | Development server and build |
| Tailwind CSS 4 | Styling |
| lucide-react | Icons |
| ESLint 10 | Code checks |

## Requirements

- [Node.js](https://nodejs.org) 20.19+, 22.13+ or 24+ (the current LTS is recommended). npm is included.
- A modern web browser
- A code editor such as VS Code (optional)

## Getting started

Open a terminal in the project folder (the one containing `package.json`), then run:

```bash
npm ci
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173. Press `Ctrl + C` to stop the server.


## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with live reload |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally (run `build` first) |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```
dwello/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/              
└── src/
    ├── main.jsx         # entry point
    ├── App.jsx          # page layout
    ├── index.css        # Tailwind and theme colours
    ├── assets/
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── SearchBar.jsx
        ├── About.jsx
        ├── WhyChooseUs.jsx
        └── Button.jsx
```
