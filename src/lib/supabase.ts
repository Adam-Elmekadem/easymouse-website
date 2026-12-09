import { createClient } from "@supabase/supabase-js";

// Public (publishable) key: safe in the browser. Row Level Security only allows
// reading releases/builds/ratings and adding a rating.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://zwncesprlrualyrciltj.supabase.co";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_cwSp_C_07T2R6hC_KGcc6Q_R7ymz7sP";

export const supabase = createClient(url, key, { auth: { persistSession: false } });
