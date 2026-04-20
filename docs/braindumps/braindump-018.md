# Brain Dump 018 — IDOR Testing Complete
*2026-04-19 ~22:10 MDT*

## What I've done
- Ran all planned IDOR tests with fresh Ted + Roy sessions
- Tested Address-GetAddressDetails, Address-Delete (POST + GET), Ordermanager
- Tested cross-session CSRF token reuse on Address-Delete
- Confirmed all address IDOR candidates are NOT VULNERABLE

## Results

### Address-GetAddressDetails — SECURE
- Ted's session → `{}` — properly session-scoped

### Address-Delete — SECURE (two variants)
- Ted session + Ted CSRF (POST): `{"status":"OK","message":""}` — no-op, Roy's address survived
- Ted session + Roy CSRF (GET): address not deleted — CSRF tokens are session-bound

### Address-Delete additional finding
- Endpoint accepts GET requests (destructive action via GET)
- CSRF token exposed in URL (Referer/log exposure risk)
- Low severity informational finding — CSRF token is session-bound so not directly exploitable

### Ordermanager-Findorder — Inconclusive
- HTTP 200, no login form in response, error message present
- Controller executes with customer session (no admin redirect)
- Cannot confirm data exposure without real orderNo
- Neither test account has placed orders

## What worked
- Browser console fetch() tests bypassed WAF cleanly
- Cross-session CSRF test was valid additional check

## What didn't work
- All IDOR candidates on address endpoints — properly secured by SFCC
- Ordermanager still unconfirmed without order number

## Current status
- ALL IDOR candidates: CLOSED (not vulnerable)
- Primary finding: Stored XSS via firstname (confirmed)
- Secondary finding: backstage.jbl.com credential disclosure (confirmed)
- Tertiary: Address-Delete accepts GET (informational)
- Ordermanager: still open but low priority without order number

## Next actions
1. Check if Roy's `<h1>test</h1>` payload was stored (userprofile.firstname check)
2. Restore Roy's firstname to "Roy"
3. Submit XSS report via YesWeHack
