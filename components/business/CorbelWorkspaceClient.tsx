"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import CorbelDashboard from "@/components/ui/corbel-sales-dashboard";
import {
  loadBusinessMemberships,
  loadProfileSummary,
  loadWorkspaceSnapshot,
  receiveStock,
  type BusinessMembership,
  type InventoryRow,
  type WorkspaceSnapshot,
} from "@/lib/sokox-business";
import { supabase, supabaseConfigured } from "@/lib/supabase-browser";

type LoginChannel = "phone" | "email";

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
        const { error: requestError } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
        if (requestError) throw requestError;
        setContact(email);
      } else {
        const phone = contact.replace(/[\s()-]/g, "");
        if (!/^\+[1-9]\d{7,14}$/.test(phone)) throw new Error("Enter a phone number with its country code, such as +255 7XX XXX XXX.");
        const { error: requestError } = await supabase.auth.signInWithOtp({ phone, options: { shouldCreateUser: false } });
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
    <div>
      <p className="cb-muted m-0 text-[13px] leading-6">Sign in with the phone number or email already linked to your SokoX account. This does not create another merchant account.</p>
      {!sent ? (
        <form className="mt-5 grid gap-4" onSubmit={requestCode}>
          <div className="flex gap-2" role="group" aria-label="Choose a sign-in method">
            {(["phone", "email"] as const).map((method) => <button key={method} type="button" aria-pressed={channel === method} onClick={() => { setChannel(method); setContact(""); setError(""); }} className={`cb-btn ${channel === method ? "cb-btn-ink" : ""}`}>{method === "phone" ? "Phone" : "Email"}</button>)}
          </div>
          <label className="grid gap-1.5 text-[12px] font-semibold" htmlFor="sokox-contact">{channel === "phone" ? "Phone number" : "Email address"}<input id="sokox-contact" className="cb-input" type={channel === "phone" ? "tel" : "email"} autoComplete={channel === "phone" ? "tel" : "email"} placeholder={channel === "phone" ? "+255 7XX XXX XXX" : "you@example.com"} value={contact} required onChange={(event) => setContact(event.target.value)} /></label>
          <button className="cb-btn cb-btn-ink w-full" type="submit" disabled={busy}>{busy ? "Sending code…" : "Send one-time code"}</button>
        </form>
      ) : (
        <form className="mt-5 grid gap-4" onSubmit={verifyCode}>
          <p className="cb-well m-0 rounded-[14px] p-3 text-[13px]">Code sent to <bdi dir="ltr">{contact}</bdi></p>
          <label className="grid gap-1.5 text-[12px] font-semibold" htmlFor="sokox-code">One-time code<input id="sokox-code" className="cb-input" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={10} value={code} required onChange={(event) => setCode(event.target.value.replace(/[^\d]/g, ""))} /></label>
          <button className="cb-btn cb-btn-ink w-full" type="submit" disabled={busy}>{busy ? "Checking code…" : "Continue to business"}</button>
          <button className="cb-btn cb-btn-ghost justify-self-center" type="button" onClick={() => { setSent(false); setCode(""); setError(""); }}>Use a different account</button>
        </form>
      )}
      {notice && <p className="cb-muted mt-3 text-[12px]" role="status">{notice}</p>}
      {error && <p className="cb-well mt-3 rounded-[14px] p-3 text-[12px]" role="alert">{error}</p>}
      <p className="cb-faint mt-5 border-t border-[var(--cb-line)] pt-4 text-[12px] leading-5">New to SokoX? Create or claim a business in the <a className="font-semibold underline underline-offset-2" href="https://sokox.expo.app">SokoX app</a>, then return here.</p>
    </div>
  );
}

