# Najma AI — mobile app

Najma AI is a mobile-first, installable web app (PWA) built with Next.js and ready to deploy on Vercel.
It turns the Najma AI launch page into a banking app with four tabs:

- **Home**: balance card, accounts, quick actions, Najma AI recommendations, recent transactions
- **Najma AI**: the agentic chat (freeze card, transfer, spending analysis, disputes) with step-by-step checks, an approval card and Face ID confirmation
- **Activity**: the audit trail
- **Security**: guardrails, how it works, language (English / العربية) and theme (light / dark)

## Logo API

The Najma star from the original page is served by an API route and used everywhere: the in-app logo, the favicon, the Apple touch icon and the installable app icons.

| URL | Returns |
| --- | --- |
| `/api/logo` | SVG star mark |
| `/api/logo?variant=icon` | SVG app icon (star on navy) |
| `/api/logo?variant=icon&format=png&size=512` | PNG app icon at any size from 16 to 1024 |

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

Option A, CLI:

```bash
npx vercel
npx vercel --prod
```

Option B, dashboard: push this folder to a GitHub repository, then **Add New → Project** on vercel.com and import it. Vercel detects Next.js automatically, so no settings are needed.

## Install on a phone

Open the deployed URL. On iPhone (Safari), tap **Share → Add to Home Screen**. On Android (Chrome), tap **Install app**, or use the **Install** button in the Security tab.
It opens full screen as "Najma AI" with the star icon.
