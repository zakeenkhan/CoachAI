# CoachAI – AI-Powered Career Coaching Platform

## Overview

CoachAI is a full‑stack career coaching application with a React + TypeScript frontend and an N8N‑based backend.
The app provides AI‑assisted coaching, career insights, and progress tracking through a modern, responsive UI,
with automation and data handled via N8N and Supabase.

## Features

- **AI coaching interface** powered by N8N workflows
- **Career insights and analytics** with visual dashboards
- **Skill and progress tracking**
- **Responsive design** for desktop and mobile
- **Supabase integration** for data and authentication
- **Modern UI** using Tailwind CSS, animations, and reusable components

## Screenshots

All screenshots are stored in the `public` folder and referenced directly.

### Main Interface

![Main Agent View](public/Agent.JPG)

### Dashboards & Views

![Dashboard](public/1.JPG)
![Career View](public/2.JPG)
![Skills / Insights](public/3.JPG)
![AI Chat](public/4.JPG)
![Progress Tracking](public/5.JPG)

### Supporting Flows & Context

![Additional Screen](public/0.JPG)
![Additional Screen](public/10.JPG)
![Grok Chat Model](public/GrokChatModel.JPG)
![Memory / Context Handling](public/Memory.JPG)

## Tech Stack

### Frontend

- React (TypeScript)
- Vite
- Tailwind CSS + `tailwindcss-animate`
- React Router DOM
- React Hook Form
- `@hookform/resolvers` + Zod (validation)
- Framer Motion (animations)
- Recharts (charts and analytics)
- React Toastify (notifications)
- Radix UI themes
- React Resizable Panels
- Lucide React (icons)

### Backend / Services

- **N8N** – workflow automation and orchestration
- **Supabase** (`@supabase/supabase-js`) – database and authentication
- REST / webhook integration between frontend and N8N

### Tooling

- TypeScript
- ESLint + `typescript-eslint`
- Vite dev/build tooling
- PostCSS / Autoprefixer
- Tailwind configuration files
- npm scripts for development and build

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- Running N8N instance
- Supabase project (URL and anon key)

### Installation

```bash
git clone https://github.com/your-username/CoachAI.git
cd CoachAI

npm install
# or
yarn
```

### Environment Configuration

Create a `.env` (or appropriate Vite env file such as `.env.local`) in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_N8N_WEBHOOK_URL=your_n8n_webhook_url
```

Adjust variable names if your actual config differs.

### Run the Application

```bash
npm run dev
# or
yarn dev
```

Then open the printed local URL (typically `http://localhost:5173`) in your browser.

## Project Structure (High Level)

```text
CoachAI/
├── public/                # Static assets (screenshots, robots.txt, etc.)
│   ├── 0.JPG
│   ├── 1.JPG
│   ├── 2.JPG
│   ├── 3.JPG
│   ├── 4.JPG
│   ├── 5.JPG
│   ├── 10.JPG
│   ├── Agent.JPG
│   ├── GrokChatModel.JPG
│   ├── Memory.JPG
│   └── robots.txt
├── src/                   # Application source
│   ├── App.tsx            # Root application component
│   └── ...                # Components, pages, hooks, utils, etc.
├── index.tsx              # React entry point
├── index.html             # HTML template
├── styles.css             # Global styles
├── package.json           # Scripts and dependencies
├── tailwind.config.cjs    # Tailwind configuration
├── postcss.config.cjs     # PostCSS configuration
├── tsconfig*.json         # TypeScript configs
└── vite.config.ts         # Vite configuration
```

## Scripts

Run from the project root:

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Notes

- The frontend communicates with N8N via configured webhook(s) (`VITE_N8N_WEBHOOK_URL`).
- Supabase is used for persistence and authentication via `@supabase/supabase-js`.
- All screenshots referenced above live in the `public` directory and are available without additional configuration.

