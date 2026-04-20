# Brain Dump — 2026-04-19 ~19:15 MDT

## What I've done
- Saved fresh Roy and Ted sessions
- Verified both sessions initially valid (both showed "My JBL Addresses")
- Ran Address-Delete with Ted's session → login redirect (result INCONCLUSIVE)
- Discovered Address-Delete requires POST (not GET) with params in URL + csrf_token
- Roy deletes own xsstest address → also login redirect (session expired mid-test)
- Confirmed both sessions expired within 3-5 minutes of automated use

## Root Cause of Session Expiry

DataDome bot protection is detecting automated curl requests and invalidating sessions faster than expected. Signatures that trigger DataDome:
- Missing/inconsistent Sec-Fetch-* headers
- Missing sec-ch-ua browser fingerprint headers  
- TLS fingerprint mismatch (curl vs Chrome TLS stack)
- Request timing/rate patterns

## What I know about Address-Delete

From JS source (app.js):
```javascript
var r = Object.assign(
    { AddressID: n.find("#addressid").val() },  // from hidden input in dialog
    { format: "ajax" },
    { csrf_token: i },  // from input[name="csrf_token"]
);
var o = t.util.appendParamsToUrl(t.urls.deleteAddress, r);
e.ajax({ url: o, method: "POST", dataType: "json" });
// Success: e.status.toLowerCase() === "ok"
```

**Full endpoint call**:
```
POST /on/demandware.store/Sites-JB-CA-Site/en_CA/Address-Delete?AddressID=apartment&format=ajax&csrf_token={TOKEN}
Cookie: [Ted's session cookies]
```

Expected success response: `{"status": "ok"}`
Expected error response: Either redirect to login OR `{"status": "error", "message": "..."}`

## IDOR Test Status: INCONCLUSIVE

Cannot complete automated test due to DataDome invalidating sessions within 3-5 minutes of automated use.

## Next planned actions
1. User must run IDOR test MANUALLY in browser (exact steps documented below)
2. I will write a clear manual test guide for the user

## XSS Explanation needed
- User asked for clear explanation of the XSS + credentials findings
- Will write these up after addressing the IDOR testing situation
