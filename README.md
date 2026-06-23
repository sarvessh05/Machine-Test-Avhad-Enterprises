# Lumora — Interactive Product Showcase

A modern product showcase application built with React, featuring live search and filters, smooth Framer Motion animations, and an interactive 3D product viewer powered by React Three Fiber. Product data is fetched from the [Fake Store API](https://fakestoreapi.com).

---

## Tech Stack

- **React 19** + **TypeScript**
- **TanStack Router** — file-based routing with SSR support
- **TanStack Query** — data fetching, caching, and loading/error states
- **Framer Motion** — page transitions, card animations, gallery transitions
- **React Three Fiber** + **Three.js** — interactive 3D product viewer
- **Tailwind CSS v4** — utility-first styling
- **shadcn/ui** + **Radix UI** — accessible component primitives
- **Vite** — build tool and dev server

---

## Features

- **Product Listing** — grid of all products with image, name, price, rating, and category
- **Search** — instant full-text filter across product titles and categories
- **Category Filter** — dropdown populated from `GET /categories`
- **Price Sorting** — Featured / Price Low→High / Price High→Low / Top Rated
- **Product Detail Page** — image gallery with 4 views, description, features list, rating
- **Related Products** — same-category products shown at the bottom of each detail page
- **Image Gallery** — slide transitions with thumbnails, dot indicators, and prev/next navigation
- **3D Viewer** — auto-rotating model with drag rotation, scroll zoom, and 5 color swatches
- **Loading Skeletons** — shimmer placeholders for grid and detail views
- **Error & Empty States** — retry-able error UI and empty state for filtered results

---

## Prerequisites

- **Node.js** v18 or later — [nodejs.org](https://nodejs.org)
- **npm**, **yarn**, **pnpm**, or **bun**

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd "Machine Test - Avhad Enterprises"
```

### 2. Install dependencies

```bash
# npm
npm install

# yarn
yarn install

# pnpm
pnpm install

# bun
bun install
```

### 3. Start the development server

```bash
# npm
npm run dev

# yarn
yarn dev

# pnpm
pnpm dev

# bun
bun dev
```

The app will be available at **http://localhost:8080**

> If port 8080 is busy, Vite will pick the next available port and print it in the terminal.

---

## Available Scripts

| Script | Command | Description |
|---|---|---|
| Development server | `npm run dev` | Starts Vite dev server with HMR |
| Production build | `npm run build` | Builds the app for production |
| Development build | `npm run build:dev` | Builds in development mode |
| Preview build | `npm run preview` | Serves the production build locally |
| Lint | `npm run lint` | Runs ESLint across all source files |
| Format | `npm run format` | Formats all files with Prettier |

---

## Project Structure

```
src/
├── components/
│   ├── ui/               # shadcn/ui primitives
│   ├── Navbar.tsx         # Top navigation bar
│   ├── ProductCard.tsx    # Product grid card with hover animations
│   ├── ProductScene.tsx   # Three.js canvas scene
│   ├── ProductViewer3D.tsx # 3D viewer wrapper with controls
│   ├── RatingStars.tsx    # Star rating display
│   ├── Skeletons.tsx      # Loading skeleton components
│   └── States.tsx         # Error and empty state components
├── lib/
│   ├── api.ts             # Fake Store API queries and helpers
│   └── error-reporting.ts # Error boundary reporting utility
├── routes/
│   ├── __root.tsx         # Root layout with navbar and page transitions
│   ├── index.tsx          # Product listing page
│   └── products.$id.tsx   # Product detail page
└── styles.css             # Global styles and Tailwind base
```

---

## API

All data comes from the [Fake Store API](https://fakestoreapi.com) — no API key required.

| Endpoint | Used for |
|---|---|
| `GET /products` | Product listing page |
| `GET /products/:id` | Product detail page |
| `GET /products/categories` | Category filter dropdown |
| `GET /products/category/:name` | (Available via `fetchByCategory`) |
