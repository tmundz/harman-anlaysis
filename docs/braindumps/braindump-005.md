# Brain Dump — 2026-04-19 ~17:55 MDT

## What I've done
- Read full runtime-config.js (34KB) from backstage.jbl.com
- Checked S3 bucket (403 — not listable)
- Tested Cognito Identity Pool for unauthenticated access → BLOCKED
- Tested Cognito SignUp → blocked by pre-signup Lambda (requires InviteToken)
- Tested ForgotPassword → user enumeration BLOCKED (PreventUserExistenceErrors enabled)
- Analyzed main.js (8KB entry point) — confirmed invite token architecture
- Documented backstage.jbl.com credentials exposure in findings.md (LOW-MEDIUM, limited impact)
- Deleted temp bv_main.js file
- Wrote formal YesWeHack report for Stored XSS (report-xss-firstname.md)

## What I found

### backstage.jbl.com — Full Analysis
- Cognito: unauthenticated access blocked; user pool has invite-only registration; user enumeration prevented
- imagingServiceKey (`cuD7zwVRl3UzofKcsVUxRXxGha3nuNTGNI4jygZ0ngnLc`) — Bazaarvoice PassKey — scope not fully characterized
- Verdict: INFO/LOW for program; worth mentioning in submission but not standalone reportable finding

### Stored XSS Report — Drafted
- Full YesWeHack-format report in docs/report-xss-firstname.md
- CVSS 7.4 (High) as self-stored; escalation path to 8.7 with IDOR write
- Emphasizes lack of CSP as amplification factor
- Includes exact HTTP request context, raw reflection evidence, breakout logic

## What worked
- Cognito testing via direct HTTPS API calls (no aws CLI needed)
- main.js download and analysis confirmed invite token architecture

## What didn't work
- Cognito unauthenticated access (blocked)
- User enumeration (PreventUserExistenceErrors active)
- Open registration (invite Lambda gate)

## Current hypotheses
1. **Address-Delete IDOR** is still the highest-value untested path — needs Ted session
2. **RegisteredProducts IDOR** — untested
3. **PaymentInstruments-List** — user has no saved cards so IDOR isn't testable without Ted session
4. More *.jbl.com subdomains likely have interesting attack surface (support portals, API endpoints)

## Next planned actions
1. Test the profile IDOR angle — is there any endpoint that can UPDATE another user's firstname? (Would escalate XSS to Critical)
2. Check retro.md and surface.md for any untested items
3. Wait for Ted's fresh session to test Address-Delete IDOR
4. Explore more *.jbl.com subdomains

## Questions / blockers
- Ted's session is expired — user needs to re-login and provide fresh headers
- Is there a profile update endpoint that doesn't require current password? (Would be either CSRF surface or IDOR)
