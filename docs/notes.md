# Notes — ca.jbl.com
*Scratch pad*

## Account Credentials
- User A: `0xCaphe-ywh-b281605e8c4e126f@yeswehack.ninja` — session in `headers/user-a.txt`
- User B: `0xcaphe+roy@proton.me` — session in `headers/user-b.txt`
  - Name: Roy Kent
  - Address name: "apartment" (added to addressbook)
  - Registration password visible in traffic: `%cpQnP!60BDgW83TeWC2`

## User A Registration Attempt (from traffic)
- Tried email `0xcaphe+roy@yeswehack.com` with password `dpeGKsATKA!mvj^%rY9C`
- Failed (200 response with error divs)

## dwcont Token Format
- Format: `C` + 10 digits
- Sample values: C1761330744, C1761331872, C1761338551, C1761639909, C1761649185, C1761650058, C1761651391
- Delta analysis: gaps are 873–301,358 (not linear, unpredictable)
- Tokens appear to be server-side generated timestamps or counters multiplied/offset

## Profile Form CSRF Tokens
Three layers on profile form:
1. `dwcont=C{10d}` in URL (URL-level)
2. `dwfrm_profile_securekey={numeric}` in POST body
3. `csrf_token` in POST body

Only layers 1+2 on registration form.

## DataDome
- `datadome` cookie is not HttpOnly — JS readable
- But changing/removing it will likely trigger bot challenge on active requests
- All active probes must preserve the datadome cookie

## gtm.jbl.com
- Google Tag Manager subdomain (server-side GTM)
- Not application code — just analytics/tracking
- In-scope but low bug bounty value

## JS Files Location
- `/home/caphe/jxscout/harman-js/original/ca.jbl.com/`
- 351 JS files total
- Key URL map in: `(index).{N}.inline.js` files, line ~248 onwards

## Sentry Integration
- `o215831.ingest.us.sentry.io` — US Sentry
- `o4507427284123728.ingest.de.sentry.io` — EU Sentry (GDPR-compliant)
- Error reports contain stack traces — could be useful for tech stack disclosure if Sentry is misconfigured

## Phase 3 Probe Priority Order
1. Ordermanager-Findorder (plain GET with User A session, no order number first)
2. Address-GetAddressDetails?addressID=apartment (User A session)
3. PaymentInstruments-List (both sessions)
4. Profile update: change email without password (User B session)
5. RegisteredProducts-Start (User A and User B)
6. Address-Delete with cross-account addressID
