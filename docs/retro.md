# Retro Log — ca.jbl.com
*Running log of what worked, what didn't, and why*

---

## 2026-04-19 Phase 3 Continued — Session 3 (Post-Compaction #2)

### Worked
- Address-GetAddressDetails with Roy's valid session → returned full PII (name, address, postal code) — confirms endpoint functions for own-session data
- Ordermanager-Findorder with customer session → executes controller code, returns HTTP 200 error page (NOT a login redirect) — **auth guard likely `isAuthenticated()` not `isAccountManager()`**
- Browser-like headers bypassed Cloudflare WAF this session (unlike the prior 403)

### Didn't Work
- Address-Delete — Ted's session was expired; got 403/login redirect, could not run the IDOR test
- Address-Edit GET — Ted's session expired; response was SFCC continueUrl login page (dwfrm_login form with Address-Edit as continueUrl), NOT the edit form
- Address-GetAddressDetails definitive IDOR test — Ted's session expired at test time; `{}` response is ambiguous (scoped to session OR empty session)
- Ordermanager parameter name — no client-side invocations found in any JS file; confirmed endpoint only listed in app.urls map, never actually called

### Notes
- Ordermanager finding: the fact it runs controller code without redirecting to login is significant. `"user_authenticated": "false"` in GTM data layer on resulting error page is from storefront tracking code (not from the OMS controller's auth decision). Need a real `orderNo` parameter to determine if data is returned.
- SFCC continueUrl pattern: when SFCC redirects to login, it wraps the original URL as `continueUrl`. The `Address-Edit/C{dwcont}` form action on the login page is NOT a different loading mechanism — it's just where the form POSTs after successful login. With a valid Ted session, the GET should return the actual edit form.

### Current Blocker
- Ted's session is expired — all cross-account IDOR tests require fresh Ted session

---

## 2026-04-19 Phase 3 Continued — Session Resumed After Context Compaction

### Worked
- Cognito API testing via direct HTTPS POST (no aws CLI needed): `POST cognito-identity.us-east-1.amazonaws.com`
- Identifying Cognito Identity Pool / User Pool IDs in backstage.jbl.com runtime-config.js
- Unauthenticated Cognito identity pool test → confirmed blocked (NotAuthorizedException)
- ForgotPassword enumeration test → confirmed PreventUserExistenceErrors enabled (not vulnerable)
- SignUp attempt → confirmed invite token required (pre-signup Lambda gate)
- main.js (8KB entry point) download for BV Sampling app architecture analysis

### Didn't Work
- crt.sh subdomain lookup → 502 Bad Gateway (crt.sh down at time of test)
- Most subdomains (admin, auth, sso, api, portal, account, api-payments, api-dc) → 000 connection timeout (Akamai firewall, internal only)
- my.jbl.com → Malaysian JBL store (out of scope)
- developer.jbl.com → redirect to harman.com (no content)
- Automated re-auth for Roy's session → DataDome blocking automated login
  - Dead end because: DataDome requires real browser fingerprint/JavaScript execution
  - Fix: user must manually re-login and provide fresh session headers

### Findings
- backstage.jbl.com runtime-config exposes: Cognito Identity Pool ID, User Pool ID, App Client ID, imagingServiceKey (BV PassKey)
- All Cognito attack vectors tested and found non-exploitable with current configuration
- Formal XSS report drafted in docs/report-xss-firstname.md (ready for submission)

---

## 2026-04-19 Phase 3 — Active Probing (Session Continued)

### Worked
- Using `-b jar -c jar` (same file) for curl cookie persistence — correctly captures HttpOnly `dwsid`
- `#HttpOnly_` prefix in Netscape cookie jar format — `grep -v '#'` was masking this; must use `cat` or check for prefix
- Single-quoted HTML attribute regex `name='csrf_token'[^>]*value='([^']+)'` — found the hidden third CSRF token
- `--data-urlencode` for proper encoding of `%` and `!` characters in password
- Test matrix for password field: empty → wrong format → correct → confirmed current password verification

### Didn't Work
- All profile update attempts without `csrf_token` — session destroyed every time
  - Dead end because: form silently required csrf_token but it used single quotes, missed by double-quote regex
  - Fix: always check for both `name="..."` and `name='...'` attribute patterns in forms
- Email change attempts — all silently rejected server-side
  - Dead end because: email appears to be immutable through the profile form (server enforces readonly)
  - Worth retrying: via Account-EditProfile direct controller call? Or check if there's a separate email-change flow
- Wrong-password submission → session invalidated (security measure, expected SFCC behavior)

---

## 2026-04-19 Session Start — Phase 1

### Worked
- CSV parsing with `csv.field_size_limit(sys.maxsize)` — Caido exports have large base64 fields that exceed the default 131072 limit
- Base64 decoding raw request/response columns to recover full HTTP traffic
- JS glob search for `demandware.store` patterns — surfaced complete controller list in one pass
- Grep for `Customer-ReGenerateEmail`, `Address-GetAddressDetails`, `PaymentInstruments` in JS — found all three in same URL map object, line 252–270 in inline JS

### Didn't Work
- Initial `csv.DictReader` without field size increase — failed immediately
  - Dead end because: Caido base64-encodes full HTTP exchanges, can be very large
  - Worth retrying: N/A, fixed with `sys.maxsize`
- Looking for OCAPI endpoints — not present, platform uses custom DW controllers only
  - Dead end because: SFCC OCAPI not configured/exposed on this storefront
  - Worth retrying: maybe on admin panel subdomain
- Searching for JWT/OAuth/bearer tokens in JS — not present
  - Dead end because: auth is session/cookie based, not token based

## 2026-04-19 23:45 UTC (Context Resume)

### Worked
- CSV base64 response decoding — found csrf_token in row 16717 of addressbook response
- app.urls extraction from cached (index).html — revealed 80+ SFCC controller endpoints
- JS reverse engineering of RegisteredProducts-Delete: `POST ?uuid={UUID}&format=ajax`
- JS analysis of giftRegAdd (Address-GetAddressDetails) response schema: `{"address": {"ID":...,"firstName":...}}`
- Confirmed Ordermanager endpoints exist in public JS (listed in app.urls config on every page)

### Didn't Work
- All automated HTTP requests → Cloudflare WAF HTTP 403 + "Attention Required!" page
  - Dead end because: DataDome + Cloudflare fingerprint check blocks non-browser TLS/headers
  - Worth retrying if: user supplies fresh sessions AND all Sec-Fetch-*, sec-ch-ua headers from real browser capture, executed within ~90 seconds
- Session from previous context immediately expired — needed fresh sessions from user
  - Dead end because: Sessions expire quickly under automated use; context break = sessions stale

---

## 2026-04-19 — Session Resume (Post-Compaction)

### Worked
- Confirmed Address-Add does NOT have a customerNo field — architecturally session-bound, no cross-account-add IDOR possible
- Found Address-GetAddressDetails full data schema from app.js gift registry handler (lines 7051–7090): returns firstName, lastName, address1, city, postalCode, phone
- Confirmed Address-Edit flow: GET loads edit form by AddressID, POST submits serialized form — write IDOR path documented
- Identified `Product-CreateCustomFAQ` is a helpfulness vote (thumbs up/down) only, NOT user text submission — SSTI/stored XSS path via FAQ is dead
- Found `omsFindOrderObject` = `Ordermanager-Findorder` — confirms OMS endpoints are in app.urls but NEVER called from client JS
- Confirmed ExternalContent-ProductdetailShow is declared in app.urls but never invoked from any captured client JS — low SSRF risk
- Customer-ReGenerateEmail is account confirmation email resend — session-scoped, low risk
- Underscore.js `_.template()` uses `<%=` which may not HTML-escape in older versions — stored XSS path via FAQ Answer__c field, but data comes from Salesforce (read-only for attackers)
- Created full write IDOR test guide: `docs/test-guides/idor-address-edit-test.md`

### Didn't Work
- Searching for `dynamicProductLoad` invocations in JS — ZERO results; only URL declarations
  - Dead end because: ExternalContent controller is purely server-side, no client parameters visible
- COShipping/COBilling UpdateAddressDetails not in any captured app.js (only declared in app.urls)
  - Dead end because: checkout pages not captured by Caido session; no JS showing parameters
- Order IDOR via `Order-History` — neither test account has actual orders
  - Dead end because: no order numbers to test with; would require placing test orders
- SSTI analysis of Product-CreateCustomFAQ — not a text submission form, just vote system
  - Dead end because: no user-supplied text stored server-side through this endpoint
- Search-GetSuggestions SSTI — SFCC ISML templates are pre-compiled, not runtime-evaluated from input

### Current Attack Priority (manual browser tests needed)
1. Address-Edit GET/POST IDOR (Critical if confirmed) — `idor-address-edit-test.md`
2. Address-GetAddressDetails read IDOR (Medium) — `idor-address-edit-test.md`
3. Address-Delete cross-account (High) — `idor-manual-test.md`
4. Ordermanager-Findorder accessibility (Critical if confirmed) — `idor-ordermanager-test.md`
  - Worth retrying if: user provides sessions AND runs test manually in browser

### Current state
- Address-Delete IDOR: BLOCKED (Cloudflare). Manual test guide at docs/idor-manual-test.md
- Ordermanager: New candidate. Manual test guide at docs/idor-ordermanager-test.md
- RegisteredProducts-Delete: Blocked (no registered products on either account + WAF blocks)
- Address-GetAddressDetails: Blocked (WAF)
- All other IDOR candidates: Blocked (WAF)

### Next session priorities
1. User runs Address-Delete IDOR test manually in browser (highest priority)
2. User runs Ordermanager-Findorder test in browser console
3. User registers product with Roy → then Ted tries to delete it via UUID
4. Add a saved card to Roy → test PaymentInstruments-List with Ted

