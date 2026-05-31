# FitLife Gym

A modern, responsive gym & fitness website built with React, Tailwind CSS, and Framer Motion.

## Features

- **Home Page** — Hero section, statistics, trainer showcase, testimonials
- **Workout Routines** — Beginner/Intermediate/Advanced weekly schedules with progress tracking
- **Diet Plans** — Goal-based meal plans, calorie/protein tracking, water intake, BMI calculator
- **User Dashboard** — Profile management, weight tracking graph, workout history, streak counter
- **Membership Plans** — Basic, Standard, and Premium pricing tiers
- **Contact Page** — Contact form, Google Maps, gym hours
- **Admin Panel** — User management, workout/diet plan editing, member statistics

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Recharts
- React Router
- LocalStorage API (mock backend)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Demo Credentials

- **Admin:** admin@fitlife.com / admin123
- Register a new account for member features

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── api/          # API services (auth, workouts, diet, storage)
├── components/   # Reusable UI and feature components
├── context/      # React context (Auth)
├── data/         # Seed data
├── pages/        # Route pages
├── types/        # TypeScript interfaces
└── utils/        # Helper functions
```
