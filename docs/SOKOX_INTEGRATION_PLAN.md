# SokoX Business integration

## Architecture

SokoX Business is a separate Next.js client for the existing SokoX Supabase project. It does not copy the Expo app, create a second merchant database, or use a service-role credential. The browser signs in with the merchant's existing phone or email OTP and uses the public anon key; existing Supabase row-level security, membership checks, and RPC authorization remain the access boundary.

The Expo repository is not modified by this integration.

## Current implementation

- `/demo` preserves the original interactive sample dashboard.
- `/dashboard` uses the SokoX session, business membership, profile, sales, stock, products, orders, and customer-name RPC.
- Owners can receive stock through the existing `add_stock` RPC. Staff can read the inventory but cannot make this owner-only change.
- The UI uses fields and aggregates already provided by SokoX. It does not invent product categories, reorder thresholds, supplier records, stock valuation, or analytics.
- Sales are identified as marketplace sales; the existing in-shop summary is shown separately.

## Follow-up integrations

The current SokoX backend does not provide web contracts for product creation/editing, supplier purchase orders, reserved stock, the SIMULATION workflow, or AI analysis. Those capabilities should be added only after defining and securing their backend contracts in SokoX. Until then, the web dashboard labels these areas as disconnected and does not simulate successful writes.
