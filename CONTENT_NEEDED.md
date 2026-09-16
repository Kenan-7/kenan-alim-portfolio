# Content needed before launch

The portfolio layout is complete without inventing personal information. Add and verify these items before public deployment:

- **Contact form delivery** — `CONTACT_TO_EMAIL=kenanalim@gmail.com` is set locally and in `.env.production`. Also add that same recipient on the hosting dashboard, then configure `RESEND_API_KEY` and a Resend-permitted `CONTACT_FROM_EMAIL` in the local and deployment environments. Do not use the Gmail address as the sender.
- **Personal domain** — needed for canonical metadata and the final WebSite structured-data URL.
- **Resume** — the public resume is the view-only `/resume` page. Do not commit or serve a résumé PDF or the Word source document.
- **Education details** — exact program/credential name, attendance dates, expected graduation or transfer date, GPA, confirmed Phi Theta Kappa membership, and exact relevant coursework.
- **Experience dates** — verified dates for the Family Barber Shop digital-operations work.
- **Project details and shareable links** — public repositories, demos, schemas, exact implementation technologies, and supporting files for Smart Parking and City Jail Database.
- **Family Barber Shop source details** — a shareable repository or approved source documentation if TypeScript, CSS implementation details, or additional development responsibilities should be listed publicly.
- **Social preview image** — a final 1200×630 Open Graph asset using the approved portrait/brand treatment.

The Family Barber Shop link and local homepage screenshot are integrated from `https://www.familybarbershopusa.com/`. The approved profile portrait, verified email, and verified LinkedIn/GitHub profiles are now integrated. Do not publish guessed URLs or claims.
