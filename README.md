# Brandon Kwan · Portfolio

A Next.js site with five software and analytics case studies, a toolkit, and links to public work. Each case study explains the problem, design decision, result, and limits, with an expandable screenshot that uses fictional or synthetic records.

[Live portfolio](https://portfolio-web-two-azure.vercel.app/)

## Run locally

Install the locked dependencies and start the site.

```powershell
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint`, `npm run build`, and `npm run typecheck` before publishing.

## Add a project

Place a reviewed screenshot in `public/images` and add an entry to `src/app/projects.ts` with its scope, result, checks, limits, and screenshot dimensions, caption, and alt text. The entry appears in the gallery and generates its own case-study page at build time. For a public repository, add its URL to `source.repository` and its release URL to `source.release` when available. Leave `source` empty for a private repository.

Add supporting screenshots with titles to `verificationImages` when a case study needs to show more than one view.

## Deployment

The existing Vercel project deploys from this repository. The initial starter page was at commit `a3b625f`. An earlier deployment can be restored from Vercel if a new deployment needs to be rolled back.
