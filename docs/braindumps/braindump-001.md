# Brain Dump — 2026-04-19 Session Start (Phase 1 Complete)

## What I've done
- Loaded web-hunt skill and CLAUDE.md
- Saved User A and User B session cookies to `headers/user-a.txt` / `headers/user-b.txt`
- Parsed full 16,908-row Caido CSV, isolated 298 ca.jbl.com rows
- Decoded all base64 request/response fields for ca.jbl.com traffic
- Fingerprinted the stack: Salesforce Commerce Cloud (Demandware), Cloudflare CDN, DataDome bot protection
- Extracted all 351 JS files from jxscout, ran full grep for demandware.store controllers
- Analyzed login, registration, profile, addressbook, and orders page HTML/forms
- Wrote `fingerprint.md`, `surface.md`, `findings.md`, `retro.md`, `notes.md`

## What I found

### Critical leads
1. **Ordermanager admin endpoints in public JS** — `Ordermanager-Findorder`, `Updateorder`, `Generatewaybill`, etc. These are OMS admin controllers that should not be accessible to customers. They are referenced in the same JS bundle served to all users. If these work without admin credentials → Critical privilege escalation.

2. **Address-GetAddressDetails?addressID=** — IDOR candidate. User B created an address named "apartment". If User A can call this with `addressID=apartment` and get User B's PII → Medium-High IDOR.

3. **Profile update with no confirmed current-password requirement** — The profile edit form has a password field but it's ambiguous whether it's "current password" or "new password". The field name is `dwfrm_profile_login_password`, same as the registration form (where it's clearly new password). No `currentpassword` field seen. If email can be swapped without knowing current password → Account Takeover.

4. **No CSP header** — Any XSS would be unmitigated at the browser level.

5. **SameSite=None on all cookies** — CSRF is possible if CSRF tokens can be bypassed.

### What the auth model looks like
- Two-layer CSRF: `dwcont` in URL + `dwfrm_profile_securekey` in body
- Plus `csrf_token` field on profile page (three layers total)
- Session cookies SameSite=None but HttpOnly (dwsid)
- Login uses randomized field name (`dwfrm_login_username_d0ueqgbhqvaz`) — anti-bot

## What worked
- CSV base64 decoding → full HTTP visibility, excellent artifacts
- JS grep for `demandware.store` → complete controller list in one shot
- Checking all form field names in HTML → found `force=true` hidden field on profile AND registration forms
- Delta analysis of dwcont tokens → confirmed unpredictable (ruled out token prediction attack)

## What didn't work
- Looking for OCAPI REST endpoints (`/s/`, `/dw/shop/`, bearer tokens) — not configured on this storefront
- Looking for JWT/OAuth — session-based auth only
- Looking for open redirect via URL params — none found in ca.jbl.com traffic
- gtm.jbl.com — just Google Tag Manager, not an application target

## Current hypotheses
1. `Ordermanager-*` endpoints are the highest-value target. If they're accessible without admin auth, it's a critical finding. They're in the public JS which suggests the Demandware template was copied from another market (possibly India — FCDelhiveryshipment endpoint is present, suggesting multi-region code base).

2. `Address-GetAddressDetails` is likely session-scoped per standard SFCC behavior, but worth a quick verification test since it's a low-cost probe.

3. Profile email change: The traffic shows `Account-ValidatePassword` being called before the profile POST — this is password strength check (new password), not current password verification. This reinforces hypothesis that there's no current-password gate on profile updates.

4. `force=true` on registration might allow overwriting an existing account — User B had two failed attempts with YesWeHack email before using Proton email. Possibly the `force` field was added to bypass duplicate-email rejection on a second attempt.

## Next planned action
Await Phase 2 review approval, then execute in this order:
1. Test `Ordermanager-Findorder` — GET with no params, see if it returns 200 or 401/403
2. Test `Address-GetAddressDetails?addressID=apartment` — User A's session against User B's address
3. Test `PaymentInstruments-List` — both sessions
4. Test profile email change without current password (User B session only, own account)

## Questions / blockers
- Do I need User A to also have an address in their book before testing `Address-GetAddressDetails`? (Standard SFCC would return "no address found" if session-scoped, vs. returning User B's data if misconfigured)
- Are there any order numbers visible anywhere in the traffic that could be used with `Ordermanager-Findorder`? (Didn't see any — orders page traffic didn't contain order numbers in the body snippet analyzed)
- Session freshness: Are User A and User B sessions from the CSV still valid? (ca. 1 hour ago based on timestamps — may have expired, especially if `account-session-expire` cookie reflects session timeout)
