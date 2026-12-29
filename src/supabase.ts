import { createClient } from "@supabase/supabase-js";

// These are public browser credentials. Never place a service_role or secret key here.
const supabaseUrl = "https://pluaxxyzpmwossdyoucp.supabase.co";
const supabasePublishableKey = "sb_publishable__R_amg_vCzHzzrIbC_o6Mw_cETqyvDT";

export const supabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);
export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});