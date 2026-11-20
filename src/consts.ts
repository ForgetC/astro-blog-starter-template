// Site-wide settings. Page content lives in ./data/cv.ts.

export const SITE_URL = 'https://namoussi.yayaoui.com';

// Turnstile widget "perso" (personal IaC repo infra-perso, terraform/cloudflare/turnstile.tf), public
// site key. The secret is a Worker secret (TURNSTILE_SECRET), set with infra-perso's
// scripts/cv-turnstile-secret.sh (`wrangler secret put`).
export const TURNSTILE_SITEKEY = '0x4AAAAAAGKthv5G_6ynuwZY';
