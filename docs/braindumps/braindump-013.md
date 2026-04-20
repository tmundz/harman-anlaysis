# Brain Dump — 2026-04-20 00:10 UTC (Session Close)

## What I've done
- Full passive analysis of CSV (base64-decoded all JBL request/response pairs)
- Extracted full app.urls config: 80+ SFCC controller endpoints
- Identified Ordermanager admin endpoints in public JS config
- Identified Customer-ReGenerateEmail endpoint
- Confirmed RegisteredProducts-Delete uses UUID param (not string)
- Found registration form has weaker CSRF (securekey only, no csrf_token)
- Analyzed all captured pages: account, addressbook, orders, profile, register
- Confirmed sourcemaps = jQuery/underscore only (no custom code maps)
- Wrote manual test guides: idor-manual-test.md, idor-ordermanager-test.md
- Updated findings.md with blocked test status and new endpoint candidates
- Updated retro.md

## Session Status

### Can't Progress (WAF Blocking)
- Address-Delete IDOR (manual test guide ready)
- Ordermanager endpoints (manual test guide ready)
- Address-GetAddressDetails read IDOR
- PaymentInstruments-List analysis
- RegisteredProducts-Delete (also no registered products)

### Passive Analysis Complete For
- All captured ca.jbl.com pages
- app.js, harman.js, all inline JS files
- CSV request/response log (361 JBL requests decoded)
- sourcemaps (nothing useful)

## What the User Should Do Next

### Priority 1 — Address-Delete IDOR
Follow docs/idor-manual-test.md
In Ted's browser console at ca.jbl.com/en_CA/addressbook, run the fetch() snippet.
Check if Roy's "apartment" address is deleted.

### Priority 2 — Ordermanager Accessibility Test  
Follow docs/idor-ordermanager-test.md
In any logged-in browser, run:
fetch('/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Findorder?orderNo=TEST&format=ajax')
If response is NOT a login redirect → high severity finding.

### Priority 3 — Register Product + Test Delete IDOR
Register a JBL product on Roy's account (any serial number), then note the UUID
and test if Ted can delete it via RegisteredProducts-Delete.

### Priority 4 — Add Saved Card to Roy
Add a payment card to Roy's account, then check what PaymentInstruments-List
returns for Ted. Does it show Roy's card or only Ted's?

## New Files Written This Session
- docs/braindump-011.md
- docs/braindump-012.md
- docs/braindump-013.md (this file)
- docs/idor-ordermanager-test.md
- docs/idor-test-log.md (WAF block result)
