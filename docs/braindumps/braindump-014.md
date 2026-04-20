# Brain Dump 014 — Session Resume Post-Context-Compaction
*2026-04-19 ~17:00 MDT (session resumed)*

## What I've done

- Resumed session after context compaction
- Analyzed Address-Add form structure (captured HTML from jxscout)
- Analyzed Address-Edit click handler in app.js (lines 7260–7340)
- Located and confirmed Address-GetAddressDetails call chain in app.js (lines 7051–7090, gift registry flow)
- Found ExternalContent-ProductdetailShow declared in all app.urls configs but NEVER called from client-side JS
- Analyzed app.urls on orders page — full endpoint map confirmed

## What I found

### Address-Add: NOT cross-account-injectable
The Address-Add form (`POST /Address-Add/C{dwcont}`) has NO customerNo field. Address ownership is session-bound server-side. Ted cannot add an address to Roy's account by inserting Roy's customerNo — the field doesn't exist. Dead end for cross-account-add IDOR.

### Address-GetAddressDetails: HIGH-PRIORITY PII READ IDOR
URL: `GET /Address-GetAddressDetails?addressID={label}`
Called from gift registry flow: `t.urls.giftRegAdd + e` where `e` is a select value.
Response schema confirmed:
```json
{"address": {"ID":"apartment","firstName":"Roy","lastName":"Kent","address1":"9837 110st 402","city":"Edmonton","postalCode":"T5K2L8","phone":"..."}}
```
If the server does NOT scope the query to session.customerNo, Ted can read Roy's full PII by calling `?addressID=apartment`.
**Prior test returned `{}` with expired session — needs fresh session retest.**

### Address-Edit: CRITICAL WRITE IDOR CANDIDATE
- GET `Address-Edit?AddressID=apartment` loads a pre-filled edit form
- JavaScript POSTs `n.serialize()` (all form fields) + `?format=ajax` to the form action URL
- If server doesn't check address ownership on load OR on save, Ted can:
  1. Load Roy's address data (read IDOR)
  2. Submit modified data to update Roy's address (write IDOR → ATO path)
- **No manual test guide written yet for the edit path — creating now**

### ExternalContent-ProductdetailShow: LOW SSRF RISK
- Declared in app.urls as `dynamicProductLoad` on every page
- NEVER actually invoked from any captured client-side JavaScript
- Name suggests server-side content fetch, likely takes `pid` (product ID) not user-supplied URL
- SFCC's ExternalContent controller typically fetches from pre-configured Business Manager URLs
- **Deprioritized: not a viable SSRF vector without evidence of user-supplied URL parameter**

### WTB / StoreInventory: POTENTIALLY INTERESTING
- `WTB-StoreLocatorStart`, `WTB-BuyOnlineStart` — "Where To Buy" endpoints
- `StoreInventory-Find`, `Inventory`, `Lookup`, `SetZipCode` — postal code input
- These accept location parameters (postal code) — unlikely SSRF since they query store databases, not URLs
- Low priority unless postal code input is reflected into a URL fetch

### FitGuideServices: NOT RELEVANT FOR SSRF
- `getVehicleMakes`, `getVehicleModels`, `getVehicleYearDown`, `getVehicleBodyTypesDown`
- These take make/model/year/bodytype params — DB queries not URL fetches

## What worked
- JS grep on app.js for `giftRegAdd` — found the full GetAddressDetails call chain
- Checking Address-Add HTML for hidden customerNo field — confirmed absence (architectural bound to session)

## What didn't work
- Searching for `dynamicProductLoad` actual invocations — found zero, only declarations in app.urls

## Current hypotheses

1. **Address-Edit is the most dangerous untested path** — if server doesn't check address ownership, Ted can overwrite Roy's name/address/phone. This is a CRITICAL write IDOR and ATO path.

2. **Address-GetAddressDetails needs fresh session retest** — prior `{}` result may have been an expired session artifact. With fresh sessions in both browsers, this test will be definitive.

3. **Ordermanager accessibility is still unknown** — if admin endpoints reject customer sessions we lose Critical, but if they don't we have the biggest finding of the engagement.

4. **SSTI on Search-GetSuggestions, Product-CreateCustomFAQ** — not yet investigated. Search is the lowest barrier (unauthenticated). Still on radar.

## Next planned actions

1. Write Address-Edit cross-account write IDOR test guide (doing now)
2. Update idor-manual-test.md with priority order (GetAddressDetails first, then Edit)
3. Investigate SSTI: search input via Search-GetSuggestions
4. Check Product-CreateCustomFAQ params from app.js or HTML captures

## Questions / blockers

- Sessions are stale — user needs to provide fresh Ted + Roy sessions before any manual tests
- No capture of gift registry page — can't verify what select options look like server-side
- No Ordermanager result yet (still awaiting manual browser test)
