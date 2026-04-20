# Surface Map — ca.jbl.com
*Generated: 2026-04-19 — Phase 1/2 passive analysis*

## Observed Traffic Endpoints (ca.jbl.com only)

### Account Management — HIGH INTEREST
| Method | Endpoint | Status | Notes |
|--------|----------|--------|-------|
| GET/POST | `/en_CA/account` | 200/302 | Login + account hub |
| GET/POST | `/en_CA/profile` | 200 | Profile update (name, email, password, locale) |
| GET | `/en_CA/addressbook` | 200 | Address management |
| GET | `/en_CA/orders` | 200 | Order history |
| GET/POST | `/en_CA/register` | 200 | Account registration |

### Demandware Store Controllers — HIGH INTEREST
| Method | Endpoint | Vuln Class | Priority |
|--------|----------|------------|----------|
| POST | `Account-ValidatePassword` | Info disclosure / rate limit | MED |
| GET | `Address-Add?format=ajax` | CSRF / IDOR | HIGH |
| POST | `Address-Add/{dwcont}?format=ajax` | CSRF | HIGH |
| GET | **`Address-GetAddressDetails?addressID=`** | **IDOR** | **CRITICAL** |
| POST | **`Address-Delete`** | **IDOR + CSRF** | **HIGH** |
| GET | **`PaymentInstruments-List`** | **Info disclosure** | **HIGH** |
| GET | **`RegisteredProducts-Start`** | **IDOR** | **HIGH** |
| POST | **`RegisteredProducts-Delete`** | **IDOR + CSRF** | **HIGH** |
| GET/POST | `RegisteredProducts-CheckSerialNumber` | Info disclosure | MED |
| GET | `RegisteredProducts-RegisterProduct` | Mass assignment | MED |
| GET/POST | **`Ordermanager-Findorder`** | **Priv escalation** | **CRITICAL** |
| POST | **`Ordermanager-Updateorder`** | **Priv escalation** | **CRITICAL** |
| POST | **`Ordermanager-Generatewaybill`** | **Priv escalation** | **CRITICAL** |
| POST | **`Ordermanager-Logout`** | **Priv escalation** | **HIGH** |
| GET | `Customer-ReGenerateEmail/{dwcont}` | Logic flaw | MED |
| GET | `PEXT-LoadHPSlots?format=ajax` | Info disclosure | LOW |

### Content / Product Endpoints — LOWER INTEREST
- `Product-Detail`, `Product-Show`, `Product-GetAvailability`
- `Search-GetSuggestions`
- `Cart-AddProduct`, `Cart-AddCoupon`
- `COShipping-*`, `COBilling-*` (checkout flow)
- `GTM-*` (Google Tag Manager rendering)
- `StoreInventory-*`

---

## Vulnerability Hypotheses (Ranked)

### 1. Ordermanager Endpoints — Unauthenticated Admin Access
**Class**: Broken Access Control / Privilege Escalation  
**Severity estimate**: Critical  
**Endpoints**: `Ordermanager-Findorder`, `Ordermanager-Updateorder`, `Ordermanager-Updateordermulti`, `Ordermanager-Generatewaybill`, `Ordermanager-Updatemultishipping`

These are OMS (Order Management System) admin-level endpoints bundled in client-side JavaScript accessible to all users. Standard SFCC storefronts don't expose order management controllers to customer sessions. If accessible:
- `Findorder` — look up any order by number (PII leak)
- `Updateorder` — modify order status (shipping address, status)
- `Generatewaybill` — generate waybill numbers (logistics manipulation)

**Test**: Call `Ordermanager-Findorder` with User A session + a known order number from User B. Check if it returns data.

---

### 2. Address-GetAddressDetails — IDOR
**Class**: IDOR (Horizontal Privilege Escalation)  
**Severity estimate**: Medium-High  
**Endpoint**: `GET /on/demandware.store/Sites-JB-CA-Site/en_CA/Address-GetAddressDetails?addressID={name}`

The `addressID` is a user-defined string (e.g., "apartment"). In standard SFCC this is session-scoped. If the controller retrieves by addressID alone without scoping to the session customer:
- User A can read User B's address by knowing the name

