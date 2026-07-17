# SkillSync

Full-stack Next.js app: AI resume builder, cover letters, interview prep, industry insights (Prisma, Clerk, Inngest, Gemini).

## Environment variables

Create a `.env` file in the project root (see `.env.example` for the full list):

| Variable | Purpose |
| -------- | ------- |
| `DATABASE_URL` | PostgreSQL connection string (e.g. Neon) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | Sign-in route (default `/sign-in`) |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | Sign-up route (default `/sign-up`) |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` | Redirect after sign-in (default `/onboarding`) |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` | Redirect after sign-up (default `/onboarding`) |
| `GEMINI_API_KEY` | Google AI API key for Gemini |
| `GEMINI_MODEL` | Optional. Defaults to `gemini-2.5-flash` if unset (older tutorials used deprecated `gemini-1.5-flash`). |

`.env` is gitignored; copy from `.env.example` and fill values.

## Commands

```bash
npm install
npx prisma migrate dev
npm run dev
```

- **Development:** `npm run dev` — [http://localhost:3000](http://localhost:3000)
- **Production build:** `npm run build` then `npm run start`
- **Lint:** `npm run lint`
- **Prisma:** `npx prisma studio` (DB browser), `npx prisma migrate dev` (apply migrations)

## Assets

Place branding images in `public/`: `logo.png`, `banner.jpeg` (referenced by the header and landing page).
