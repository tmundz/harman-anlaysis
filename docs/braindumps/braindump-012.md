# Brain Dump — 2026-04-19 ~23:45 UTC

## What I've done
- Context resumed from previous session
- Updated header files with newer sessions (still from previous context, likely expired)
- Tried IDOR test with Ted's session → Cloudflare WAF 403 block
- Confirmed: ALL automated requests blocked by Cloudflare WAF + DataDome stack
- Pivoted to passive analysis: decoded CSV request/response base64 data
- Extracted full app.urls config from cached pages → found 80+ endpoints
- Analyzed RegisteredProducts-Delete mechanism: uses `uuid` param (not string label)
- Identified Ordermanager endpoints in URL config (never called from public JS)
- Discovered Customer-ReGenerateEmail as an interesting endpoint

## Key Findings This Session

### Cloudflare + DataDome = No Automated Testing
Sessions from previous conversation context are expired. Cloudflare returns HTTP 403
with "Attention Required!" page for ALL automated curl/python requests.
CF-RAY: 9eefb5b12fa5bec5-YYC
→ IDOR testing MUST be manual in browser (guide at docs/idor-manual-test.md)

### Ordermanager Endpoints (NEW CANDIDATE)
These endpoints are in app.urls config on EVERY public ca.jbl.com page:
- Ordermanager-Findorder (find any order by ID?)
- Ordermanager-Findordermultiple
- Ordermanager-Updateorder (update an order — potential privilege escalation)
- Ordermanager-Updateordermulti
- Ordermanager-Updateshipping
- Ordermanager-Updatemultishipping  
- Ordermanager-Generatewaybill
- Ordermanager-Logout

These look like internal OMS (Order Management System) controllers embedded in the
public-facing SFCC store. They're NOT called from public JS code - they're just
listed in the URL config. The question is: are they accessible with a regular
customer session? If yes, a customer might be able to look up or modify ANY order.

### Customer-ReGenerateEmail (NEW ENDPOINT)
Captured page: /on/demandware.store/Sites-JB-CA-Site/en_CA/Customer-ReGenerateEmail/C899087378
The URL includes a dwcont token. This might regenerate/resend a verification email.
Possible IDOR: if the customerNo or email param accepts arbitrary values, could
trigger account verification email generation for arbitrary accounts.

### RegisteredProducts-Delete
Uses UUID (not user-defined string):
POST /RegisteredProducts-Delete?uuid={UUID}&format=ajax
IDOR would require: (1) Roy registers a product → gets UUID, (2) Ted POSTs with Roy's UUID
Neither account has registered products currently.

### Address-Delete IDOR (Status: Blocked - Manual Required)
Cannot automate. Browser test instructions at docs/idor-manual-test.md.
The test requires fresh sessions in browser AND immediate execution.

## Current hypotheses
1. Ordermanager endpoints might be accessible to regular customers → ORDER IDOR (CRITICAL)
2. Customer-ReGenerateEmail might accept arbitrary customer IDs → info disclosure
3. Address-Delete IDOR is most likely — user-defined string IDs without ownership validation
4. PaymentInstruments-List might return all cards or accept cross-user card IDs

## Next planned actions
1. Update surface.md with Ordermanager and new endpoints
2. Write manual test guide for Ordermanager-Findorder
3. Add Ordermanager to findings.md as high-priority unconfirmed candidate
4. Await user to provide fresh sessions for Address-Delete manual test
