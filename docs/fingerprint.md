# Fingerprint — ca.jbl.com
*Generated: 2026-04-19 — Phase 1 passive analysis*

## Platform
- **E-commerce**: Salesforce Commerce Cloud (Demandware)
  - Evidence: `dwac_*`, `dwsid`, `dwanonymous_*`, `cqcid`, `/on/demandware.store/`, `/on/demandware.static/` patterns
  - Site ID: `Sites-JB-CA-Site`
  - Locale: `en_CA`
  - Version marker: `v1776617828732` (build timestamp in static paths)

## CDN / Infrastructure
- **CDN/WAF**: Cloudflare
  - CF-RAY headers present on every response
  - `cf-cache-status: DYNAMIC` (account pages bypass cache)
  - HSTS: `max-age=63072000; includeSubDomains; preload`
  - Cloudflare RUM: `POST /cdn-cgi/rum`

- **Bot Protection**: DataDome
  - `datadome` cookie on every request (not HttpOnly)
  - Fingerprinting active — DataDome will flag unusual request patterns

## Auth Mechanism
- **Session**: `dwsid` cookie — `HttpOnly; Secure; SameSite=None; Path=/`
- **Cart session**: `dwac_78971f007be0cf6f04eca5a195` — `Secure; SameSite=None`
- **Customer cookie**: `dwcustomer_*` — cleared on logout (`Max-Age=0`)
- **Anonymous ID**: `dwanonymous_*`, `cqcid`
- **CSRF protection (layer 1)**: `dwcont` token embedded in form action URLs (`?dwcont=C\d{10}`)
- **CSRF protection (layer 2)**: `dwfrm_profile_securekey` hidden input field (numeric)
- **CSRF protection (layer 3)**: `csrf_token` hidden input field (profile form only)
- **Login anti-bot**: Username field name is randomized per session (e.g. `dwfrm_login_username_d0ueqgbhqvaz`)

### Cookie SameSite Summary
| Cookie | HttpOnly | Secure | SameSite |
|--------|----------|--------|----------|
| dwsid | Yes | Yes | None |
| dwac_* | No | Yes | None |
| datadome | No | Yes | None |
| dwanonymous_* | No | Yes | None |
| cqcid | No | Yes | None |

**All session-relevant cookies use `SameSite=None`** — cross-site requests carry the session. CSRF protection relies entirely on server-side token validation.

## Security Headers
| Header | Value |
|--------|-------|
| X-Frame-Options | SAMEORIGIN |
| X-XSS-Protection | 1; mode=block |
| X-Content-Type-Options | nosniff |
| Strict-Transport-Security | max-age=63072000; includeSubDomains; preload |
| Content-Security-Policy | **NOT PRESENT** |
| X-Content-Type-Options | nosniff |

**No CSP** — XSS has full cookie access (datadome, dwac_* are not HttpOnly).

## API Naming Convention
- Controllers: `/on/demandware.store/Sites-JB-CA-Site/en_CA/{Controller}-{Action}`
- Static: `/on/demandware.static/Sites-JB-CA-Site/-/en_CA/v{timestamp}/{asset}`
- Human-readable pages: `/en_CA/{page}`
- AJAX endpoints use `format=ajax` query parameter

## Payment
- Stripe (`js.stripe.com`, `m.stripe.com`, `m.stripe.network`)
- Samsung Pay (`SamsungPay-Submit` controller)
- Gift Certificates (`GiftCert-Purchase`)
- Saved payment instruments (`PaymentInstruments-List`)

## Third-party Integrations
- Analytics: Google Analytics, Google Tag Manager (gtm.jbl.com), Heap, Contentsquare, Amplitude
- A/B Testing: ConvertExperiments
- Reviews: Bazaarvoice (`api.bazaarvoice.com`, `apps.bazaarvoice.com`)
- Live Chat: Salesforce Live Agent (`c.la2c1.salesforceliveagent.com`), Zendesk, Intercom
- Fraud: Riskified (`beacon.riskified.com`, `c.riskified.com`)
- Error Tracking: Sentry (multiple ingests: `o215831.ingest.us.sentry.io`, `o4507427284123728.ingest.de.sentry.io`)
- Personalization: CQuotient/Einstein Recommendations (clientId: `aauj-JB-CA`)

## In-scope Subdomains Observed in Traffic
- `ca.jbl.com` — primary target
- `gtm.jbl.com` — Google Tag Manager serving, not application code
- `jbl.com` (apex) — redirects/static
- `www.jbl.com` — main site
