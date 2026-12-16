"use client";

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && publishableKey);

// The browser uses only SokoX's public anon key. Supabase RLS and the signed-in
// user's JWT authorize every business read and stock write.
export const supabase = supabaseConfigured
  ? createClient<any>(url!, publishableKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;
