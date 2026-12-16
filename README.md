# SokoX Business

An inventory workspace preview for independent shops, built with Next.js, React, TypeScript, Tailwind CSS, Motion, and Lucide. The landing page introduces stock tracking and product workflows; `/dashboard` contains the interactive sample dashboard. UI/UX working principles are recorded in `AGENTS.md` — read it before changing the design.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm start
```

The dashboard uses sample products and orders. Product edits stay in the current browser session; there is no account, live store connection, or database persistence.
