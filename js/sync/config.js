// ACCEPTANCE TEST BUILD: sync disabled (local-only) so tests never reach the real account.
// Supabase connection. Leave both empty to keep Loopy Days local-only on this device.
// Only the publishable (anon) key belongs here; it is safe to ship. Never put any other secret in the code.
// After filling these in, bump VERSION in sw.js (and js/version.js) so installed copies pick it up.
export const SUPABASE_URL = '';   // e.g. https://xxxx.supabase.co
export const SUPABASE_KEY = '';   // publishable (anon) key, safe to ship
