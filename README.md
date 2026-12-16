# SokoX Business

A web workspace for SokoX merchants, built with Next.js, React, TypeScript, Tailwind CSS, Motion, and Lucide. `/dashboard` reads a signed-in user's existing SokoX businesses and their live inventory, marketplace sales, and orders. `/demo` keeps the original interactive sample dashboard available for review. UI/UX working principles are recorded in `AGENTS.md` — read it before changing the design.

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

## SokoX connection

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the existing SokoX Supabase project. The browser uses the public anon key; row-level security and existing SokoX RPC permission checks remain responsible for access. Never use a service-role key in this app.

The dashboard signs in with the existing SokoX phone or email one-time code and lists only businesses linked to that account. It reads `shop_sales`, `shop_stock`, inventory, orders, and permitted order customer first names. Receiving stock calls the existing owner-checked `add_stock` function. SIMULATION, AI analysis, reserved quantities, and supplier purchase orders are not connected.

The original sample dashboard remains at `/demo`; its sample edits stay in the current browser session and do not change SokoX data. Use `.env.example` as the environment variable name reference.
