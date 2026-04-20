# Manual Test Guide: Ordermanager Endpoint Accessibility

## Background

The `Ordermanager-*` endpoints are listed in `app.urls` on every public ca.jbl.com page:

```javascript
app.urls = {
  omsFindOrderObject:     "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Findorder",
  omsFindOrderMultipleObject: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Findordermultiple",
  omsUpdateOrder:         "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Updateorder",
  omsUpdateMultiOrder:    "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Updateordermulti",
  omsUpdateShipping:      "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Updateshipping",
  omsUpdateMultiShipping: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Updatemultishipping",
  omsGenerateWayBillNumber: "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Generatewaybill",
  omsLogoutUrl:           "/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Logout"
}
```

These are Order Management System (OMS) admin controllers. They are NOT called from
any public-facing JavaScript — they're just present in the URL configuration.

**The key question**: Are these accessible to regular customer sessions?

---

## Step 1 — Test Accessibility (No Order Required)

In **any logged-in browser** (Ted or Roy), open DevTools Console and run:

```javascript
// Test 1: Is Ordermanager-Findorder accessible? (even with invalid order ID)
fetch(
  '/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Findorder?orderNo=TEST-12345&format=ajax',
  { headers: {'X-Bug-Bounty': 'BugBounty-Harman'} }
)
.then(r => ({ status: r.status, text: r.text() }))
.then(async ({status, text}) => console.log('STATUS:', status, 'BODY:', (await text).substring(0, 300)))
.catch(e => console.log('ERROR:', e));
```

**Interpreting the result**:
- `{"error": "Order not found"}` or `{"status": "error"}` → **Accessible** (auth check passed, just no order found) → ESCALATE
- HTTP 302 redirect to `/en_CA/account` (login page) → Access control is working
- HTTP 403 → Explicitly blocked
- Full HTML login page in response body → Session expired, retry

---

## Step 2 — Test with Unauthenticated Session

In an **incognito/private** window (NOT logged in), run:

```javascript
fetch(
  '/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Findorder?orderNo=TEST-12345&format=ajax',
  {}
)
.then(r => ({ status: r.status, text: r.text() }))
.then(async ({status, text}) => console.log('ANON STATUS:', status, 'BODY:', (await text).substring(0, 300)));
```

**If unauthenticated = error/redirect but authenticated = order data** → auth exists but customer should not have access.
**If both unauthenticated and authenticated return "order not found"** → NO auth at all → CRITICAL.

---

## Step 3 — Test Ordermanager-Logout

```javascript
fetch(
  '/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Logout',
  { method: 'POST', headers: {'X-Bug-Bounty': 'BugBounty-Harman'} }
)
.then(r => r.text())
.then(t => console.log('LOGOUT RESPONSE:', t.substring(0, 300)));
```

If this logs you out of the OMS (separate admin session), it confirms the system has
an active admin session accessible from the same browser/domain context.

---

## Step 4 — Test Ordermanager-Findorder with a Real Order Number

If you have placed any order on ca.jbl.com (even a cancelled one), run:

```javascript
// Replace ORDER-NUMBER with your real order number
fetch(
  '/on/demandware.store/Sites-JB-CA-Site/en_CA/Ordermanager-Findorder?orderNo=ORDER-NUMBER&format=ajax',
  { headers: {'X-Bug-Bounty': 'BugBounty-Harman'} }
)
.then(r => r.json())
.then(d => console.log('ORDER DATA:', JSON.stringify(d, null, 2)));
```

---

## What to Document

1. The exact HTTP status code and response body for each test
2. Whether the response changes between logged-in and not-logged-in states
3. If any order data is returned, note the full structure
4. Timestamp of each test

Results go into `docs/findings.md` under the Ordermanager section.

---

## Risk Assessment

| Scenario | Severity |
|----------|----------|
| Ordermanager accessible, returns any order data | CRITICAL (9.5) |
| Ordermanager accessible but returns "not found" errors | HIGH (7.5) — exposed endpoint, needs auth |
| Ordermanager requires admin auth, properly blocked | INFO (no issue) |
| Ordermanager-Updateorder modifies any order | CRITICAL (9.8) |
