# Vikram Rai — Portfolio (Next.js + PostgreSQL)

Junior full-stack developer portfolio. The site design and copy are unchanged from the
React/Vite version; **projects** (and their case studies) are now stored in PostgreSQL and
edited from a protected admin dashboard. Everything else (hero, about, skills, experience…)
stays static in `src/data/content.js`.

**Stack:** Next.js 16 (App Router, JavaScript) · Tailwind CSS 3.4 · PostgreSQL + Prisma 7 ·
zod · JWT-cookie admin auth (`jose` + `bcryptjs`) · Vercel Blob (images) · Resend (optional email)

## What is dynamic

| Feature | How |
|---|---|
| Projects + case studies (`/`, `/projects/[slug]`, `/projects/[slug]/case-study`) | Rows in `Project`, edited at `/admin`. ISR (1 h) + on-demand revalidation after every admin save |
| Contact form | `POST /api/contact` → zod validation, honeypot, Postgres rate limit (5/h per IP), saved to `Message`, optional Resend email |
| Admin (`/admin`) | Projects CRUD, image upload, messages inbox (read/unread/delete) |
| GitHub section | Fetched on the server, cached 1 h, degrades gracefully if GitHub is unreachable |
| SEO | Metadata API, OpenGraph/Twitter, `sitemap.xml`, `robots.txt`, JSON-LD `Person` |
| Theme | System preference + localStorage, applied by an inline script before first paint (no flash) |

## Featured project: IncidentFlow

IncidentFlow is a real-time incident coordination platform included in the portfolio. It demonstrates
server-authoritative responders and admin workflows for a shared incident room:

* Email/password accounts, bcrypt password hashes, secure refresh cookies and short-lived access tokens
* Admin registration through `ADMIN_INVITE_CODE`, plus password reset and token invalidation
* Server-enforced incident access, status transitions and task ownership
* Atomic task claiming, live presence, timeline events, decisions and discussion
* Resolution notes and post-incident summaries
* Next.js, React, TypeScript, Node.js, Express 5, Socket.IO, PostgreSQL and Prisma

## Project structure

```
prisma/            schema.prisma, migrations/, seed.js (+ seed-projects.js, seed-project-details.js)
prisma.config.js   Prisma 7 CLI config (datasource URL, seed command)
scripts/           hash-password.js
public/            favicon, portrait.jpg, projects/<slug>/ screenshots
src/app/           routes: /, /projects/[slug], /admin, /api/*, sitemap, robots
src/components/    UI (server components by default; "use client" only where needed)
src/data/          content.js  <- static copy (hero, about, skills, ...)
src/lib/           db, auth, validation (zod), rate-limit, github, projects queries
src/proxy.js       optimistic /admin gate (Next 16 "proxy", formerly middleware)
```

## Local setup

Requirements: Node 20.19+ (22 recommended) and a PostgreSQL database.

```bash
npm install
cp .env.example .env        # then fill it in (see below)
npx prisma migrate deploy   # creates the tables
npx prisma db seed          # imports the 3 existing projects
npm run dev                 # http://localhost:3000
```

### Create a database

Any Postgres works. Easiest free options:

* **Neon**: create a project, copy the **pooled** connection string into `DATABASE_URL`
  and the **direct** one into `DIRECT_URL`.
* **Supabase**: Project Settings → Database → connection string (use the pooler for
  `DATABASE_URL`, direct for `DIRECT_URL`).
* **Railway**: add a PostgreSQL service and copy `DATABASE_URL`.
* **Local**: `docker run -e POSTGRES_PASSWORD=pw -p 5432:5432 postgres:17` then
  `DATABASE_URL="postgresql://postgres:pw@localhost:5432/postgres"`.

### Admin password

```bash
npm run hash-password -- "a-strong-password-10+-chars"
```

