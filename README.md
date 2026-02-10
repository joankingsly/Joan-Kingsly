# Ecommerce Store

A full ecommerce website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Zustand.

## Features

- **Home** – Featured products and full product catalog
- **Product detail** – Image, description, quantity selector, add to cart
- **Cart** – Line items, quantity update, remove, subtotal, persist in localStorage
- **Checkout** – Shipping form with validation, order summary, place order
- **Order success** – Thank you page; cart is cleared after order
- **API** – `GET /api/products`, `POST /api/orders` (logs order for MVP)
- **Polish** – 404 page, error boundary, loading state, SEO metadata per product

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Tech stack

- Next.js 14 (App Router)
- React 18, TypeScript
- Tailwind CSS
- Zustand (cart state with localStorage persistence)
