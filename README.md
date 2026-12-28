# AR Foundation Website

A friendly, interactive Next.js + Tailwind CSS v4 website for **AR Foundation**, ready for GitHub and one-click Vercel deployment.

## Features
- **Interactive Kindness Ripple Stage** — Visitors can tap/click anywhere on the hero canvas to send ripples of warmth and preview AR Foundation's four care programs.
- **Interactive Impact Builder** — Live PHP/USD and Monthly/One-time slider showing tangible real-world outcomes (warm meals, school kits, clinic/school rides, family care packs).
- **Interactive Wall of Hope** — Visitors can read and post their own notes of encouragement for children, caregivers, and volunteers.
- **Accessible Pledge Modal** — Built with the native HTML `<dialog>` element, keyboard dismissal, and instant toast feedback.

## Editing Placeholder Content
All placeholder text, program stories, initial wishes, and contact details live in a single file:

- `src/data/siteContent.ts`

Replace images inside `public/images/` whenever you have your own organization photos.

## Local Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## Upload to GitHub & Deploy to Vercel
1. Create a new empty repository on GitHub (e.g. `ar-foundation`).
2. Push this project:
   ```bash
   git remote add origin https://github.com/<your-username>/ar-foundation.git
   git branch -M main
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new), import your GitHub repository, and click **Deploy** (Next.js is auto-detected with zero extra configuration).