Paste the printed `ADMIN_PASSWORD_HASH_B64=...` line into `.env`. Set `ADMIN_EMAIL` and a random
`AUTH_SECRET` (`openssl rand -base64 48`). Sign in at `/admin/login`.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | yes | Runtime Postgres connection (pooled on Neon/Supabase) |
| `DIRECT_URL` | no | Non-pooled URL used only by `prisma migrate` |
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | Canonical URL, sitemap, OpenGraph, JSON-LD |
| `ADMIN_EMAIL` | yes | Admin login email |
| `ADMIN_PASSWORD_HASH_B64` | yes | From `npm run hash-password` |
| `AUTH_SECRET` | yes | Signs the session cookie, ≥ 32 chars |
| `BLOB_READ_WRITE_TOKEN` | for uploads | Vercel Blob store token |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | optional | Email notification for new messages |
| `GITHUB_TOKEN` | optional | Raises GitHub API rate limit (no scopes needed) |
| `REVALIDATE_SECRET` | optional | Protects `POST /api/revalidate` |

## Seeding

`npx prisma db seed` imports the original projects (`prisma/seed-projects.js`,
`prisma/seed-project-details.js`: verbatim copies of the old `content.js` / `projectDetails.js`).

* It **never overwrites** projects that already exist, so re-running is safe after you edit in `/admin`.
* `SEED_FORCE=1 npx prisma db seed` resets the seeded projects to the original content.
* Screenshot paths whose files are not in `public/` are skipped (the card shows the
  illustration instead). Add images later from `/admin`, or drop files into
  `public/projects/<slug>/` and list the paths.

## Editing projects

`/admin` → **New project** / **Edit**. The structured fields cover the card and page header.
The **Case-study content (JSON)** box holds `overview`, `problem`, `objectives`, `features`,
`alsoUsed`, `architecture`, `process`, `challenges`, `caseStudy`, `technicalNotes` (see an
existing project's JSON for the shape). It is validated before saving, with a clear error
if a key or type is wrong. Screenshots: use **Upload image** (Vercel Blob) or paste `/public` paths.

## Deploy

1. Push the repo to GitHub and import it in **Vercel**. The `vercel-build` script runs
   `prisma migrate deploy && next build` automatically.
2. Add the environment variables above in Vercel (Production + Preview). In the Vercel dashboard
   paste values as-is (no quoting). After adding or changing `ADMIN_EMAIL`,
   `ADMIN_PASSWORD_HASH_B64`, or `AUTH_SECRET`, redeploy the Production deployment. Vercel does
   not add new environment-variable values to an already running deployment.
3. Vercel → **Storage → Blob → Create** and connect it to the project (adds `BLOB_READ_WRITE_TOKEN`).
4. After the first deploy, seed once from your machine against the production database:
   `DATABASE_URL="<prod url>" npx prisma db seed`
   then refresh the public pages:
   `curl -X POST https://YOUR_DOMAIN/api/revalidate -H "x-revalidate-secret: $REVALIDATE_SECRET"`
5. Set `NEXT_PUBLIC_SITE_URL` to your final domain and add the domain in Vercel → Domains.
6. (Optional) Resend: verify your sending domain, then set the three `CONTACT_*`/`RESEND_*` variables.

## Notes

* Public pages are statically generated and refreshed at most hourly. Every admin save calls
  `revalidatePath`, so edits appear immediately.
* If the database is down during an hourly refresh, the previous page keeps being served.
* `/resume.pdf` is linked from the nav and footer but the file was never in the repo. Add
  `public/resume.pdf` (or change `resumeHref` in `src/data/content.js`).
* Admin and API routes are excluded from `robots.txt` and marked `noindex`.
* Security: bcrypt password, signed HttpOnly SameSite cookie, login rate limit, IPs stored only
  as keyed hashes, upload type + signature checks, server actions re-check the session.

## Scripts

`dev` · `build` · `start` · `db:migrate` (dev migrations) · `db:deploy` · `db:seed` · `db:studio` · `hash-password`