**Test**: 
1. User B: add address named "apartment" ✅ (already done in traffic)
2. User A: GET `Address-GetAddressDetails?addressID=apartment`
3. Compare: does User A's response contain User B's PII?

---

### 3. Email Change Without Current Password Verification
**Class**: Account Takeover / Broken Auth  
**Severity estimate**: High  
**Endpoint**: `POST /en_CA/profile?dwcont={token}`

Profile update form fields observed:
- `dwfrm_profile_customer_email` (changeable)
- `dwfrm_profile_login_password` (new password — NOT labeled "current password")
- NO visible `current_password` or `dwfrm_profile_login_currentpassword` field

**Hypothesis**: If email can be changed without providing current password, an attacker with temporary access (e.g., unattended session) can lock the real owner out by changing the email.

**Test**: With User B's session, POST profile update with changed email + NO password field. Check if update succeeds.

---

### 4. RegisteredProducts-Delete — IDOR
**Class**: IDOR  
**Severity estimate**: Medium  
**Endpoint**: `POST /on/demandware.store/Sites-JB-CA-Site/en_CA/RegisteredProducts-Delete`

If product registration IDs are sequential/guessable, User A could delete User B's registered products. Need to register a product with each account and check the IDs.

---

### 5. PaymentInstruments-List — Sensitive Data Exposure
**Class**: Info Disclosure  
**Severity estimate**: Medium (depends on what's returned)  
**Endpoint**: `GET /on/demandware.store/Sites-JB-CA-Site/en_CA/PaymentInstruments-List`

Returns list of saved payment cards. Need to check if it reveals last4, card type, expiry. If another user's cards are returned → IDOR. Baseline: what does it return for User A who has no saved cards?

---

### 6. Account-ValidatePassword — Rate Limiting / Oracle
**Class**: Broken Auth (if connected to auth)  
**Severity estimate**: Medium  
**Endpoint**: `POST /on/demandware.store/Sites-JB-CA-Site/en_CA/Account-ValidatePassword`

Currently observed to validate password format/strength only (`password=...` → `{"isValidPwd":true/false}`). No email parameter observed. Lower priority than initially thought — likely not an auth oracle.

---

### 7. force=true Hidden Parameter
**Class**: Business Logic  
**Severity estimate**: Low-Medium (unknown)  

Hidden field `<input type="hidden" name="force" value="true">` present on both registration and profile update forms. Effect unknown. Hypothesis: allows creating account even if email already registered (duplicate account), or forces profile update skipping validation.

---

## IDOR Candidate IDs Seen in Traffic
| ID | Format | Location | Associated User |
|----|--------|----------|----------------|
| C1761651391 | C+10d | `/Address-Add/{id}` path | User B (roy) |
| C1761650058 | C+10d | `/profile?dwcont=` | User B (roy) |
| C1761330744 | C+10d | `/account?dwcont=` | User B (roy, pre-login) |
| C1761331872 | C+10d | `/account?dwcont=` | User B |
| C1761338551 | C+10d | `/account?dwcont=` | User B |
| C1761639909 | C+10d | `/register?dwcont=` | User B |
| C1761649185 | C+10d | `/account?dwcont=` | User B |

Note: These C-prefixed tokens are `dwcont` form continuation tokens, NOT customer IDs. They are session-bound and expire on use. Token delta analysis: gaps range from 873 to 301,358 — not linearly predictable.

---

## JS-Only Endpoints (Not Seen in Traffic — Unwalked)
These appear in JS but were not triggered during the spidering session:
- `Ordermanager-Findorder` / `Updateorder` / etc.
- `RegisteredProducts-Delete`
- `COBilling-SelectCreditCard`
- `COBilling-GetGiftCertificateBalance`
- `ShippingEstimate-GetShipEstimate`
- `WTB-BuyOnlineStart` (Where to Buy)
- `FitGuideServices-*` (vehicle fitment guide)
- `Newsletter-holidayCalender`
- `GTM-GTMOrderConfirmation`
