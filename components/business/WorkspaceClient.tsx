"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  loadBusinessMemberships,
  loadProfileSummary,
  loadWorkspaceSnapshot,
  receiveStock,
  type BusinessMembership,
  type BusinessOrder,
  type InventoryRow,
  type Resource,
  type WorkspaceSnapshot,
} from "@/lib/sokox-business";
import { supabase, supabaseConfigured } from "@/lib/supabase-browser";

type Page = "overview" | "inventory" | "orders";
type LoginChannel = "phone" | "email";

const money = new Intl.NumberFormat("en-TZ", {
  style: "currency",
  currency: "TZS",
  maximumFractionDigits: 0,
});

function moneyText(value: number): string {
  return money.format(value);
}

function dateText(value: string, options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }): string {
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  if (!Number.isFinite(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-TZ", { timeZone: "Africa/Dar_es_Salaam", ...options }).format(date);
}

function timeText(value: string): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-TZ", {
    timeZone: "Africa/Dar_es_Salaam",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function pretty(value: string): string {
  return value.replace(/[_-]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function SignInPanel() {
  const [channel, setChannel] = useState<LoginChannel>("phone");
  const [contact, setContact] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const requestCode = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (channel === "email") {
        const email = contact.trim().toLowerCase();
        if (!email.includes("@")) throw new Error("Enter the email address on your SokoX account.");
        const { error: requestError } = await supabase.auth.signInWithOtp({
          email,
          options: { shouldCreateUser: false },
        });
        if (requestError) throw requestError;
        setContact(email);
      } else {
        const phone = contact.replace(/[\s()-]/g, "");
        if (!/^\+[1-9]\d{7,14}$/.test(phone)) throw new Error("Enter a phone number with its country code, such as +255 7XX XXX XXX.");
        const { error: requestError } = await supabase.auth.signInWithOtp({
          phone,
          options: { shouldCreateUser: false },
        });
        if (requestError) throw requestError;
        setContact(phone);
      }
      setSent(true);
      setNotice("Enter the one-time code sent to your account.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "We could not send a code. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const verifyCode = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const token = code.replace(/\s/g, "");
      if (!/^\d{4,10}$/.test(token)) throw new Error("Enter the one-time code from your message.");
      const result = channel === "email"
        ? await supabase.auth.verifyOtp({ email: contact, token, type: "email" })
        : await supabase.auth.verifyOtp({ phone: contact, token, type: "sms" });
      if (result.error) throw result.error;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "That code could not be verified. Request a new code and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto grid min-h-[calc(100vh-84px)] w-full max-w-[1368px] place-items-center px-6 py-12">
      <section className="w-full max-w-[460px] rounded-2xl border border-border bg-background p-6 sm:p-8">
        <p className="eyebrow">Merchant workspace</p>
        <h1 className="mt-3 text-[32px] font-normal leading-tight tracking-[-0.035em]">Sign in with your SokoX account.</h1>
        <p className="mt-3 text-sm leading-7 text-text-muted">
          This opens the businesses already linked to your SokoX identity. It does not create a separate merchant account.
        </p>

        {!sent ? (
          <form className="mt-6 grid gap-4" onSubmit={requestCode}>
            <div className="flex gap-2" role="group" aria-label="Choose a sign-in method">
              {(["phone", "email"] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  aria-pressed={channel === method}
                  onClick={() => { setChannel(method); setContact(""); setError(""); }}
                  className={`h-10 rounded-lg border px-4 text-sm transition-colors duration-150 ${channel === method ? "border-accent bg-accent text-accent-fg" : "border-border bg-background text-text-muted hover:bg-surface"}`}
                >
                  {method === "phone" ? "Phone" : "Email"}
                </button>
              ))}
            </div>
            <label className="grid gap-1.5 text-sm font-medium" htmlFor="sokox-contact">
              {channel === "phone" ? "Phone number" : "Email address"}
              <input
                id="sokox-contact"
                className="h-12 rounded-lg border border-border bg-background px-3 text-text outline-none focus-visible:ring-2 focus-visible:ring-accent"
                type={channel === "phone" ? "tel" : "email"}
                autoComplete={channel === "phone" ? "tel" : "email"}
                placeholder={channel === "phone" ? "+255 7XX XXX XXX" : "you@example.com"}
                value={contact}
                required
                onChange={(event) => setContact(event.target.value)}
              />
            </label>
            <button className="button button-primary w-full" type="submit" disabled={busy}>
              {busy ? "Sending code…" : "Send one-time code"}
            </button>
          </form>
        ) : (
          <form className="mt-6 grid gap-4" onSubmit={verifyCode}>
            <p className="rounded-lg bg-surface px-3 py-2 text-sm text-text-muted">Code sent to <bdi dir="ltr">{contact}</bdi></p>
            <label className="grid gap-1.5 text-sm font-medium" htmlFor="sokox-code">
              One-time code
              <input
                id="sokox-code"
                className="h-12 rounded-lg border border-border bg-background px-3 text-text outline-none focus-visible:ring-2 focus-visible:ring-accent"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={10}
                value={code}
                required
                onChange={(event) => setCode(event.target.value.replace(/[^\d]/g, ""))}
              />
            </label>
            <button className="button button-primary w-full" type="submit" disabled={busy}>
              {busy ? "Checking code…" : "Continue to business"}
            </button>
            <button className="h-10 rounded-lg px-3 text-sm text-text-muted underline underline-offset-4" type="button" onClick={() => { setSent(false); setCode(""); setError(""); }}>
              Use a different account
            </button>
          </form>
        )}

        {notice && <p className="mt-4 text-sm text-text-muted" role="status">{notice}</p>}
        {error && <p className="mt-4 rounded-lg border border-border bg-surface px-3 py-2 text-sm" role="alert">{error}</p>}
        <p className="mt-6 border-t border-border pt-4 text-xs leading-6 text-text-muted">
          New to SokoX? Create or claim a business in the <a className="underline underline-offset-4" href="https://sokox.expo.app">SokoX app</a>, then return here.
        </p>
      </section>
    </main>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="rounded-xl border border-border bg-background p-4 sm:p-5">
      <p className="text-sm text-text-muted">{label}</p>
      <p className="mt-2 text-2xl font-medium tracking-[-0.025em]">{value}</p>
      <p className="mt-1 text-xs text-text-muted">{detail}</p>
    </article>
  );
}

function ResourceMessage({
  title,
  resource,
  onRetry,
}: {
  title: string;
  resource: Resource<unknown> | null;
  onRetry: () => void;
}) {
  if (!resource?.error) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3" role="status">
      <div>
        <p className="text-sm font-medium">{title} could not be loaded.</p>
        <p className="mt-1 text-xs text-text-muted">The connected SokoX service returned an error. No sample figures are shown.</p>
      </div>
      <button className="h-9 rounded-lg border border-border bg-background px-3 text-sm hover:bg-surface" type="button" onClick={onRetry}>Retry</button>
    </div>
  );
}

function OverviewPanel({
  resource,
  days,
  onDaysChange,
  onRetry,
}: {
  resource: Resource<WorkspaceSnapshot["overview"]["data"]> | null;
  days: number;
  onDaysChange: (value: number) => void;
  onRetry: () => void;
}) {
  const overview = resource?.data;
  const maxSales = Math.max(1, ...(overview?.series.map((point) => point.sales) ?? []));
  const alerts = overview?.stock.rows ?? [];

  return (
    <section className="grid gap-5" aria-label="Business overview">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Business overview</p>
          <h2 className="mt-2 text-3xl font-normal tracking-[-0.035em]">Your business, as SokoX records it.</h2>
          {overview && <p className="mt-2 text-sm text-text-muted">{dateText(overview.from, { day: "numeric", month: "long" })} – {dateText(overview.to, { day: "numeric", month: "long", year: "numeric" })} · Tanzania time</p>}
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="Sales period">
          {[7, 30, 90].map((range) => (
            <button key={range} type="button" aria-pressed={days === range} onClick={() => onDaysChange(range)} className={`h-9 rounded-lg border px-3 text-sm transition-colors duration-150 ${days === range ? "border-accent bg-accent text-accent-fg" : "border-border bg-background text-text-muted hover:bg-surface"}`}>
              {range} days
            </button>
          ))}
        </div>
      </div>

      <ResourceMessage title="Business overview" resource={resource} onRetry={onRetry} />
      {overview && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Metric label="Marketplace sales" value={moneyText(overview.sales)} detail={overview.compare ? `Previous period: ${moneyText(overview.previousSales)}` : "Paid marketplace orders in this period"} />
            <Metric label="Marketplace orders" value={String(overview.orders)} detail={overview.compare ? `${overview.previousOrders} in the previous period` : "Paid orders in this period"} />
            <Metric label="Low-stock products" value={String(overview.stock.low)} detail="Expected to run out within 7 days" />
            <Metric label="Out-of-stock products" value={String(overview.stock.out)} detail="Based on SokoX stock records" />
          </div>

          <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <section className="rounded-xl border border-border bg-background p-4 sm:p-5" aria-label="Sales over time">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-medium">Marketplace sales over time</h3>
                  <p className="mt-1 text-xs text-text-muted">Paid sales as calculated by SokoX. Delivery fees are excluded.</p>
                </div>
                <p className="text-sm font-medium">{moneyText(overview.sales)}</p>
              </div>
              {overview.series.length ? (
                <div className="mt-5 flex h-40 items-end gap-[3px]" role="img" aria-label={`${overview.series.length} daily marketplace sales values`}>
                  {overview.series.map((point) => (
                    <div key={point.day} className="group relative flex h-full min-w-0 flex-1 items-end" title={`${dateText(point.day)}: ${moneyText(point.sales)}`}>
                      <div className={`w-full rounded-t-sm ${point.sales === maxSales ? "bg-accent" : "bg-raised"}`} style={{ height: `${Math.max(3, (point.sales / maxSales) * 100)}%` }} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 grid h-40 place-items-center rounded-lg bg-surface text-sm text-text-muted">No paid marketplace sales in this period.</div>
              )}
              {overview.series.length > 0 && (
                <div className="mt-2 flex justify-between text-xs text-text-muted"><span>{dateText(overview.series[0].day)}</span><span>{dateText(overview.series[overview.series.length - 1].day)}</span></div>
              )}
              {(overview.inShopCount > 0 || overview.inShopSales > 0) && (
                <p className="mt-4 border-t border-border pt-3 text-sm text-text-muted">In-shop sales recorded separately: <bdi dir="ltr">{moneyText(overview.inShopSales)}</bdi> across <bdi dir="ltr">{overview.inShopCount}</bdi> sales.</p>
              )}
            </section>

            <section className="rounded-xl border border-border bg-background p-4 sm:p-5" aria-label="Products to restock">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-medium">Stock needing attention</h3>
                  <p className="mt-1 text-xs text-text-muted">SokoX stock pace shows items at risk within a week.</p>
                </div>
              </div>
              {alerts.length ? (
                <ul className="mt-3 divide-y divide-border">
                  {alerts.slice(0, 6).map((alert, index) => (
                    <li key={`${alert.productId}-${alert.option ?? "base"}-${index}`} className="flex items-center justify-between gap-3 py-3">
                      <span className="min-w-0"><b className="block truncate text-sm font-medium">{alert.name}</b>{alert.option && <small className="text-xs text-text-muted">{alert.option}</small>}</span>
                      <span className="shrink-0 text-end text-xs text-text-muted"><bdi dir="ltr">{alert.left}</bdi> left · {alert.days === 0 ? "out" : `about ${alert.days} days`}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 rounded-lg bg-surface px-3 py-4 text-sm text-text-muted">No products are currently marked low or out by SokoX.</p>
              )}
            </section>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <section className="rounded-xl border border-border bg-background p-4 sm:p-5" aria-label="Top products">
              <h3 className="text-base font-medium">Products selling most</h3>
              <p className="mt-1 text-xs text-text-muted">Based on paid marketplace orders in the selected period.</p>
              {overview.topProducts.length ? (
                <ol className="mt-3 divide-y divide-border">
                  {overview.topProducts.slice(0, 5).map((item, index) => (
                    <li key={`${item.productId ?? item.name}-${index}`} className="flex items-center justify-between gap-4 py-3 text-sm">
                      <span className="min-w-0 truncate"><bdi dir="ltr" className="me-2 text-text-muted">{index + 1}.</bdi>{item.name ?? "Removed product"}</span>
                      <span className="shrink-0 text-end"><bdi dir="ltr">{item.qty}</bdi> sold</span>
                    </li>
                  ))}
                </ol>
              ) : <p className="mt-4 text-sm text-text-muted">No product sales are available for this period.</p>}
            </section>
            <section className="rounded-xl border border-border bg-background p-4 sm:p-5" aria-label="Business context">
              <h3 className="text-base font-medium">Business context</h3>
              <p className="mt-1 text-xs text-text-muted">Customer counts come from the same SokoX sales summary.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-surface p-3"><p className="text-xs text-text-muted">Buyers</p><p className="mt-1 text-xl font-medium">{overview.buyers}</p></div>
                <div className="rounded-lg bg-surface p-3"><p className="text-xs text-text-muted">Returning buyers</p><p className="mt-1 text-xl font-medium">{overview.returning}</p></div>
                <div className="col-span-2 rounded-lg bg-surface p-3"><p className="text-xs text-text-muted">Paid orders waiting for confirmation</p><p className="mt-1 text-xl font-medium">{overview.ordersToConfirm}</p></div>
              </div>
            </section>
          </div>
        </>
      )}
    </section>
  );
}

type StockFilter = "all" | "low" | "out";

function inventoryStatus(row: InventoryRow): { key: "low" | "out" | "normal" | "untracked" | "unknown"; label: string } {
  if (row.onHand === null) return { key: "untracked", label: row.kind === "service" ? "Service" : "Made to order" };
  if (row.onHand <= 0) return { key: "out", label: "Out of stock" };
  if (!row.stockAnalysisAvailable) return { key: "unknown", label: "Stock pace unavailable" };
  if (row.daysToStockout !== null && row.daysToStockout <= 7) return { key: "low", label: "Low stock" };
  return { key: "normal", label: "In stock" };
}

function InventoryPanel({
  resource,
  owner,
  onRetry,
  onReceive,
  busyKey,
}: {
  resource: Resource<InventoryRow[]> | null;
  owner: boolean;
  onRetry: () => void;
  onReceive: (row: InventoryRow, quantity: number) => Promise<void>;
  busyKey: string | null;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StockFilter>("all");
  const [receiveKey, setReceiveKey] = useState<string | null>(null);
  const [quantity, setQuantity] = useState("1");
  const rows = resource?.data ?? [];
  const productCount = new Set(rows.map((row) => row.productId)).size;
  const unitCount = rows.reduce((total, row) => total + (row.onHand ?? 0), 0);
  const outCount = new Set(rows.filter((row) => inventoryStatus(row).key === "out").map((row) => row.productId)).size;
  const lowCount = new Set(rows.filter((row) => inventoryStatus(row).key === "low").map((row) => row.productId)).size;
  const shown = rows.filter((row) => {
    const status = inventoryStatus(row).key;
    const text = `${row.name} ${row.sku ?? ""} ${row.optionLabel ?? ""}`.toLowerCase();
    return (!query.trim() || text.includes(query.trim().toLowerCase())) &&
      (filter === "all" || (filter === "low" && status === "low") || (filter === "out" && status === "out"));
  });

  const submitReceive = async (event: FormEvent<HTMLFormElement>, row: InventoryRow) => {
    event.preventDefault();
    const count = Number.parseInt(quantity, 10);
    if (!Number.isInteger(count) || count < 1) return;
    await onReceive(row, count);
    setReceiveKey(null);
    setQuantity("1");
  };

  return (
    <section className="grid gap-5" aria-label="Inventory">
      <div>
        <p className="eyebrow">Inventory</p>
        <h2 className="mt-2 text-3xl font-normal tracking-[-0.035em]">Products and stock from SokoX.</h2>
        <p className="mt-2 text-sm text-text-muted">Stock-risk estimates use SokoX’s recent sales pace. No stock thresholds or costs are assumed.</p>
      </div>
      <ResourceMessage title="Inventory" resource={resource} onRetry={onRetry} />
      {resource?.data && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Metric label="Products" value={String(productCount)} detail="Product records in this business" />
            <Metric label="Units on hand" value={unitCount.toLocaleString("en-TZ")} detail="Across stock-tracked products and variants" />
            <Metric label="Low-stock products" value={String(lowCount)} detail="Server estimate: expected to run out within 7 days" />
            <Metric label="Out-of-stock products" value={String(outCount)} detail="Current SokoX count is zero" />
          </div>

          <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-base font-medium">Product catalogue</h3>
                <p className="mt-1 text-xs text-text-muted">Product and variant counts are read from the SokoX catalogue.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="relative">
                  <span className="sr-only">Search products</span>
                  <input className="h-10 w-[min(72vw,280px)] rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent" placeholder="Search name, SKU or variant" value={query} onChange={(event) => setQuery(event.target.value)} />
                </label>
                <select aria-label="Filter stock status" className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent" value={filter} onChange={(event) => setFilter(event.target.value as StockFilter)}>
                  <option value="all">All stock</option><option value="low">Low stock</option><option value="out">Out of stock</option>
                </select>
              </div>
            </div>

            {rows.some((row) => !row.stockAnalysisAvailable && row.onHand !== null) && (
              <p className="mt-4 rounded-lg bg-surface px-3 py-2 text-xs text-text-muted">Current quantities are available, but this backend could not provide stock-pace estimates.</p>
            )}

            <div className="mt-4 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[730px] border-collapse text-sm">
                <thead className="bg-surface text-start text-xs text-text-muted">
                  <tr>
                    <th className="border-b border-border px-3 py-3 font-medium">Product</th>
                    <th className="border-b border-border px-3 py-3 font-medium">SKU</th>
                    <th className="border-b border-border px-3 py-3 text-end font-medium">On hand</th>
                    <th className="border-b border-border px-3 py-3 font-medium">Stock status</th>
                    <th className="border-b border-border px-3 py-3 text-end font-medium">Selling price</th>
                    <th className="border-b border-border px-3 py-3 text-end font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((row) => {
                    const status = inventoryStatus(row);
                    return (
                      <tr key={row.key} className="border-b border-border last:border-b-0">
                        <td className="px-3 py-3">
                          <span className="flex items-center gap-3">
                            {row.imageUrl ? <Image src={row.imageUrl} alt="" width={40} height={40} unoptimized className="h-10 w-10 flex-none rounded-lg object-cover" /> : <span className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-surface text-xs text-text-muted">{row.name.slice(0, 1).toUpperCase()}</span>}
                            <span className="min-w-0"><b className="block max-w-[260px] truncate font-medium">{row.name}</b>{row.optionLabel && <small className="text-xs text-text-muted">{row.optionLabel}</small>}{!row.active && <small className="ms-2 text-xs text-text-muted">Not listed</small>}</span>
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-text-muted">{row.sku ?? "—"}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-end tabular-nums">{row.onHand === null ? "—" : row.onHand.toLocaleString("en-TZ")}{row.unit ? ` ${row.unit}` : ""}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-text-muted">{status.label}</td>
                        <td className="whitespace-nowrap px-3 py-3 text-end tabular-nums">{moneyText(row.price)}</td>
                        <td className="px-3 py-3 text-end">
                          {owner && row.onHand !== null ? (
                            receiveKey === row.key ? (
                              <form className="flex items-center justify-end gap-1.5" onSubmit={(event) => void submitReceive(event, row)}>
                                <label className="sr-only" htmlFor={`receive-${row.key}`}>Quantity received for {row.name}</label>
                                <input id={`receive-${row.key}`} className="h-9 w-20 rounded-lg border border-border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent" type="number" min="1" max="999999" step="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} />
                                <button className="h-9 rounded-lg bg-accent px-3 text-xs font-medium text-accent-fg disabled:opacity-50" type="submit" disabled={busyKey === row.key}>{busyKey === row.key ? "Saving" : "Save"}</button>
                                <button className="h-9 rounded-lg px-2 text-xs text-text-muted underline underline-offset-2" type="button" onClick={() => setReceiveKey(null)}>Cancel</button>
                              </form>
                            ) : (
                              <button className="h-9 rounded-lg border border-border px-3 text-xs hover:bg-surface" type="button" onClick={() => { setReceiveKey(row.key); setQuantity("1"); }}>Receive stock</button>
                            )
                          ) : !owner && row.onHand !== null ? <span className="text-xs text-text-muted">Owner access required</span> : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {!shown.length && <p className="px-4 py-10 text-center text-sm text-text-muted">{rows.length ? "No products match this search or stock filter." : "No products are linked to this business yet."}</p>}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

function OrdersPanel({ resource, onRetry }: { resource: Resource<BusinessOrder[]> | null; onRetry: () => void }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<BusinessOrder | null>(null);
  const orders = resource?.data ?? [];
  const statuses = [...new Set(orders.map((order) => order.status))].sort();
  const shown = orders.filter((order) => {
    const text = `${order.id} ${order.customerName ?? ""} ${order.status} ${order.paymentStatus}`.toLowerCase();
    return (status === "all" || order.status === status) && (!query.trim() || text.includes(query.trim().toLowerCase()));
  });

  return (
    <section className="grid gap-5" aria-label="Marketplace orders">
      <div>
        <p className="eyebrow">Orders</p>
        <h2 className="mt-2 text-3xl font-normal tracking-[-0.035em]">Marketplace orders in SokoX.</h2>
        <p className="mt-2 text-sm text-text-muted">These are SokoX marketplace orders. In-shop sales are included separately in the overview.</p>
      </div>
      <ResourceMessage title="Marketplace orders" resource={resource} onRetry={onRetry} />
      {resource?.data && (
        <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text-muted">Showing the latest {orders.length} orders available to this business.</p>
            <div className="flex flex-wrap gap-2">
              <label><span className="sr-only">Search orders</span><input className="h-10 w-[min(70vw,250px)] rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent" placeholder="Order, customer or status" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
              <select aria-label="Filter order status" className="h-10 rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent" value={status} onChange={(event) => setStatus(event.target.value)}>
                <option value="all">All statuses</option>{statuses.map((value) => <option key={value} value={value}>{pretty(value)}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-4 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[720px] border-collapse text-sm">
              <thead className="bg-surface text-left text-xs text-text-muted"><tr><th className="border-b border-border px-3 py-3 font-medium">Order</th><th className="border-b border-border px-3 py-3 font-medium">Customer</th><th className="border-b border-border px-3 py-3 font-medium">Placed</th><th className="border-b border-border px-3 py-3 font-medium">Payment</th><th className="border-b border-border px-3 py-3 font-medium">Status</th><th className="border-b border-border px-3 py-3 text-right font-medium">Total</th><th className="border-b border-border px-3 py-3 text-right font-medium">Details</th></tr></thead>
              <tbody>
                {shown.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-b-0">
                    <td className="whitespace-nowrap px-3 py-3 font-mono text-xs"><bdi dir="ltr">{order.id}</bdi></td>
                    <td className="px-3 py-3">{order.customerName ?? "SokoX customer"}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-text-muted">{timeText(order.createdAt)}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-text-muted">{pretty(order.paymentStatus)}</td>
                    <td className="whitespace-nowrap px-3 py-3">{pretty(order.status)}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-end tabular-nums">{moneyText(order.total)}</td>
                    <td className="px-3 py-3 text-end"><button className="rounded-lg px-2 py-1 text-xs text-text-muted underline underline-offset-2 hover:text-text" type="button" onClick={() => setSelected(selected?.id === order.id ? null : order)}>{selected?.id === order.id ? "Close" : "View"}</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!shown.length && <p className="px-4 py-10 text-center text-sm text-text-muted">{orders.length ? "No orders match this filter." : "No marketplace orders are linked to this business yet."}</p>}
          </div>
          {selected && (
            <section className="mt-4 rounded-lg border border-border bg-surface p-4" aria-label={`Details for order ${selected.id}`}>
              <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-base font-medium">Order <bdi dir="ltr">{selected.id}</bdi></h3><p className="mt-1 text-sm text-text-muted">{selected.customerName ?? "SokoX customer"} · {pretty(selected.status)} · {pretty(selected.paymentStatus)}</p></div><button className="h-9 rounded-lg border border-border bg-background px-3 text-sm" type="button" onClick={() => setSelected(null)}>Close details</button></div>
              {selected.items.length ? <ul className="mt-3 divide-y divide-border">{selected.items.map((item, index) => <li key={`${item.name}-${index}`} className="flex items-center justify-between gap-4 py-2 text-sm"><span>{item.name} × <bdi dir="ltr">{item.quantity}</bdi></span><span className="text-text-muted">{moneyText(item.unitPrice * item.quantity)}</span></li>)}</ul> : <p className="mt-3 text-sm text-text-muted">Line items are not available for this order.</p>}
              <p className="mt-3 border-t border-border pt-3 text-sm font-medium">Order total: <bdi dir="ltr">{moneyText(selected.total)}</bdi></p>
            </section>
          )}
        </div>
      )}
    </section>
  );
}

export default function WorkspaceClient() {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [memberships, setMemberships] = useState<BusinessMembership[]>([]);
  const [profileName, setProfileName] = useState<string | null>(null);
  const [selectedBusinessId, setSelectedBusinessId] = useState("");
  const [membershipsLoading, setMembershipsLoading] = useState(false);
  const [membershipsError, setMembershipsError] = useState("");
  const [page, setPage] = useState<Page>("overview");
  const [days, setDays] = useState(30);
  const [snapshot, setSnapshot] = useState<WorkspaceSnapshot | null>(null);
  const [snapshotLoading, setSnapshotLoading] = useState(false);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const refreshVersion = useRef(0);

  useEffect(() => {
    if (!supabase) {
      setSessionLoading(false);
      return;
    }
    let alive = true;
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!alive) return;
      setSession(nextSession);
      setSessionLoading(false);
      if (!nextSession) {
        setMemberships([]);
        setSelectedBusinessId("");
        setSnapshot(null);
      }
    });
    void supabase.auth.getSession().then(({ data, error }) => {
      if (alive) {
        setSession(data.session);
        if (error) setMembershipsError("We could not restore your SokoX sign-in. Sign in again to continue.");
      }
    }).catch(() => {
      if (alive) setMembershipsError("We could not restore your SokoX sign-in. Sign in again to continue.");
    }).finally(() => {
      if (alive) setSessionLoading(false);
    });
    return () => {
      alive = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const userId = session?.user.id;
    if (!supabase || !userId) {
      setMemberships([]);
      setMembershipsLoading(false);
      return;
    }
    let alive = true;
    setMembershipsLoading(true);
    setMembershipsError("");
    void Promise.all([loadBusinessMemberships(supabase, userId), loadProfileSummary(supabase, userId)])
      .then(([nextMemberships, profile]) => {
        if (!alive) return;
        setMemberships(nextMemberships);
        setProfileName(profile.fullName);
        setSelectedBusinessId((current) => {
          if (current && nextMemberships.some((business) => business.id === current)) return current;
          if (profile.activeBusinessId && nextMemberships.some((business) => business.id === profile.activeBusinessId)) return profile.activeBusinessId;
          return nextMemberships[0]?.id ?? "";
        });
      })
      .catch(() => {
        if (alive) setMembershipsError("We could not load your business membership from SokoX. Try again.");
      })
      .finally(() => { if (alive) setMembershipsLoading(false); });
    return () => { alive = false; };
  }, [session?.user.id]);

  const activeBusiness = useMemo(
    () => memberships.find((business) => business.id === selectedBusinessId) ?? null,
    [memberships, selectedBusinessId],
  );

  const refreshWorkspace = useCallback(async () => {
    const requestVersion = ++refreshVersion.current;
    if (!supabase || !activeBusiness) {
      setSnapshot(null);
      setSnapshotLoading(false);
      return;
    }
    setSnapshotLoading(true);
    setSnapshot(null);
    setNotice("");
    try {
      const data = await loadWorkspaceSnapshot(supabase, activeBusiness.id, days, session?.user.id ?? "");
      if (requestVersion === refreshVersion.current) setSnapshot(data);
    } catch {
      if (requestVersion === refreshVersion.current) setNotice("SokoX could not refresh this workspace. Try again.");
    } finally {
      if (requestVersion === refreshVersion.current) setSnapshotLoading(false);
    }
  }, [activeBusiness, days, session?.user.id]);

  useEffect(() => { void refreshWorkspace(); }, [refreshWorkspace]);

  const signOut = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) setNotice("We could not sign out. Try again.");
  };

  const handleReceiveStock = async (row: InventoryRow, quantity: number) => {
    if (!supabase || !activeBusiness || activeBusiness.role !== "owner") return;
    setBusyKey(row.key);
    setNotice("");
    try {
      await receiveStock(supabase, row.productId, row.optionId, quantity);
      await refreshWorkspace();
      setNotice(`Received ${quantity} ${row.unit ?? "unit(s)"} for ${row.name}.`);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "SokoX could not save this stock receipt.");
    } finally {
      setBusyKey(null);
    }
  };

  const retryMemberships = () => {
    if (!session?.user.id || !supabase) return;
    setMembershipsLoading(true);
    setMembershipsError("");
    void Promise.all([loadBusinessMemberships(supabase, session.user.id), loadProfileSummary(supabase, session.user.id)])
      .then(([nextMemberships, profile]) => {
        setMemberships(nextMemberships);
        setProfileName(profile.fullName);
        setSelectedBusinessId(profile.activeBusinessId && nextMemberships.some((business) => business.id === profile.activeBusinessId) ? profile.activeBusinessId : nextMemberships[0]?.id ?? "");
      })
      .catch(() => setMembershipsError("We could not load your business membership from SokoX. Try again."))
      .finally(() => setMembershipsLoading(false));
  };

  const header = (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1368px] flex-wrap items-center justify-between gap-3 px-6 py-3">
        <Link href="/" className="brand focus-ring" aria-label="SokoX Business home"><span className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-sm font-semibold">SX</span><span>SokoX Business</span></Link>
        <div className="flex items-center gap-2">
          <Link className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3 text-sm text-text-muted transition-colors duration-150 hover:bg-surface hover:text-text" href="/demo">View current demo</Link>
          {session && <button className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm text-text-muted transition-colors duration-150 hover:bg-surface hover:text-text" type="button" onClick={() => void signOut()}>Sign out</button>}
        </div>
      </div>
    </header>
  );

  if (!supabaseConfigured) {
    return <div className="min-h-screen bg-background text-text">{header}<main className="mx-auto max-w-[1368px] px-6 py-12"><section className="max-w-xl rounded-2xl border border-border p-6"><p className="eyebrow">Backend connection</p><h1 className="mt-3 text-3xl font-normal tracking-[-0.035em]">SokoX is not configured here yet.</h1><p className="mt-3 text-sm leading-7 text-text-muted">Set the SokoX Supabase URL and public anon key for this web project. No service-role key belongs in the browser.</p><Link className="mt-5 inline-flex text-sm text-text-muted underline underline-offset-4" href="/demo">Open the current dashboard demo</Link></section></main></div>;
  }

  if (sessionLoading) {
    return <div className="min-h-screen bg-background text-text">{header}<main className="mx-auto max-w-[1368px] px-6 py-12 text-sm text-text-muted" role="status">Restoring your SokoX sign-in…</main></div>;
  }

  if (!session) return <div className="min-h-screen bg-background text-text">{header}<SignInPanel /></div>;

  if (membershipsLoading) {
    return <div className="min-h-screen bg-background text-text">{header}<main className="mx-auto max-w-[1368px] px-6 py-12 text-sm text-text-muted" role="status">Finding businesses linked to your SokoX account…</main></div>;
  }

  if (membershipsError) {
    return <div className="min-h-screen bg-background text-text">{header}<main className="mx-auto max-w-[1368px] px-6 py-12"><section className="max-w-xl rounded-2xl border border-border p-6"><p className="text-sm">{membershipsError}</p><button className="button button-primary mt-4" type="button" onClick={retryMemberships}>Retry</button></section></main></div>;
  }

  if (!memberships.length) {
    return <div className="min-h-screen bg-background text-text">{header}<main className="mx-auto max-w-[1368px] px-6 py-12"><section className="max-w-xl rounded-2xl border border-border p-6"><p className="eyebrow">No business linked</p><h1 className="mt-3 text-3xl font-normal tracking-[-0.035em]">This account has no merchant workspace yet.</h1><p className="mt-3 text-sm leading-7 text-text-muted">Create or claim your business in SokoX using this same account. The business will appear here once it is linked.</p><a className="button button-primary mt-5" href="https://sokox.expo.app">Open SokoX</a></section></main></div>;
  }

  return (
    <div className="min-h-screen bg-background text-text">
      {header}
      <main className="mx-auto w-full max-w-[1368px] px-6 py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Merchant workspace</p>
            <h1 className="mt-2 text-[32px] font-normal leading-tight tracking-[-0.04em]">{activeBusiness?.name ?? "Business overview"}</h1>
            <p className="mt-2 text-sm text-text-muted">Signed in as {profileName || session.user.email || session.user.phone || "SokoX user"}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {memberships.length > 1 && (
              <label className="grid gap-1 text-xs text-text-muted"><span>Business</span><select className="h-10 min-w-[190px] rounded-lg border border-border bg-background px-3 text-sm text-text outline-none focus-visible:ring-2 focus-visible:ring-accent" value={selectedBusinessId} onChange={(event) => setSelectedBusinessId(event.target.value)}>{memberships.map((business) => <option key={business.id} value={business.id}>{business.name}</option>)}</select></label>
            )}
            <button className="h-10 rounded-lg border border-border px-3 text-sm text-text-muted transition-colors duration-150 hover:bg-surface hover:text-text disabled:opacity-50" type="button" onClick={() => void refreshWorkspace()} disabled={snapshotLoading}>{snapshotLoading ? "Refreshing…" : "Refresh data"}</button>
          </div>
        </div>

        <nav className="mt-7 flex flex-wrap gap-2 border-b border-border pb-3" aria-label="Business sections">
          {([ ["overview", "Overview"], ["inventory", "Inventory"], ["orders", "Orders"] ] as const).map(([key, label]) => (
            <button key={key} type="button" aria-current={page === key ? "page" : undefined} onClick={() => setPage(key)} className={`h-10 rounded-lg px-4 text-sm transition-colors duration-150 ${page === key ? "bg-accent text-accent-fg" : "text-text-muted hover:bg-surface hover:text-text"}`}>{label}</button>
          ))}
          <span className="ms-auto inline-flex items-center rounded-lg bg-surface px-3 text-xs text-text-muted">Live SokoX data</span>
        </nav>

        {notice && <p className="mt-4 rounded-lg border border-border bg-surface px-3 py-2 text-sm" role="status">{notice}</p>}
        {snapshotLoading && !snapshot && <p className="mt-6 text-sm text-text-muted" role="status">Loading business data from SokoX…</p>}
        {snapshot && page === "overview" && <div className="mt-6"><OverviewPanel resource={snapshot.overview} days={days} onDaysChange={setDays} onRetry={() => void refreshWorkspace()} /></div>}
        {snapshot && page === "inventory" && <div className="mt-6"><InventoryPanel resource={snapshot.inventory} owner={activeBusiness?.role === "owner"} onRetry={() => void refreshWorkspace()} onReceive={handleReceiveStock} busyKey={busyKey} /></div>}
        {snapshot && page === "orders" && <div className="mt-6"><OrdersPanel resource={snapshot.orders} onRetry={() => void refreshWorkspace()} /></div>}
        <p className="mt-10 border-t border-border pt-4 text-xs leading-6 text-text-muted">Inventory and order records are read from SokoX. Incoming stock uses SokoX’s owner-checked stock function. SIMULATION, AI analysis, reserved quantities, and incoming supplier quantities are not connected here.</p>
      </main>
    </div>
  );
}
