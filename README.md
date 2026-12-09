# Sachin Bhatia — NOC / Cloud Support Portfolio

React 18 + TypeScript + Vite + Tailwind CSS. Deployed on Vercel.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## Structure
```
src/
  data/portfolioData.ts      # all resume content + themes (edit text here)
  hooks/useInViewOnce.ts
  components/                # Hero, Skills, Experience, LogSentinel, Credentials, Contact, ...
  App.tsx
  main.tsx
public/
  Sachin-Bhatia-Cloud-L1-Support-Resume.pdf   # add your resume PDF here
```

## Deploy
Push to GitHub, then import the repo in Vercel (framework preset: Vite, build `npm run build`, output `dist`). Every push to `main` redeploys.
