# Brain Dump — 2026-04-19 Session Continued (Phase 3 Active Probing)

## What I've done
- Re-entered session after context reset (summary recovery)
- Discovered that ALL previous profile update failures were caused by a missing `csrf_token` field
  - The token uses single-quote attributes in HTML (`name='csrf_token'`) — my regex used double-quotes and missed it
  - Token format: ~100-char base64-like string
- Successfully executed profile update with correct tokens (name "roy" → "Roy" confirmed persisted)
- Fully characterized the profile update security model
- Confirmed Address-GetAddressDetails IDOR is NOT present (session-scoped per previous session summary)
- Ordermanager endpoints got 200+x-error:1 (broken OMS integration reference, not accessible)

## What I found

### Profile Form Security Model (Fully Characterized)

**Confirmed: Password field is CURRENT password (not new password)**
- Empty string → "Invalid password" format error, session intact
- Wrong-format-but-valid password (WrongPass123!) → Session invalidated (SFCC security measure for wrong password)
- Correct current password → Profile updates succeed

**Confirmed: Email change is blocked server-side**
- Submitting email different from current email → "Sites-JB-CA-Site" error page, email NOT changed
- The email field is editable in the HTML (no readonly in original form) but change is rejected server-side
- No error message shown to user (silent rejection)
- Login with changed email fails; old email still works

**CSRF Protection: Three layers confirmed**
1. `dwcont=C{10d}` in URL — form continuation token
2. `dwfrm_profile_securekey={numeric}` in POST body
3. `csrf_token={~100 char base64}` in POST body — SINGLE-QUOTED attribute (easy to miss in parsers)

**Session Behavior on Wrong Password Submission:**
- Submitting profile form with a non-empty but wrong password invalidates the session
- This is a potential DoS vector via CSRF: if an attacker could bypass CSRF tokens, they could force a logout by submitting profile form with wrong password
- Combined with SameSite=None cookies, this is worth noting

### Hypothesis 3 RULED OUT
- Email cannot be changed via profile form at all (server enforces email as immutable through this endpoint)
- Password IS verified as current password before any changes
- Hypothesis that "email can be changed without current password" is definitively false

## What worked
- Using `--data-urlencode` in curl for proper encoding
- Using single-jar `-b /tmp/jar -c /tmp/jar` pattern for cookie persistence
- Checking form HTML for single-quoted attributes (csrf_token discovery)
- Testing with both wrong and correct passwords to characterize behavior

## What didn't work
- All profile update attempts without csrf_token — session was destroyed
- Email change attempts (all rejected server-side)
- Regex `name="..."` for csrf_token (uses single quotes)

## Current hypotheses
1. Email is locked to original registration address — no change flow exposed on frontend
2. Session invalidation on wrong password is a security feature, not a bug
3. The `force=true` hidden field from Phase 1 analysis is NOT present in current profile form HTML — may have been removed or only appears in registration form
4. PaymentInstruments-List is still untested — likely returns empty/session-scoped data

## Next planned actions
1. Test PaymentInstruments-List with User A and User B sessions
2. Test Address-Delete with cross-account addressID (User A deletes User B's "apartment")
3. Test RegisteredProducts-Start with both sessions
4. Update findings.md and retro.md with all profile form results

## Questions / blockers
- User A session: the jar at headers/user-a.txt likely has an expired dwsid too — need to re-auth before cross-account tests
- User B is still authenticated in /tmp/ub_verify_jar.txt (after successful name update)
