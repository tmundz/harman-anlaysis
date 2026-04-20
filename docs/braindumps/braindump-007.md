# Brain Dump — 2026-04-19 ~18:45 MDT

## What I've done
- Tested registration page force=true parameter → it's added by JS to CART form, not registration form (hypothesis was wrong)
- Analyzed full app.urls JS object from registration page — found new endpoints
- Tested NotifyInstock-Start → SFCC error page (endpoint broken/unavailable)
- Tested Wishlist-SetShippingAddress → requires auth (login redirect)
- Tested Wishlist-Show with customerNo as WishListID → requires auth
- Tested HomePageModule12-RenderData → requires auth
- Tested search query for XSS:
  - `<>` angle brackets → stripped (not encoded)
  - `"`, `'`, `\`, `(`, `)`, `;` → all stripped
  - Input is heavily sanitized — no XSS path found
- Tested URL parameter open redirect on login → no reflection/redirect
- Tested 404 pages for path reflection → no reflection
- Tested `www.jbl.com` → geo-redirects to `ca.jbl.com` for our IP
- Confirmed `stg.ca.jbl.com` → 401 Basic Auth (still blocked)
- Re-auth attempt for Roy → DataDome blocking automated login

## What I found

### New Endpoints from app.urls
- `Wishlist-SetShippingAddress` (auth required) — potential IDOR with auth
- `RegisteredProducts-GetCustomStores` — untested
- `FluidCheckout-SerializeShippingMethods/AssignShippingMethodToBasket/SerializeOrderSummary` — checkout IDOR candidates
- `ShippingEstimate-GetShipEstimate` — shipping cost estimation, could reveal address info
- `FCDelhiveryshipment-CheckDelivery` — Indian shipping service integration
- `MIENVIO-GetCityField` — Mexican shipping service

### Search Input Sanitization (NOT VULNERABLE)
Stripping behavior: all special chars (`<>`, `"'`, `\`, `()`, `;`, `&`, `\n`) stripped from search input. Input appears to go through a server-side HTML sanitizer. Not vulnerable to XSS.

## What didn't work
- Automated re-auth for Roy — DataDome fingerprinting blocks curl-based logins
- force=true hypothesis on registration — parameter is for cart, not registration
- NotifyInstock-Start — endpoint broken
- Open redirect testing — no reflection
- Search XSS — fully sanitized

## CURRENT BLOCKER — Need Fresh Sessions

**Both Roy and Ted sessions expired.** Cannot continue authenticated testing without new sessions.

### Tests waiting for Roy's fresh session:
- WishList IDOR testing (Wishlist-Show, Wishlist-SetShippingAddress)
- PaymentInstruments-List
- FluidCheckout endpoints
- RegisteredProducts-GetCustomStores

### Tests waiting for BOTH Roy AND Ted sessions:
- **Address-Delete IDOR** (HIGHEST PRIORITY)
  - Roy has address "apartment" (UUID: 1a77a1dd683a420800e254dd48)
  - Test: Ted's authenticated session calls Address-Delete?AddressID=apartment
  - If it succeeds: IDOR confirmed (cross-account delete = HIGH severity)
- **WishList cross-account IDOR**
  - Create wishlist item with Roy → try to view/modify/delete with Ted's session
- **RegisteredProducts-Delete IDOR**
  - Register product with Roy → try to delete with Ted

## Next steps when user provides fresh sessions:
1. Immediately test Address-Delete IDOR (Ted deletes Roy's "apartment" address)
2. Test WishList endpoints cross-account
3. Test RegisteredProducts-Delete cross-account
4. Try FluidCheckout endpoints for order/shipping IDOR

## Confirmed findings summary
| Finding | Severity | Status |
|---------|----------|--------|
| Stored XSS via firstname/lastname in JS context | HIGH (7.4) | Report written |
| Cognito credentials in backstage.jbl.com runtime-config.js | LOW-MEDIUM | Documented |
| No CSP on ca.jbl.com | INFO | Documented |
| SameSite=None on all session cookies | LOW | Documented |
