## Shop Stack Setup

Client: React + Vite + Tailwind + Clerk
Server: Express + Prisma + PostgreSQL + Clerk

1) Client
- Copy `.env.local` with your Clerk key: `VITE_CLERK_PUBLISHABLE_KEY=...`
- `cd client && npm run dev`

2) Server
- Create `.env` with `PORT`, `CLIENT_ORIGIN`, `DATABASE_URL`, `CLERK_*`
- `cd server && npm run prisma:generate && npm run dev`


