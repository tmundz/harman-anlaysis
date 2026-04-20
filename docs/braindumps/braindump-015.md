# Brain Dump 015 — Session Continued
*2026-04-19 ~17:30 MDT*

## What I've done

- Full passive analysis of Address-Add (confirmed NOT cross-account-injectable)
- Analyzed Address-GetAddressDetails data schema from app.js gift registry handler
- Built complete Address-Edit IDOR test guide (write IDOR → ATO path)
- Investigated SSTI surface: Product-CreateCustomFAQ, Search-GetSuggestions
- Checked HomePageModule12-RenderData, Features-RenderDropDown, COShipping endpoints
- Analyzed CQuotient email hash exposure — confirmed benign (pre-hashed ID in cookie)
- Checked Wishlist-SetShippingAddress IDOR potential — session-bound, low impact
- Looked at Order-History for order number IDOR — no orders in test accounts, dead end
- Updated findings.md IDOR section with comprehensive attack chain documentation
- Updated retro.md with all new session findings

## What I found

### SSTI — RULED OUT
- Product-CreateCustomFAQ is a vote endpoint (thumbs up/down with articleId) — no user text stored
- Search-GetSuggestions queries product catalog server-side — SFCC ISML templates pre-compiled
- SSTI is not a viable attack on SFCC unless server-side eval of user input exists in custom code (none found)

### ExternalContent-ProductdetailShow — LOW SSRF RISK
- Declared in app.urls but ZERO client-side invocations found anywhere in captured JS
- Not callable with user-supplied URL parameter (takes pid, not URL)

### Wishlist-SetShippingAddress — LOW IMPACT IDOR
- Sets shipping address label on CURRENT USER'S wishlist by AddressID
- If address lookup is unscoped, this could disclose another user's address when Ted's wishlist ships
- But: lower priority than direct Address-GetAddressDetails test
- Same root cause as the main IDOR candidates — test together

### HomePageModule12-RenderData + Features-RenderDropDown — NOT INJECTION VECTORS
- Features-RenderDropDown takes `cgid` (category group ID) from a product support dropdown — DB lookup, not template injection
- HomePageModule12-RenderData: no client-side callers found in captured JS; likely server-side content slot

### COShipping/COBilling-UpdateAddressDetails
- Only declared in app.urls; checkout JS not captured in Caido session
- Could be tested in browser during checkout flow — takes AddressID during address selection
- If unscoped: reading another user's address via checkout = medium IDOR

## What worked
- Complete passive analysis of all app.urls endpoints — no new high-priority targets found beyond what's already queued
- Confirmed Ordermanager endpoints are CLIENT-DECLARED but NEVER CLIENT-INVOKED → server-side only (backend OMS integration accidentally listed in public URL config)

## What didn't work
- CQuotient `getCQHashedEmail` PII disclosure → returns a pre-hashed ID from cookie, not raw email
- HomePageModule12-RenderData not invoked from any captured JS — black box
- Wishlist IDOR impact is self-affecting (Ted's wishlist), not cross-account

## Current hypotheses

1. **Address-GetAddressDetails and Address-Edit are the most likely findings** — label-based lookups on SFCC frequently miss ownership checks because developers assume only the UI would call them with valid IDs. If the controller just does `CustomerMgr.queryCustomerAddress(AddressID)` without filtering by session.customerNo, it's vulnerable.

2. **Ordermanager endpoints may accept customer sessions** — these are in the public JS URL map, likely an oversight. SFCC's `isCustomerAuthenticated()` guard vs `isAccountManager()` guard is often confused. If they only check `isAuthenticated` (vs `isAccountManager`), customer sessions would work.

3. **Address-Delete is the lowest-risk test to start** — Ted has no addresses, so even if something goes wrong, there's no cross-contamination. The test only deletes Roy's address (which can be recreated). Run this first.

## Next planned actions

1. **User must provide fresh sessions (Ted + Roy)** before any manual tests
2. Run in this order: 
   a. Address-GetAddressDetails (fast, read-only, no side effects)
   b. Address-Delete (simple, low contamination risk)
   c. Address-Edit GET (reads Roy's form — no side effect)
   d. Address-Edit POST (modifies Roy's data — only run if c confirms read IDOR)
   e. Ordermanager-Findorder (critical test, log full response)
3. If addresses confirmed IDOR: submit report immediately (Critical/High severity)
4. If Ordermanager accessible: Critical — submit immediately
5. **NEW vector to investigate when time permits**: COShipping-UpdateAddressDetails during checkout flow

## Questions / blockers

- Sessions stale — need fresh sessions from user
- Roy's credentials in notes.md: `%cpQnP!60BDgW83TeWC2` (useful for browser login)
- No checkout page captured — can't analyze COShipping/COBilling without fresh browse
