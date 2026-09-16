# Kenan Alim Portfolio

Personal portfolio for Kenan Alim, an Atlanta-area Computer Science student and IT intern. The site presents selected work, skills, experience, a view-only resume, and a contact form.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS, Motion, and Resend.

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |

There is no test script in this project.

## Contact form

The Contact section posts to the server-only `/api/contact` route and sends mail with Resend. Copy `.env.example` to `.env.local` and set:

```text
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

- `RESEND_API_KEY` is the Resend API key.
- `CONTACT_TO_EMAIL` is the inbox that should receive messages.
- `CONTACT_FROM_EMAIL` must be a sender or domain permitted by the Resend account. Do not use a Gmail address as the from address.

The form reports an error and does not show a success state if delivery is not configured or sending fails.

Keep `.env.local` and `.env.production` uncommitted. On the hosting dashboard, set the same three variables.

## Resume

The resume is a view-only HTML page at `/resume`. Navbar and Contact résumé links open that route in a new tab. The site does not serve a resume PDF.

## Deploy

This repository does not include a hosting config. After connecting a host, set the Resend environment variables there and confirm `src/lib/site.ts` uses the live site URL before the first public launch.
