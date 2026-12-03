# GK Innovexa Technologies landing page

A responsive Next.js App Router landing page for GK Innovexa Technologies, focused on college project mentoring and practical software for small industries.

## Run locally

```bash
npm install
npm run dev
```

Run `npm run lint`, `npm run typecheck`, and `npm run build` before release. The production build exports static files to `out/`.

## Contact form

The inquiry form submits to the separate [`gk-backend`](../gk-backend/README.md) API, which saves inquiries in PostgreSQL. Run the backend and its migration first. In local development, the form uses `http://127.0.0.1:4000/api/inquiries` by default.

For a production static build, set `NEXT_PUBLIC_CONTACT_API_URL` to the public HTTPS endpoint before running `npm run build`. This value is built into the browser bundle. Add the landing page origin to the backend's `CORS_ORIGINS`. If the endpoint is not configured, the production form shows that inquiries are unavailable and disables submission. Replace the visible contact placeholders with verified company details when available.

## Visual system

The interface uses only navy `#142B4A`, blue `#2864DC`, white `#FFFFFF`, and opacity variants of those colors. The hero graphic is built with CSS and Lucide icons; there are no external image assets.

The technology section presents options for student and small-industry projects. It is not a list of dependencies installed in this landing page, and individual projects should use only the tools their requirements call for.
