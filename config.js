// FindMyBatch settings.
// 1. In Supabase, open Project Settings > API (or "Connect").
// 2. Copy the Project URL and the publishable (anon) key into the two lines below.
// The publishable key is meant to be public; the database rules in supabase/schema.sql keep data safe.
// Never put the secret (service_role) key here.
window.FMB_CONFIG = {
  supabaseUrl: "https://YOUR-PROJECT-ID.supabase.co",
  supabaseKey: "YOUR-PUBLISHABLE-ANON-KEY"
};