function GateContent({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 text-[13px] leading-6">{children}</div>;
}

export default function CorbelWorkspaceClient() {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [memberships, setMemberships] = useState<BusinessMembership[]>([]);
  const [profileName, setProfileName] = useState<string | null>(null);
  const [selectedBusinessId, setSelectedBusinessId] = useState("");
  const [membershipsLoading, setMembershipsLoading] = useState(false);
  const [membershipsError, setMembershipsError] = useState("");
  const [days, setDays] = useState(30);
  const [snapshot, setSnapshot] = useState<WorkspaceSnapshot | null>(null);
  const [snapshotLoading, setSnapshotLoading] = useState(false);
  const [receivingKey, setReceivingKey] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const refreshVersion = useRef(0);

  useEffect(() => {
    if (!supabase) { setSessionLoading(false); return; }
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
      if (!alive) return;
      setSession(data.session);
      if (error) setMembershipsError("We could not restore your SokoX sign-in. Sign in again to continue.");
    }).catch(() => {
      if (alive) setMembershipsError("We could not restore your SokoX sign-in. Sign in again to continue.");
    }).finally(() => { if (alive) setSessionLoading(false); });
    return () => { alive = false; listener.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    const userId = session?.user.id;
    if (!supabase || !userId) { setMemberships([]); setMembershipsLoading(false); return; }
    let alive = true;
    setMembershipsLoading(true);
    setMembershipsError("");
    void Promise.all([loadBusinessMemberships(supabase, userId), loadProfileSummary(supabase, userId)])
      .then(([nextMemberships, profile]) => {
        if (!alive) return;
        setMemberships(nextMemberships);
        setProfileName(profile.fullName);
        setSelectedBusinessId((current) => current && nextMemberships.some((business) => business.id === current)
          ? current
          : profile.activeBusinessId && nextMemberships.some((business) => business.id === profile.activeBusinessId)
            ? profile.activeBusinessId
            : nextMemberships[0]?.id ?? "");
      })
      .catch(() => { if (alive) setMembershipsError("We could not load your business membership from SokoX. Try again."); })
      .finally(() => { if (alive) setMembershipsLoading(false); });
    return () => { alive = false; };
  }, [session?.user.id]);

  const activeBusiness = useMemo(() => memberships.find((business) => business.id === selectedBusinessId) ?? null, [memberships, selectedBusinessId]);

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
      const next = await loadWorkspaceSnapshot(supabase, activeBusiness.id, days, session?.user.id ?? "");
      if (requestVersion === refreshVersion.current) setSnapshot(next);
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

  const handleReceiveStock = async (row: InventoryRow, quantity: number) => {
    if (!supabase || !activeBusiness || activeBusiness.role !== "owner") return;
    setReceivingKey(row.key);
    setNotice("");
    try {
      await receiveStock(supabase, row.productId, row.optionId, quantity);
      await refreshWorkspace();
      setNotice(`Received ${quantity} ${row.unit ?? "unit(s)"} for ${row.name}.`);
    } catch (caught) {
      setNotice(caught instanceof Error ? caught.message : "SokoX could not save this stock receipt.");
    } finally {
      setReceivingKey(null);
    }
  };

  const demoLink = <Link className="cb-btn cb-btn-sm" href="/demo">View current demo</Link>;
  const headerSlot = (
    <div className="flex items-center gap-2">
      {memberships.length > 1 && <label className="sr-only" htmlFor="corbel-business-select">Business</label>}
      {memberships.length > 1 && <select id="corbel-business-select" aria-label="Business" className="cb-input h-[34px] max-w-[150px] rounded-full px-3 text-xs" value={selectedBusinessId} onChange={(event) => setSelectedBusinessId(event.target.value)}>{memberships.map((business) => <option key={business.id} value={business.id}>{business.name}</option>)}</select>}
      {demoLink}
      {session && <button className="cb-btn cb-btn-sm cb-btn-ghost max-sm:hidden" type="button" onClick={() => void signOut()}>Sign out</button>}
    </div>
  );

  if (!supabaseConfigured) return <CorbelDashboard mode="live" storeName="SokoX Business" gateTitle="SokoX connection" headerSlot={demoLink} gateContent={<GateContent><p className="m-0">Set the existing SokoX Supabase URL and public anon key for this web project. The browser must never use a service-role key.</p><p className="m-0"><Link href="/demo" className="font-semibold underline underline-offset-2">Open the current dashboard demo</Link></p></GateContent>} />;
  if (sessionLoading) return <CorbelDashboard mode="live" storeName="SokoX Business" gateTitle="Restoring your SokoX sign-in" headerSlot={demoLink} gateContent={<p className="cb-muted m-0" role="status">Please wait while your existing SokoX session is restored…</p>} />;
  if (!session) return <CorbelDashboard mode="live" storeName="SokoX Business" gateTitle="Sign in to your SokoX business" headerSlot={demoLink} gateContent={<SignInPanel />} />;
  if (membershipsLoading) return <CorbelDashboard mode="live" storeName="SokoX Business" gateTitle="Finding your business" headerSlot={headerSlot} gateContent={<p className="cb-muted m-0" role="status">Loading businesses linked to your SokoX account…</p>} />;
  if (membershipsError) return <CorbelDashboard mode="live" storeName="SokoX Business" gateTitle="Business access" headerSlot={headerSlot} gateContent={<GateContent><p className="m-0" role="alert">{membershipsError}</p><button className="cb-btn cb-btn-ink justify-self-start" type="button" onClick={retryMemberships}>Retry</button></GateContent>} />;
  if (!memberships.length) return <CorbelDashboard mode="live" storeName="SokoX Business" gateTitle="No business linked" headerSlot={headerSlot} gateContent={<GateContent><p className="m-0">This account has no merchant workspace yet. Create or claim your business in SokoX using this same account.</p><a className="cb-btn cb-btn-ink justify-self-start" href="https://sokox.expo.app">Open SokoX</a></GateContent>} />;

  return <CorbelDashboard
    mode="live"
    storeName={activeBusiness?.name ?? "SokoX Business"}
    ownerName={profileName || session.user.email || session.user.phone || "SokoX merchant"}
    palette="mono"
    initialView="dashboard"
    liveSnapshot={snapshot}
    liveLoading={snapshotLoading || !snapshot}
    liveDays={days}
    onLiveDaysChange={setDays}
    onLiveRefresh={() => { void refreshWorkspace(); }}
    onReceiveStock={handleReceiveStock}
    receivingStockKey={receivingKey}
    liveRole={activeBusiness?.role ?? "staff"}
    liveAccountEmail={session.user.email}
    liveAccountPhone={session.user.phone}
    onLiveSignOut={() => void signOut()}
    headerSlot={headerSlot}
    liveNotice={notice}
  />;
}
