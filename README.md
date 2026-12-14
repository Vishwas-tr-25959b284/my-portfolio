# Vishwas T R — Portfolio

A responsive Next.js App Router portfolio for Vishwas T R. The project uses TypeScript, Tailwind CSS 4, Framer Motion and Lucide icons.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validate and build

```bash
npm run typecheck
npm run lint
npm run build
```

## Content and assets

- Edit personal details, skills, project summaries, experience and credentials in `lib/portfolio.ts`.
- Replace the two supplied portraits in `public/images/` with optimized versions as needed.
- Add the verified resume PDF as `public/resume.pdf`, then update `app/resume/page.tsx` to expose a download link.
- Add original project screenshots and certificate files only after they are supplied and verified. Current previews are clearly marked as unavailable.
- Keep graduation dates, experience dates, certificate details and project metrics unpublished until they are confirmed.
- WhatsApp is linked with the confirmed public number.

## Contact form

The contact form submits to `POST /api/contact` through Resend. Set `RESEND_API_KEY`, an authorized `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env.local` and Vercel. Production rate limiting also requires `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`; the endpoint fails closed if shared rate limiting is not configured in production. Never put these credentials in client-side code.

## GitHub integration

`/api/github` fetches public repositories from the GitHub REST API on the server and caches the result for one hour. No token is required or exposed to the browser. GitHub rate limits and network errors are shown with a link to the public profile.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel. The framework is detected as Next.js; the default build command is `next build`.
3. Add a custom domain and set `NEXT_PUBLIC_SITE_URL` to its canonical HTTPS URL.
4. Add a server-side contact provider/API only if needed. No environment secrets are required by the current project.

The source includes a deployment-ready structure, but Lighthouse scores have not been measured. Run Lighthouse against the deployed site before making performance claims.
