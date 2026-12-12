# Brandon Kwan · Portfolio

A Next.js site with five software and analytics case studies. Project notes cover the problem, scope, design decision, verification and limits. The inventory case study includes a checkout screenshot with fictional data.

## Run locally

Install the locked dependencies and start the site.

```powershell
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` and `npm run build` before publishing. The case studies are generated at build time and can be opened directly.

## Deployment

The existing Vercel project deploys from this repository. The initial starter page was at commit `a3b625f`. An earlier deployment can be restored from Vercel if a new deployment needs to be rolled back.
