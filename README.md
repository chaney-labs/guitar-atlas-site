This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Waiting list

The form on `/download` posts to `app/api/waitlist/route.ts`, which stores the
address by calling the database function `join_waitlist`. It needs two
environment variables, read on the server only:

| Variable | Value |
| --- | --- |
| `SUPABASE_URL` | The Supabase project's API URL |
| `SUPABASE_ANON_KEY` | Its publishable key (`sb_publishable_…`), never a secret or service role key |

The older `anon` key works too, but Supabase is retiring it in early 2027.

For local work, copy `.env.example` to `.env.local` and fill them in. On Vercel,
add both under Settings → Environment Variables, then redeploy: a running
deployment doesn't pick up new values.

Without them, or before the database has the function, the site still builds and
runs. The form then answers "Sorry, that didn't go through" with an email
address to write to instead, and the server log says why (`waitlist: …`). The
log never contains the visitor's address.

`npm test` checks the validation and rate limiting (Node 22.18 or newer).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
