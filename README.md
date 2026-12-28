# AR Foundation Website

A friendly, interactive Next.js + Tailwind CSS v4 website for **AR Foundation**, ready for GitHub, Vercel, and real-time Cloud Firestore storage.

## Features
- **Latest Event Spotlight** — Full-bleed opening hero showcasing AR Foundation's latest event.
- **Interactive Kindness Ripple Stage** — Tap anywhere to send ripples of warmth (saved live in Cloud Firestore across all visitors, with automatic `localStorage` fallback).
- **AR Foundation Projects Carousel** — Native swipeable carousel with keyboard and arrow controls.
- **Interactive Impact Builder** — Live PHP/USD and Monthly/One-time slider showing tangible real-world outcomes.
- **Interactive Wall of Hope** — Visitors can read and post encouragement notes saved permanently in Cloud Firestore for the whole community.

## Editing Placeholder Content
All placeholder text, event highlights, project slides, and contact details live in:
- `src/data/siteContent.ts`

## Enabling Permanent Cloud Storage (Firebase Firestore)
Without environment variables, **Warmth Ripples** and **Wall of Hope** automatically save in the visitor's browser `localStorage`. To save them permanently and share them live across all visitors worldwide:

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and click **Create a project**.
2. In the left sidebar, open **Build → Firestore Database** → **Create database** (Standard edition, Production mode).
3. Open the **Rules** tab in Firestore, paste the contents of `firestore.rules` from this repo, and click **Publish**.
4. Go to **Project Settings (gear icon) → General → Your apps → Web (`</>`)**, register a web app, and copy the `firebaseConfig` values.
5. For local testing, copy `.env.example` to `.env.local` and fill in the 6 `NEXT_PUBLIC_FIREBASE_*` values.
6. For your live Vercel website, open **Vercel → Your Project → Settings → Environment Variables**, add the same 6 `NEXT_PUBLIC_FIREBASE_*` keys, and click **Redeploy**.

## Local Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).
