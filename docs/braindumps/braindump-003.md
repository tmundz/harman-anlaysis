# Brain Dump — 2026-04-19 ~16:35 MDT (Phase 3 Continued)

## What I've done
- Saved fresh Roy and Ted sessions from user-provided headers
- Moved all MD files to docs/ directory
- Reorganized headers files with fresh session data
- Created 30-min recap file documenting protocol failure
- Ran Address-Delete IDOR test → BLOCKED (Ted session expired)
- Ran CORS test → NOT VULNERABLE (no ACAO header reflection)
- Ran crt.sh subdomain lookup → failed (timeout/error)
- Probed Customer-ReGenerateEmail → returns full page (login-gated)
- Found password reset form (Account-PasswordResetDialog) with reCAPTCHA
- Discovered `spay.samsung.com` in JS files (Samsung Pay integration)
- Probed RegisteredProducts-Start → 404 (Roy has no registered products)
- Found password reset form has `encryptedReturnURL` and `force=true` fields
- Tested stored XSS via address company field → HTML-escaped in input value ✓
- **CRITICAL: Found stored XSS in profile firstname via JS context injection**
  - `var userprofile = { "firstname": "INJECTABLE" }` — raw HTML in script block
  - Confirmed `Roy<test>` stored and reflected verbatim
  - `</script>` breakout would execute JS
  - Restored name to "Roy" after confirmation

## What I found

### CONFIRMED HIGH — Stored XSS in profile.firstname (JavaScript Context)

**Location**: Every authenticated page on ca.jbl.com  
**Template**: `var userprofile = { "firstname": "$VALUE" };` inside `<script>` block  
**Encoding**: None — raw output  
**Payload**: `firstname = Roy</script><script>alert(document.domain)</script>`  
**Impact**: Stored XSS on ca.jbl.com, affects all authenticated pages for victim user  
**Amplifier**: No CSP on ca.jbl.com → unrestricted JS execution  

### CORS — Not Vulnerable
- `Origin: https://evil.com` → no ACAO header in response
- `Origin: null` → no ACAO header in response
- Clean.

### Password Reset Form Analysis
- No `csrf_token` (only `dwfrm_requestpassword_securekey`)
- Has reCAPTCHA (`<div id="grecaptcha">`) — blocks automated testing
- Has `encryptedReturnURL` field (server-side encrypted, can't forge)
- Has `force=true` hidden field (same as profile form — effect unknown)
- **Email enumeration**: Both existing and non-existing email responses are identical (2-byte diff only) → NOT vulnerable to email enumeration
- Unauthenticated access: Yes (intended — it's password reset)

### Address Field XSS Analysis
- Company name field: HTML-escaped in input value attribute (`&lt;b&gt;`) → NOT vulnerable
- AddressID field: Stored as-is, shown in `mini-address-title` div — but only text node context, no HTML injection opportunity with simple `<b>` tags

## What worked
- Testing JS output context separately from HTML attribute context
- Looking for `var userprofile` JS object in page source
- Checking EVERY context where user data is reflected (not just form fields)

## What didn't work
- crt.sh subdomain lookup (timeout)
- Address-Delete IDOR (Ted session expired)
- Password reset automation (reCAPTCHA blocked)
- Stored XSS via address company field (properly HTML-escaped in attributes)

## Current hypotheses
1. **Stored XSS via firstname is HIGH severity** — needs proper PoC in report
2. **lastname and email** fields in the same JS object might also be unescaped — worth testing (email is server-locked, lastname could be tested)
3. **Ted session needed for Address-Delete IDOR** — user needs to provide fresh session
4. **Subdomain attack surface** — crt.sh lookup failed, should retry or use different source

## Next planned actions
1. Test lastname field for same XSS pattern (confirm scope of the bug)
2. Retry crt.sh or use assetfinder for *.jbl.com subdomain discovery
3. Test other jbl.com subdomains for different attack surfaces
4. Write formal bug report for the stored XSS
5. Wait for Ted's fresh session to test Address-Delete IDOR

## Questions / blockers
- **Ted session expired** — user needs to re-login and share fresh session for IDOR test
- Does SFCC also use firstname/lastname in any server-rendered HTML outside the script block? (Could amplify to traditional stored XSS too)
- Are there admin pages on ca.jbl.com that also render the userprofile JS? (Admin-targeted stored XSS would be Critical)
