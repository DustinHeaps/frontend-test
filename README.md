# Booking Search & Results (Next.js Frontend Test)

A responsive Search + Results page for a booking-style SaaS app built with **Next.js (App Router)**, **React hooks**, **TypeScript**, and **Tailwind CSS**.

## Features

- Search form fields:
  - Destination (text)
  - Check-in date
  - Check-out date
  - Number of guests
  - Search button
- Basic validation:
  - Required fields
  - Valid date range (check-out must be after check-in)
- Results displayed as responsive cards/grid:
  - Image
  - Hotel name
  - Rating
  - Price
- UI states:
  - Loading state
  - Skeleton loaders
  - Empty state (no results)
  - Error state
- Bonus:
  - Sorting by rating / price

---

## Tech Stack

- **Next.js (App Router)**
- **React + Hooks**
- **TypeScript**
- **Tailwind CSS**
- Mock API fetch using local data

---

## Run locally
```bash
npm install
npm run dev
visit http://localhost:3000