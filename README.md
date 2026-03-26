# StyleCart Frontend

StyleCart is a responsive ecommerce storefront frontend for men and women clothing.
Built using Next.js App Router, React, TypeScript, and Tailwind CSS.

## Live Project Overview

- Frontend-only ecommerce UI
- Real local product images for men and women collections
- Product cards with ratings, tags, and add-to-cart
- Search and sort controls
- Sale mode (10% discount) with live total update
- Fully responsive layout for desktop and mobile

## Features

### Shopping Experience

- Browse Men and Women collections
- Add products to cart
- View cart item count and total amount
- Clear cart instantly

### Product Discovery

- Search products by name or badge/tag
- Sort products by:
  - Featured
  - Price: Low to High
  - Price: High to Low
  - Rating: High to Low
- Empty-state messaging when no results match

### Interactions

- Header buttons are functional:
  - Men
  - Women
  - New In
  - Sale
- Hero CTA buttons are functional:
  - Shop Now
  - Browse Products
  - View Offers
- Smooth section scrolling

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- ESLint (Next.js config)

## Folder Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
public/
  images/
    men/
    women/
```

## Key Files

- `app/page.tsx` - complete storefront UI and client-side logic
- `app/layout.tsx` - root layout and metadata
- `app/globals.css` - global styles
- `public/images/men` - men product images
- `public/images/women` - women product images

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

- `npm run dev` - start local dev server with Turbopack
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run ESLint checks

## Production Build

```bash
npm run build
npm run start
```

## Deployment

You can deploy this frontend on:

- Vercel (recommended for Next.js)
- Netlify
- Any Node.js-compatible hosting provider

## Known Scope

- This project is frontend-only (no backend/API/database)
- Cart state is in-memory and resets on refresh
- Authentication, checkout, and payment are not included

## Author

Created by Hasnain as a frontend project portfolio piece.
